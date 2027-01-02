// OmniaUI Pro v0.19.10 - commercial software, NOT open source and NOT under the MIT license.
// Copyright (c) 2026 Serge Cools (Birdycom). All rights reserved.
// Use only with a valid OmniaUI Pro license: https://omniaui.eu/legal/pro-license (buy: https://omniaui.eu/ui/pro).
// File: packages/pro/src/href.js
// Map: safeHref (links, form actions and frame sources of the Pro React and Vue blocks) -> script (what a browser reads)
// 0.18.1: the href, src or action a Pro block may write from props or item data: undefined for an empty value, a value that
// is no text or finite number, or a javascript:, vbscript: or data: URL (also with spaces, control characters, Unicode
// whitespace or entities, with or without ";", in front), the value as given otherwise. Same rule as Blade's Href::safe and
// the free safeHref of @birdycom/omniaui-react/-vue (shared cases: omniaUI/packages/ui/test/fixtures/href-cases.json).
// One source for both Pro packages: the React and Vue blocks import it like shop.js (bundled in).

const HEX_GREEDY = /&#(?:x([0-9a-f]+)|(\d+));?/gi;
const HEX_SHORT = /&#(?:x(0*[0-9a-f]{1,2})|(\d+));?/gi;
const TRIM = /^[\p{Z}\p{Cc}\p{Cf}]+|[\p{Z}\p{Cc}\p{Cf}]+$/gu;

/** The value when it is a safe URL, undefined otherwise (empty, not a string or finite number, or a script URL). */
export function safeHref(href) {
  if (typeof href === "number" ? !Number.isFinite(href) : typeof href !== "string") return undefined;
  const value = String(href).replace(TRIM, "");
  if (!value) return undefined;
  // Like Href::safe: a hex entity without ";" is read both greedy ("&#x6Aa" = U+06AA, as a browser does) and with at most
  // two digits ("&#x6Aavascript:" = "javascript:"); an ambiguous spelling is refused either way.
  return [HEX_GREEDY, HEX_SHORT].some((entity) => script(value, entity)) ? undefined : value;
}

/** A code point as text; nothing for 0, a surrogate or a value outside Unicode. */
function char(code) {
  return Number.isInteger(code) && code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff) ? String.fromCodePoint(code) : "";
}

/** Whether a browser could read a script URL: entities decoded (named ones in any case, again until nothing changes, like
 *  Href::safe, for a value that was escaped more than once: "&#38;#38;#106;avascript:"), control characters, format
 *  characters and all Unicode whitespace (NBSP, U+FEFF, U+2028 …) dropped: the strictest reading. */
function script(value, entity) {
  let decoded = value;
  for (let round = 0; round < 64; round++) {
    const before = decoded;
    decoded = decoded
      .replace(entity, (_, h, d) => char(h ? parseInt(h, 16) : Number(d)))
      .replace(/&amp;/gi, "&")
      .replace(/&colon;/gi, ":")
      .replace(/&(?:tab|newline|nbsp);/gi, "");
    if (decoded === before) return /^(javascript|vbscript|data):/i.test(decoded.replace(/[\p{Z}\p{Cc}\p{Cf}\p{Cs}]+/gu, ""));
  }
  return true; // still changing after 64 rounds: refused
}
