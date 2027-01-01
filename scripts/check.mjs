#!/usr/bin/env node
// Measures the contrasts of a design system in both themes, and finds colours that a page adds by itself.
// Usage: node scripts/check.mjs. Exit code 0: all good.
// Colours: custom properties, as --name:#rrggbb, --name:light-dark(#rrggbb,#rrggbb), in :root{}, or overridden in :root[data-theme=dark]{}.
// Pairs: written in the stylesheet, as /* @contrast text background 4.5 */ (4.5 for text, 3 for large text, borders and icons).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..'), sheet = 'pochoir.css';
const css = fs.readFileSync(path.resolve(root, sheet), 'utf8');
const hex = h => h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h.toLowerCase();
const light = {}, dark = {};
const read = (text, themes) => {
  for (const [, name, a, b, c] of text.matchAll(/--([\w-]+)\s*:\s*(?:light-dark\(\s*(#[0-9a-f]{3,6})\s*,\s*(#[0-9a-f]{3,6})\s*\)|(#[0-9a-f]{3,6}))\s*(?=[;}])/gi))
    for (const t of themes) t[name] = hex(t === dark ? b || c : a || c);
};
const darkBlock = /:root\[data-theme=["']?dark["']?\]\s*\{[^}]*\}/gi;
const darkMedia = /@media\s*\(prefers-color-scheme:\s*dark\)\s*\{(?:[^{}]*\{[^}]*\})*\s*\}/gi;
// Only :root counts: a component may redefine a colour for itself.
for (const block of css.replace(darkBlock, '').replace(darkMedia, '').match(/:root\s*\{[^}]*\}/g) || []) read(block, [light, dark]);
for (const block of css.match(darkBlock) || css.match(darkMedia) || []) read(block, [dark]);

const luminance = h => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
};
const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

let bad = 0;
const fail = text => { bad++; console.log('FAIL  ' + text); };
const pairs = [...css.matchAll(/@contrast\s+([\w-]+)\s+([\w-]+)\s+([\d.]+)/g)];
if (!pairs.length) fail('no @contrast pair in the stylesheet: nothing was measured');
for (const [theme, t] of [['light', light], ['dark', dark]]) for (const [, a, b, min] of pairs) {
  if (!t[a] || !t[b]) { fail(`${theme}: unknown colour --${t[a] ? b : a}`); continue; }
  const r = ratio(t[a], t[b]), text = `${theme}: ${a} on ${b} ${r.toFixed(2)} (min ${min})`;
  r >= +min ? console.log('ok    ' + text) : fail(text);
}

// Colours inside SVG drawings are allowed; those in <style>, style="" and other stylesheets are not. Scripts are not read.
const files = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(f =>
  f.name.startsWith('.') || f.name === 'node_modules' ? [] : f.isDirectory() ? files(path.join(dir, f.name)) : /\.(html|css)$/.test(f.name) ? [path.join(dir, f.name)] : []);
const colour = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch)a?\(|(?<![\w-])(?:black|white|gr[ae]y|silver|red|maroon|orange|gold|yellow|green|lime|teal|cyan|blue|navy|purple|violet|pink|magenta|brown|beige)(?![\w-])/gi;
for (const file of files(path.resolve(root))) {
  if (path.resolve(file) === path.resolve(root, sheet)) continue;
  const text = fs.readFileSync(file, 'utf8');
  const styles = (file.endsWith('.css') ? text : [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>|\sstyle=(?:"([^"]*)"|'([^']*)')/gi)].map(m => m[1] ?? m[2] ?? m[3]).join(';\n')).replace(/\/\*[\s\S]*?\*\//g, '');
  // Values only, so that a selector such as #add or .red is not taken for a colour.
  const own = [...styles.matchAll(/[\w-]+\s*:([^;{}]*)(?=[;}]|$)/g)].flatMap(m => m[1].replace(/url\([^)]*\)|var\([^)]*\)|"[^"]*"/g, '').match(colour) || []);
  if (own.length) fail(`${path.relative(root, file)}: colour outside the palette ${[...new Set(own)].join(', ')}`);
}
console.log(`${pairs.length} pairs measured in each theme. Pairs that are not declared, hover and focus are not checked.`);
process.exit(bad ? 1 : 0);
