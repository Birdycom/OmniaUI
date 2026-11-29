// File: packages/ui/test/style-source.mjs
// Map: the style rule of style-data.mjs applied to the code customers get (React, Vue, Blade, Livewire, JS) ->
//      sourceStyleProblems(file, src): every inline style in a component that sets a fixed look or layout
// 0.18.0: a component never sets its look with style="…", style={{…}} or :style. What may stay:
//   - data custom properties (DATA_PROPS) and sizes that come in from a prop (PROP_SIZES, with a dynamic value);
//   - the style a customer passes in (the `style` prop of a React component, spread or passed through);
//   - TECH_STYLE: the few properties that are technically per element (a unique anchor name);
//   - in scripts: a position or size measured while the element is used (a template or a variable as the value)
//     and clearing a value (""). A fixed value in a script (el.style.display = "none", style.cssText = "…") is not.
// A style held in a variable or computed value is followed to its definition in the same file and checked the same
// way. Anything the check cannot read counts as a problem: write it so it can be read.
// Used by no-style-source.test.mjs here and in OmniaUI Pro (packages/pro/test).

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { DATA_PROPS, PROP_SIZES, STYLE_ATTR, isDataStyle } from "./style-data.mjs";

const require = createRequire(import.meta.url);
const ts = require("typescript");

/** Properties that are technically per element and cannot be a class: the unique anchor name of one popover
 *  (CSS anchor positioning needs a name per anchor). Camel case (React / Vue objects) and CSS spelling. */
export const TECH_STYLE = new Set(["anchorName", "positionAnchor", "anchor-name", "position-anchor"]);

const okName = (name, dynamic) => DATA_PROPS.has(name) || TECH_STYLE.has(name) || (dynamic && PROP_SIZES.has(name));

/** CSS text with placeholders (\u0000 for ${…} / {{ … }}): the declarations that are not allowed. */
function cssTextProblems(text) {
  const out = [];
  const parts = text.split(/;(?![^(]*\))/).map((s) => s.trim()).filter(Boolean);
  if (!parts.length) return ["empty style"];
  for (const p of parts) {
    const m = p.match(/^([\w-]+)\s*:([\s\S]*)$/);
    if (!m) { out.push(`unreadable "${p.slice(0, 40)}"`); continue; }
    // dynamic: the whole value comes from an expression (a prop), not a fixed value or a value with a fixed unit
    if (!okName(m[1], /^\s*\u0000\s*$/.test(m[2]))) out.push(`${m[1]}:${m[2].replaceAll("\u0000", "…").trim().slice(0, 30)}`);
  }
  return out;
}

/** The name of a style prop: style, or the style of a part (bodyStyle, mainStyle). */
const STYLE_NAME = /^(?:style|[a-z]\w*Style)$/;

const unwrap = (n) => {
  while (n && (ts.isParenthesizedExpression(n) || ts.isAsExpression(n) || ts.isNonNullExpression(n) || ts.isTypeAssertionExpression?.(n) || ts.isSatisfiesExpression?.(n))) n = n.expression;
  return n;
};

/** Property name of an object literal member or element access: "--x", "width", or null when computed at run time. */
function keyName(k) {
  if (!k) return null;
  if (ts.isIdentifier(k) || ts.isStringLiteral(k) || ts.isNoSubstitutionTemplateLiteral(k) || ts.isNumericLiteral(k)) return k.text;
  if (ts.isComputedPropertyName(k)) return keyName(unwrap(k.expression));
  return null;
}

const isFixed = (v) => { v = unwrap(v); return ts.isStringLiteral(v) || ts.isNumericLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v) || (ts.isPrefixUnaryExpression(v) && ts.isNumericLiteral(v.operand)); };

class Checker {
  constructor(sf) { this.sf = sf; this.seen = new Set(); }

