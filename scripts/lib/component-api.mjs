// File: scripts/lib/component-api.mjs
// Component API (0.19.0): props, events, v-model and slots of every component, read from the React (.tsx), Vue (.vue)
// and Blade (@props) wrappers and the DOM events in packages/ui/src. Used by scripts/build-api.mjs and check-api.mjs.
// Map: TypeScript AST of the wrapper -> own props (HTML attributes only named in "inherits") -> plain JSON
// Author: Serge Cools | Framework: OmniaCSS
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

// Sources are CRLF or LF, depending on the checkout; the API files always say \n.
const readSource = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

const typeText = (node, sf) => node.getText(sf).replace(/\s+/g, " ").trim();

function jsdocOf(node) {
  for (const d of ts.getJSDocCommentsAndTags(node)) {
    if (ts.isJSDoc(d)) return d;
  }
  return null;
}

function descriptionOf(node) {
  const d = jsdocOf(node);
  if (!d) {
    // TypeScript does not attach a JSDoc that follows "{" on the same line (interface P { /** N. */ n?: number }).
    const lead = node.getSourceFile().text.slice(node.pos, node.getStart());
    const doc = lead.match(/\/\*\*[\s\S]*?\*\//g)?.pop();
    return doc ? doc.slice(3, -2).replace(/^\s*\*\s?/gm, "").replace(/@\w+[\s\S]*$/, "").replace(/\s+/g, " ").trim() : "";
  }
  return (ts.getTextOfJSDocComment(d.comment) ?? "").replace(/\s+/g, " ").trim();
}

function defaultOf(node) {
  const d = jsdocOf(node);
  if (!d) return null;
  for (const tag of d.tags ?? []) {
    if (tag.tagName.text === "default") {
      return ts.getTextOfJSDocComment(tag.comment).replace(/\s+/g, " ").trim();
    }
  }
  return null;
}

function addMember(m, sf, props) {
  if (!ts.isPropertySignature(m)) return;
  const name = m.name.getText(sf).replace(/^["']|["']$/g, "");
  if (props.some((p) => p.name === name)) return; // first wins
  const prop = { name, type: typeText(m.type, sf), required: !m.questionToken, description: descriptionOf(m) };
  const def = defaultOf(m);
  if (def !== null) prop.default = def;
  props.push(prop);
}

function collect(node, sf, locals, props, inherits) {
  if (!node) return;
  if (ts.isTypeAliasDeclaration(node)) return collect(node.type, sf, locals, props, inherits);
  if (ts.isInterfaceDeclaration(node)) {
    for (const m of node.members) addMember(m, sf, props);
    for (const clause of node.heritageClauses ?? []) {
      for (const ht of clause.types) {
        const name = ht.expression.getText(sf);
        if (locals.has(name)) {
          collect(locals.get(name), sf, locals, props, inherits);
        } else {
          const text = typeText(ht, sf);
          if (!inherits.includes(text)) inherits.push(text);
        }
      }
    }
    return;
  }
  if (ts.isParenthesizedTypeNode(node)) return collect(node.type, sf, locals, props, inherits);
  if (ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node)) {
    for (const t of node.types) collect(t, sf, locals, props, inherits);
    return;
  }
  if (ts.isTypeLiteralNode(node)) {
    for (const m of node.members) addMember(m, sf, props);
    return;
  }
  if (ts.isTypeReferenceNode(node)) {
    const name = node.typeName.getText(sf);
    const args = node.typeArguments;
    if ((name === "Omit" || name === "Partial") && args && args.length >= 1) {
      const keys = new Set();
      if (name === "Omit" && args.length >= 2) {
        const keysNode = args[1];
        const parts = ts.isUnionTypeNode(keysNode) ? keysNode.types : [keysNode];
        for (const k of parts) if (ts.isLiteralTypeNode(k)) keys.add(k.literal.text);
      }
      const before = props.length;
      collect(args[0], sf, locals, props, inherits);
      if (name === "Omit") {
        for (let i = props.length - 1; i >= before; i--) {
          if (keys.has(props[i].name)) props.splice(i, 1);
        }
      } else {
        for (let i = before; i < props.length; i++) props[i].required = false;
      }
      return;
    }
    if (locals.has(name)) return collect(locals.get(name), sf, locals, props, inherits);
    const text = typeText(node, sf);
    if (!inherits.includes(text)) inherits.push(text);
  }
}

export function reactProps(text, name) {
  const sf = ts.createSourceFile("x.tsx", text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const locals = new Map();
  for (const st of sf.statements) {
    if (ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st)) locals.set(st.name.text, st);
  }
  if (!locals.has(name + "Props")) return null;
  const props = [];
  const inherits = [];
  collect(locals.get(name + "Props"), sf, locals, props, inherits);
  let description = "";
  for (const st of sf.statements) {
    if (ts.isVariableStatement(st) && st.declarationList.declarations[0].name.text === name) {
      description = descriptionOf(st);
      break;
    }
    if (ts.isFunctionDeclaration(st) && st.name?.text === name) {
      description = descriptionOf(st);
      break;
    }
  }
  return { description, props, inherits };
}

export function vueApi(sfcText) {
  const empty = { description: "", props: [], emits: [], models: [], slots: [] };
  const sm = /<script setup[^>]*>([\s\S]*?)<\/script>/.exec(sfcText);
  if (!sm) return empty;
  const script = sm[1];
  let description = "";
  const dm = /\/\*\*([\s\S]*?)\*\//.exec(script);
  if (dm) {
    description = dm[1].split("\n").map((l) => l.replace(/^\s*\*?\s?/, "")).join(" ").replace(/\s+/g, " ").trim();
  }
  const sf = ts.createSourceFile("x.ts", script, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const locals = new Map();
  for (const st of sf.statements) {
    if (ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st)) locals.set(st.name.text, st);
  }
  const props = [];
  const inherits = [];
  const emits = [];
  const models = [];
  const defaults = new Map();
  function walk(n) {
    if (ts.isCallExpression(n)) {
      const name = n.expression.getText(sf);
      if (name === "defineProps" && n.typeArguments && n.typeArguments.length > 0) {
        collect(n.typeArguments[0], sf, locals, props, inherits);
      } else if (name === "withDefaults" && n.arguments.length >= 2 && ts.isObjectLiteralExpression(n.arguments[1])) {
        for (const p of n.arguments[1].properties) {
          if (ts.isPropertyAssignment(p)) defaults.set(p.name.getText(sf), p.initializer.getText(sf));
        }
      } else if (name === "defineEmits") {
        const ta = n.typeArguments && n.typeArguments.length > 0 ? n.typeArguments[0] : null;
        if (ta && ts.isTypeLiteralNode(ta)) {
          for (const m of ta.members) {
            if (ts.isPropertySignature(m) && m.type && ts.isTupleTypeNode(m.type)) {
              const args = m.type.elements.map((e) => typeText(e, sf)).join(", ");
              emits.push({ name: m.name.getText(sf).replace(/^["']|["']$/g, ""), args });
            } else if (ts.isCallSignatureDeclaration(m)) {
              const p0 = m.parameters[0];
              if (p0 && p0.type && ts.isLiteralTypeNode(p0.type)) {
                const args = m.parameters.slice(1).map((p) => p.getText(sf).replace(/\s+/g, " ").trim()).join(", ");
                emits.push({ name: p0.type.literal.text, args });
              }
            }
          }
        } else if (!ta && n.arguments.length > 0 && ts.isArrayLiteralExpression(n.arguments[0])) {
          for (const e of n.arguments[0].elements) {
            if (ts.isStringLiteral(e)) emits.push({ name: e.text, args: "" });
          }
        }
      } else if (name === "defineModel") {
        const type = n.typeArguments && n.typeArguments.length > 0 ? typeText(n.typeArguments[0], sf) : "unknown";
        let name = "modelValue";
        let options = n.arguments.length > 0 ? n.arguments[0] : null;
        if (n.arguments.length > 0 && ts.isStringLiteral(n.arguments[0])) {
          name = n.arguments[0].text;
          options = n.arguments.length > 1 ? n.arguments[1] : null;
        }
        const entry = { name, type };
        if (options && ts.isObjectLiteralExpression(options)) {
          for (const p of options.properties) {
            if (ts.isPropertyAssignment(p) && p.name.getText(sf) === "default") {
              entry.default = p.initializer.getText(sf);
              break;
            }
          }
        }
        models.push(entry);
      }
    }
    ts.forEachChild(n, walk);
  }
  walk(sf);
  for (const p of props) {
    if (defaults.has(p.name)) p.default = defaults.get(p.name);
  }
  const slots = [];
  const tStart = sfcText.indexOf("<template");
  const tEnd = sfcText.lastIndexOf("</template>");
  if (tStart !== -1 && tEnd > tStart) {
    for (const m of sfcText.slice(tStart, tEnd).matchAll(/<slot\b([^>]*)>/g)) {
      const nm = /name\s*=\s*"([^"]*)"/.exec(m[1]);
      const name = nm && nm[1] ? nm[1] : "default";
      if (!slots.includes(name)) slots.push(name);
    }
  }
  return { description, props, emits, models, slots };
}

export function bladeProps(text) {
  const i = text.indexOf("@props(");
  if (i === -1) return [];
  const open = text.indexOf("[", i);
  if (open === -1) return [];
  let depth = 0;
  let quote = null;
  let end = -1;
  for (let j = open; j < text.length; j++) {
    const c = text[j];
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"') {
      quote = c;
      continue;
    }
    if (c === "[" || c === "(") depth++;
    else if (c === "]" || c === ")") {
      depth--;
      if (depth === 0) {
        end = j;
        break;
      }
    }
  }
  if (end === -1) return [];
  const parts = [];
  let d = 0;
  let q = null;
  let cur = "";
  for (const c of text.slice(open + 1, end)) {
    if (q) {
      cur += c;
      if (c === q) q = null;
      continue;
    }
    if (c === "'" || c === '"') {
      q = c;
      cur += c;
      continue;
    }
    if (c === "[" || c === "(") {
      d++;
      cur += c;
      continue;
    }
    if (c === "]" || c === ")") {
      d--;
      cur += c;
      continue;
    }
    if (c === "," && d === 0) {
      parts.push(cur);
      cur = "";
      continue;
    }
    cur += c;
  }
  parts.push(cur);
  const out = [];
  for (const raw of parts) {
    const s = raw.trim();
    if (!s) continue;
    const m = /^'([^']*)'\s*=>\s*([\s\S]+)$/.exec(s);
    if (m) {
      out.push({ name: m[1], default: m[2].trim() });
      continue;
    }
    const m2 = /^'([^']*)'$/.exec(s);
    if (m2) out.push({ name: m2[1] });
  }
  return out;
}

