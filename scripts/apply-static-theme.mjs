import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skip = new Set([".git", ".github", "node_modules", "assets", "scripts"]);
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
}

walk(root);
let updated = 0;
for (const file of files) {
  let html = fs.readFileSync(file, "utf8");
  const relative = path.relative(path.dirname(file), root).split(path.sep).join("/");
  const prefix = relative ? relative + "/" : "";
  const stylesheet = prefix + "assets/css/theme.css";
  const script = prefix + "assets/js/theme.js";
  const header = `<header class="ph-header"><div class="ph-wrap ph-bar"><a class="ph-brand" href="/">Pipheroes<span>.</span></a><nav class="ph-nav" aria-label="Navigasi utama"><a href="/">Beranda</a><a href="/#articles">Artikel</a><a href="/#pages">Halaman</a><a href="/p/tentang-pipheroes.html">Tentang</a><a href="/p/faq.html">FAQ</a></nav></div></header>`;
  const footer = `<footer class="ph-footer"><div class="ph-wrap ph-footer-inner"><a href="/">Pipheroes</a><nav class="ph-footer-nav" aria-label="Navigasi footer"><a href="/p/tentang-pipheroes.html">Tentang</a><a href="/p/kebijakan-privasi.html">Privasi</a><a href="/p/disclaimer.html">Disclaimer</a><a href="/p/faq.html">FAQ</a></nav><span>© Pipheroes</span></div></footer>`;
  const before = html;
  html = html.replace(/<header\b[^>]*>[\\s\\S]*?<\\/header>/i, header);
  if (!/<header\b[^>]*class=["'][^"']*ph-header/.test(html)) html = html.replace(/<body\b[^>]*>/i, (m) => m + header);
  html = html.replace(/<footer\b[^>]*>[\\s\\S]*?<\\/footer>/i, footer);
  if (!/<footer\b[^>]*class=["'][^"']*ph-footer/.test(html)) html = html.replace(/<\\/body>/i, footer + "\\n</body>");
  if (!html.includes(stylesheet)) {
    html = html.replace(/<\\/head>/i, `<link rel="stylesheet" href="${stylesheet}">\\n</head>`);
  }
  if (!html.includes(script)) {
    html = html.replace(/<\\/body>/i, `<script src="${script}" defer></script>\\n</body>`);
  }
  if (html !== before) {
    fs.writeFileSync(file, html);
    updated += 1;
  }
}
console.log(`Applied Pipheroes static theme to ${updated} HTML files.`);