  /** Declarations of a name in the file: initializers, function bodies and member writes (name["--x"] = v). */
  defs(name) {
    const out = { exprs: [], writes: [] };
    const visit = (n) => {
      if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === name && n.initializer) out.exprs.push(n.initializer);
      // React state: const [place, setPlace] = useState(init) -> init and every setPlace(value)
      if (ts.isVariableDeclaration(n) && ts.isArrayBindingPattern(n.name) && n.initializer) {
        const [v, set] = n.name.elements.map((e) => (ts.isBindingElement(e) && ts.isIdentifier(e.name) ? e.name.text : null));
        if (v === name) {
          const init = unwrap(n.initializer);
          if (ts.isCallExpression(init) && init.arguments[0]) out.exprs.push(init.arguments[0]);
          if (set) out.setter = set;
        }
      }
      if (ts.isFunctionDeclaration(n) && n.name?.text === name && n.body) out.exprs.push(...this.returns(n.body));
      if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
        const l = n.left;
        if ((ts.isElementAccessExpression(l) || ts.isPropertyAccessExpression(l)) && ts.isIdentifier(l.expression) && l.expression.text === name) {
          // a Vue ref: place.value = { … } is the whole style
          if (ts.isPropertyAccessExpression(l) && l.name.text === "value") out.exprs.push(n.right);
          else out.writes.push([ts.isElementAccessExpression(l) ? keyName(unwrap(l.argumentExpression)) : l.name.text, n.right]);
        }
      }
      ts.forEachChild(n, visit);
    };
    visit(this.sf);
    if (out.setter) {
      const calls = (n) => { if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === out.setter && n.arguments[0]) out.exprs.push(n.arguments[0]); ts.forEachChild(n, calls); };
      calls(this.sf);
    }
    return out;
  }

  returns(body) {
    if (!ts.isBlock(body)) return [body];
    const out = [];
    const visit = (n) => { if (ts.isReturnStatement(n) && n.expression) out.push(n.expression); if (!ts.isFunctionLike(n)) ts.forEachChild(n, visit); };
    ts.forEachChild(body, visit);
    return out;
  }

  /** A function value (arrow, function expression) or a computed(() => …): its returned expressions. */
  callable(e) {
    e = unwrap(e);
    if (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) return this.returns(e.body);
    if (ts.isCallExpression(e) && ts.isIdentifier(e.expression) && e.expression.text === "computed" && e.arguments[0]) return this.callable(e.arguments[0]);
    // ref({ … }) / reactive({ … }): the value it starts with
    if (ts.isCallExpression(e) && ts.isIdentifier(e.expression) && ["ref", "reactive", "shallowRef"].includes(e.expression.text)) return e.arguments[0] ? [e.arguments[0]] : [];
    return null;
  }

  ident(name) {
    if (this.seen.has(name)) return [];
    this.seen.add(name);
    const { exprs, writes } = this.defs(name);
    // not declared in the file: a prop (style, bodyStyle …), the style a customer passes in
    if (!exprs.length && !writes.length) return STYLE_NAME.test(name) ? [] : [`unknown style value "${name}"`];
    const out = [];
    for (const e of exprs) {
      const fn = this.callable(e);
      if (fn) fn.forEach((r) => out.push(...this.expr(r)));
      else out.push(...this.expr(e));
    }
    for (const [k, v] of writes) if (k === null || !okName(k, !isFixed(v))) out.push(`${k ?? "?"} written to ${name}`);
    return out;
  }

  /** Problems of one style expression. */
  expr(n) {
    n = unwrap(n);
    if (!n) return [];
    if (n.kind === ts.SyntaxKind.NullKeyword || n.kind === ts.SyntaxKind.FalseKeyword) return [];
    if (ts.isIdentifier(n)) return n.text === "undefined" ? [] : this.ident(n.text);
    if (ts.isPropertyAccessExpression(n)) {
      // a Vue ref read in the script: place.value
      if (n.name.text === "value" && ts.isIdentifier(n.expression)) return this.ident(n.expression.text);
      // a style taken from the data of an item (tile.style) or the props (props.style): the customer's own style
      return STYLE_NAME.test(n.name.text) ? [] : [`unreadable style value "${n.getText().slice(0, 40)}"`];
    }
    if (ts.isConditionalExpression(n)) return [...this.expr(n.whenTrue), ...this.expr(n.whenFalse)];
    if (ts.isBinaryExpression(n)) {
      const op = n.operatorToken.kind;
      if (op === ts.SyntaxKind.AmpersandAmpersandToken) return this.expr(n.right);
      if (op === ts.SyntaxKind.BarBarToken || op === ts.SyntaxKind.QuestionQuestionToken) return [...this.expr(n.left), ...this.expr(n.right)];
      if (op === ts.SyntaxKind.PlusToken) return this.text(n);
    }
    if (ts.isObjectLiteralExpression(n)) {
      const out = [];
      for (const p of n.properties) {
        if (ts.isSpreadAssignment(p)) { out.push(...this.expr(p.expression)); continue; }
        if (ts.isPropertyAssignment(p)) {
          const k = keyName(p.name);
          if (k === null || !okName(k, !isFixed(p.initializer))) out.push(`${k ?? "?"}: ${p.initializer.getText().slice(0, 30)}`);
          continue;
        }
        if (ts.isShorthandPropertyAssignment(p)) { if (!okName(p.name.text, true)) out.push(p.name.text); continue; }
        out.push(`unreadable member "${p.getText().slice(0, 40)}"`);
      }
      return out;
    }
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n)) return this.text(n);
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) {
      const { exprs } = this.defs(n.expression.text);
      const fns = exprs.map((e) => this.callable(e) ?? (ts.isBlock(e) ? null : [e])).filter(Boolean);
      // a function declaration: defs() already returned its return expressions
      if (!exprs.length) return [`unknown style function "${n.expression.text}"`];
      return fns.flat().flatMap((r) => this.expr(r));
    }
    return [`unreadable style "${n.getText().slice(0, 50)}"`];
  }

  /** A style as CSS text: "…", `…${x}…` or "…" + x. */
  text(n) {
    const pieces = [];
    const walk = (e) => {
      e = unwrap(e);
      if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) pieces.push(e.text);
      else if (ts.isTemplateExpression(e)) { pieces.push(e.head.text); for (const s of e.templateSpans) pieces.push("\u0000", s.literal.text); }
      else if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.PlusToken) { walk(e.left); walk(e.right); }
      else pieces.push("\u0000");
    };
    walk(n);
    return cssTextProblems(pieces.join(""));
  }
}