const OC_NAME = "oc-[a-z0-9]+(?:-[a-z0-9]+)*";

/** Every .js file directly in srcDir (not recursive, no .d.ts): the oc-* events it fires, with its module name. */
export function domEvents(srcDir) {
  const out = [];
  const seen = new Set();
  const add = (name, module) => {
    const key = name + "\u0000" + module;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ name, module });
  };
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith(".js") && !f.endsWith(".d.ts")).sort();
  for (const f of files) {
    const module = f.slice(0, -3);
    const text = readSource(path.join(srcDir, f));
    const names = new Set();
    // String literals within ~120 characters after "CustomEvent(" (also win.CustomEvent, new Ev(...)).
    for (const m of text.matchAll(/CustomEvent\s*\(/g)) {
      const window = text.slice(m.index + m[0].length, m.index + m[0].length + 120);
      for (const s of window.matchAll(/["'`]((?:oc-[a-z0-9]+(?:-[a-z0-9]+)*))["'`]/g)) names.add(s[1]);
    }
    // Second argument of a call whose name starts with emit, fire or dispatch (emit(el, "oc-x-change", ...)).
    for (const m of text.matchAll(/\b(?:emit|fire|dispatch)[A-Za-z0-9_]*\s*\(\s*[^,()]*,\s*["'`](oc-[a-z0-9]+(?:-[a-z0-9]+)*)["'`]/g)) {
      names.add(m[1]);
    }
    for (const n of names) add(n, module);
    // The .d.ts with the same name: every oc-* name after "Event:" or "Events:" (not data-oc-* attributes before it).
    const dts = path.join(srcDir, f.replace(/\.js$/, ".d.ts"));
    if (fs.existsSync(dts)) {
      for (const line of fs.readFileSync(dts, "utf8").split("\n")) {
        const at = line.search(/\bEvents?:/);
        if (at < 0) continue;
        for (const m of line.slice(at).matchAll(new RegExp(`(?<![\\w-])${OC_NAME}`, "g"))) add(m[0], module);
      }
    }
  }
  out.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  return out;
}

/** Reads names.json, manifest.json, blocks/pro.json and package.json: one API file per component + the index. */
export async function buildComponentApi(root) {
  const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
  const names = readJson("packages/ui/names.json").component;
  const manifest = readJson("packages/ui/manifest.json");
  const proPath = path.join(root, "packages/blocks/pro.json");
  const pro = fs.existsSync(proPath) ? readJson("packages/blocks/pro.json").components || [] : [];
  const version = readJson("package.json").version;
  const descOf = new Map();
  for (const it of manifest.items || []) if (it.description) descOf.set(it.name, it.description);
  // React .tsx files: read each one once.
  const tsxDir = path.join(root, "packages/react/src/components");
  const tsx = new Map();
  if (fs.existsSync(tsxDir)) {
    for (const f of fs.readdirSync(tsxDir).filter((f) => f.endsWith(".tsx"))) {
      tsx.set(f.slice(0, -4), readSource(path.join(tsxDir, f)));
    }
  }
  const vueDir = path.join(root, "packages/vue/src/components");
  const bladeDir = path.join(root, "php-packages/omniaui-laravel/resources/views/components");
  const events = domEvents(path.join(root, "packages/ui/src"));
  const componentNames = Object.keys(names);
  const files = new Map();
  const components = [];
  for (const name of componentNames) {
    const entry = names[name] || {};
    // React: the .tsx file that declares "<X>Props"; unknown -> empty entry.
    const react = [];
    for (const X of entry.react || []) {
      let result = null;
      for (const text of tsx.values()) {
        if (new RegExp("(?:interface|type)\\s+" + X + "Props\\b").test(text)) {
          result = reactProps(text, X);
          break;
        }
      }
      react.push(result ? { component: X, ...result } : { component: X, description: "", props: [], inherits: [] });
    }
    // Vue: the SFC when it exists, otherwise an empty entry.
    const vue = [];
    for (const X of entry.vue || []) {
      const file = path.join(vueDir, X + ".vue");
      vue.push(fs.existsSync(file) ? { component: X, ...vueApi(readSource(file)) } : { component: X, description: "", props: [], emits: [], models: [], slots: [] });
    }
    // Blade: the first name with a view; no name -> null. The views in its folder (<x-oc::toast.container>,
    // <x-oc::dialog.header>, ...) follow as parts, each with its own props.
    let blade = null;
    for (const B of entry.blade || []) {
      const file = [path.join(bladeDir, B + ".blade.php"), path.join(bladeDir, B, "index.blade.php")].find((p) => fs.existsSync(p));
      blade = { tag: "x-oc::" + B, props: file ? bladeProps(readSource(file)) : [] };
      const sub = path.join(bladeDir, B);
      const parts = fs.existsSync(sub) && fs.statSync(sub).isDirectory()
        ? fs.readdirSync(sub).filter((f) => f.endsWith(".blade.php") && f !== "index.blade.php").sort()
            .map((f) => ({ tag: "x-oc::" + B + "." + f.slice(0, -".blade.php".length), props: bladeProps(readSource(path.join(sub, f))) }))
        : [];
      if (parts.length) blade.parts = parts;
      break;
    }
    // Events: module === name, module in aliases, or the name starts with "oc-<name>-" and no longer component fits.
    const aliases = new Set(entry.aliases || []);
    const evts = events.filter((e) => {
      if (e.module === name || aliases.has(e.module)) return true;
      if (!e.name.startsWith("oc-" + name + "-")) return false;
      return !componentNames.some((c) => c !== name && c.length > name.length && e.name.startsWith("oc-" + c + "-"));
    });
    const description = descOf.get(name) || (react.length ? react[0].description : "") || "";
    files.set(name, { name, description, react, vue, blade, events: evts });
    components.push({ name, description, file: "api/" + name + ".json", react: react.map((r) => r.component), vue: vue.map((v) => v.component), blade: blade ? blade.tag : null, events: evts.map((e) => e.name) });
  }
  const index = {
    $comment: "Generated by scripts/build-api.mjs: props, events, v-model and slots of every component (React, Vue, Blade). Do not edit by hand.",
    version,
    components,
    pro: pro.map((p) => ({ name: p.name, description: p.description })),
  };
  return { index, files };
}
