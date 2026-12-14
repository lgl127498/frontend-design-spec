import { existsSync, realpathSync } from 'node:fs';
// Optional static checks for full deliveries. Never execute user-supplied preview code.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import { docBlock } from './embed-docs.mjs';

export async function checkDelivery(dir) {
  const errors = [];
  const files = ['DESIGN.md', 'GUIDE.md', 'PREVIEW.html'];
  const [design, guide, html] = await Promise.all(files.map(async name => {
    try { return await readFile(resolve(dir, name), 'utf8'); }
    catch (e) { errors.push(name + ': ' + e.code); return ''; }
  }));
  if (errors.length) return { ok: false, errors };
  if (html.includes('<!-- reader:start -->') || html.includes('id="doc-guide"')) {
    if (!html.includes(docBlock(guide,design))) errors.push('Stale reader snapshot: run embed-docs.mjs again');
  }
  const version = html.match(/<meta\b[^>]*name=["']design-version["'][^>]*content=["']([^"']+)["']/i)?.[1];
  if (!version) errors.push('Missing design-version meta in PREVIEW.html');
  for (const [i, md] of [design, guide].entries()) {
    const header = md.split('\n').slice(0, 8).join('\n');
    if (!version || !header.split(/[^a-zA-Z0-9._-]+/).some(v => v === version || v === 'v'+version))
      errors.push(files[i] + ': missing or inconsistent design version');
    for (const [, path] of md.matchAll(/\]\((?:\.\/)?([^)\s#]+)(?:#[^)]*)?\)/g)) {
      if (!/^[a-z]+:/i.test(path) && !files.includes(path)) errors.push(files[i] + ': unknown local reference ' + path);
    }
  }
  // Check the optional default two-column prefix of the design parameter table.
  const css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n');
  const defaults = new Map();
  for (const [, body] of css.matchAll(/:root\s*\{([^}]+)\}/g)) {
    for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+)/g)) {
      if (!defaults.has(name)) defaults.set(name, value.trim());
    }
  }
  let parameters = 0;
  for (const [, name, value] of design.matchAll(/^\|\s*[\x60](--[\w-]+)[\x60]\s*\|\s*[\x60]([^|\x60]+)[\x60]\s*\|/gm)) {
    parameters++;
    if (defaults.get(name) !== value.trim()) errors.push('CSS default differs: ' + name);
  }
  const markup = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, '<script $1></script>')
    .replace(/<a\b([^>]*?)\bhref=["'](?:PREVIEW\.html|DESIGN\.md|GUIDE\.md)(?:#[\w-]+)?["']/gi, '<a $1');
  for (const [, target] of markup.matchAll(/(?:\b(?:src|href|poster)\s*=\s*|url\(\s*|@import\s+)["']?([^'"\s)>]+)/gi)) {
    if (!/^(?:data:|#)/i.test(target)) errors.push('Check external dependency: ' + target.slice(0, 80));
  }
  let scripts = 0;
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\btype\s*=/i.test(attrs) && !/(?:text|application)\/javascript/i.test(attrs)) continue;
    scripts++;
    try { new Script(body, { filename: 'PREVIEW.html' }); }
    catch (error) { errors.push('Script syntax: ' + error.message); }
  }
  return { ok: errors.length === 0, version, parameters, scripts, errors };
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await checkDelivery(process.argv[2] || '.');
  console.log(JSON.stringify(report, null, 2));
  process.exitCode = report.ok ? 0 : 1;
}