const line = (src, at) => src.slice(0, at).split("\n").length;
const snippet = (src, at) => src.split("\n")[line(src, at) - 1].trim().slice(0, 110);

/** JS (and TS) code: style={…} in JSX, style: in an element spec, and fixed values written by a script. */
function scriptProblems(file, code, offset = 0, full = code) {
  const kind = /\.tsx$/.test(file) ? ts.ScriptKind.TSX : /\.jsx$/.test(file) ? ts.ScriptKind.JSX : /\.(ts|vue)$/.test(file) ? ts.ScriptKind.TS : ts.ScriptKind.JS;
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, kind);
  const out = [];
  const report = (node, probs) => { if (probs.length) out.push(`${file}:${line(full, offset + node.getStart(sf))} ${probs.join("; ")} | ${snippet(full, offset + node.getStart(sf))}`); };
  const visit = (n) => {
    // JSX attribute style={…} (a string value style="…" in JSX the same way)
    if (ts.isJsxAttribute(n) && STYLE_NAME.test(n.name.getText(sf)) && n.initializer) {
      const v = ts.isJsxExpression(n.initializer) ? n.initializer.expression : n.initializer;
      report(n, new Checker(sf).expr(v));
    }
    // { style: … } in an object of props or attributes (spread on an element, v-bind="attrs", mergeIntoChild); a string
    // literal is left alone (Intl.NumberFormat { style: "currency" } is not CSS)
    if (ts.isPropertyAssignment(n) && STYLE_NAME.test(keyName(n.name) ?? "") && !ts.isStringLiteral(unwrap(n.initializer))) {
      report(n, new Checker(sf).expr(n.initializer));
    }
    // el.style.prop = "fixed" / el.style.cssText = "…" / el.setAttribute("style", "fixed")
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isPropertyAccessExpression(n.left)
      && ts.isPropertyAccessExpression(n.left.expression) && n.left.expression.name.text === "style") {
      const v = unwrap(n.right);
      const fixedText = (ts.isStringLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v)) && v.text !== "";
      if (fixedText || ts.isNumericLiteral(v)) report(n, [`script sets ${n.left.name.text} = ${v.getText(sf).slice(0, 40)}`]);
    }
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
      const m = n.expression.name.text, a = n.arguments;
      if (m === "setAttribute" && a[0] && ts.isStringLiteral(a[0]) && a[0].text === "style" && a[1] && isFixed(a[1])) report(n, ["script sets a fixed style attribute"]);
      if (m === "setProperty" && ts.isPropertyAccessExpression(n.expression.expression) && n.expression.expression.name.text === "style" && a[0]) {
        const k = ts.isStringLiteral(unwrap(a[0])) ? unwrap(a[0]).text : null;
        if (k && !k.startsWith("--") && a[1] && isFixed(a[1]) && unwrap(a[1]).text !== "") report(n, [`script sets ${k} = ${a[1].getText(sf)}`]);
      }
    }
    // markup in a string or template literal: <svg … style="…">
    if ((ts.isTemplateExpression(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isStringLiteral(n)) && /style=["']/.test(n.getText(sf))) {
      const t = ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map((s) => "\u0000" + s.literal.text).join("") : n.text;
      for (const m of t.matchAll(/(?<=[\s"'])style=(["'])([^"']*)\1/g)) report(n, cssTextProblems(m[2]));
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return { out, sf };
}

/** Vue single-file component: :style / style in the template (checked against <script setup>) and the script itself. */
function vueProblems(file, src) {
  const out = [];
  const sm = src.match(/<script\b[^>]*>([\s\S]*?)<\/script>/g) || [];
  let scriptCode = "", sf = null;
  for (const block of sm) {
    const inner = block.replace(/^<script\b[^>]*>/, "").replace(/<\/script>$/, "");
    const offset = src.indexOf(block) + block.indexOf(">") + 1;
    const r = scriptProblems(file.replace(/\.vue$/, ".vue"), inner, offset, src);
    out.push(...r.out);
    scriptCode += inner + "\n";
  }
  sf = ts.createSourceFile(file + ".ts", scriptCode, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const tStart = src.indexOf("<template");
  const tEnd = src.lastIndexOf("</template>");
  if (tStart < 0) return out;
  const tpl = src.slice(tStart, tEnd);
  // style, :style and the style of a part (:body-style, :main-style)
  for (const m of tpl.matchAll(/(?<=\s)(:|v-bind:)?(?:[a-z][\w-]*-)?style\s*=\s*(["'])([\s\S]*?)\2/g)) {
    const at = tStart + m.index;
    let probs;
    if (!m[1]) probs = cssTextProblems(m[3].replace(/\{\{[\s\S]*?\}\}/g, "\u0000"));
    else {
      const exprSrc = m[3].replaceAll("&quot;", '"').replaceAll("&#39;", "'");
      const esf = ts.createSourceFile("e.ts", `(${exprSrc})`, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
      const stmt = esf.statements[0];
      // the template expression lives in its own small file; names in it are looked up in the script
      probs = stmt && ts.isExpressionStatement(stmt) ? new Checker(sf).expr(stmt.expression) : ["unreadable :style"];
    }
    if (probs.length) out.push(`${file}:${line(src, at)} ${probs.join("; ")} | ${snippet(src, at)}`);
  }
  return out;
}

/** Blade (and plain HTML in a package): style="…" with {{ … }} values; scripts inside are checked as JS. */
function bladeProblems(file, src) {
  const out = [];
  for (const m of src.matchAll(STYLE_ATTR)) {
    if (src[m.index] === ":" || src[m.index] === "v") continue;
    if (isDataStyle(src, m.index)) continue;
    const q = src.indexOf("=", m.index) + 1;
    const open = src[q];
    const end = src.indexOf(open, q + 1);
    const body = src.slice(q + 1, end);
    // the style a customer passes in, whole: style="{{ $bodyStyle }}", style="{{ $tile['style'] }}"
    if (/^\s*\{\{\s*\$(?:\w*[sS]tyle|\w+\[['"]style['"]\])\s*\}\}\s*$/.test(body)) continue;
    const probs = cssTextProblems(body.replace(/\{\{[\s\S]*?\}\}|\{!![\s\S]*?!!\}/g, "\u0000").replace(/@if\s*\([^)]*\)|@endif|@else/g, ""));
    if (probs.length) out.push(`${file}:${line(src, m.index)} ${probs.join("; ")} | ${snippet(src, m.index)}`);
  }
  for (const m of src.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) {
    const offset = m.index + m[0].indexOf(">") + 1;
    out.push(...scriptProblems(file.replace(/\.(blade\.php|html)$/, ".js"), m[1], offset, src).out.map((s) => s.replace(/^[^:]+\.js:/, `${file}:`)));
  }
  return out;
}

/** Every inline style of a customer source file that sets a fixed look or layout: "file:line problem | code". */
export function sourceStyleProblems(file, src) {
  if (/\.vue$/.test(file)) return vueProblems(file, src);
  if (/\.(tsx?|jsx?|mjs)$/.test(file)) return scriptProblems(file, src).out;
  if (/\.(php|html)$/.test(file)) return bladeProblems(file, src);
  return [];
}

const SKIP_DIRS = new Set(["node_modules", "dist", "vendor", "test", "tests", "__tests__"]);
/** Customer source files under the given folders (no tests, no build output). */
export function sourceFiles(root, dirs) {
  const out = [];
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(p); }
      else if (/\.(tsx?|jsx?|mjs|vue|php|html)$/.test(e.name) && !/\.(test|spec|d)\.[a-z]+$/.test(e.name)) out.push(p);
    }
  };
  for (const d of dirs) walk(path.join(root, d));
  return out;
}
