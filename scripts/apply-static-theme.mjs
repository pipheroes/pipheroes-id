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
  const languageSwitcher = prefix + "assets/js/language-switcher.js";
  const header = '<header class="ph-header"><div class="ph-wrap ph-bar"><a class="ph-brand" href="/">Pipheroes<span>.</span></a><nav class="ph-nav" aria-label="Navigasi utama"><a href="/">🏠 Home</a><a href="/p/mulai-di-sini.html">🚀 Mulai di Sini</a><a href="/p/cara-kerja-rebate.html">💰 Cara Kerja Rebate</a><a href="/p/broker-mitra-pipheroes.html">🏦 Broker Mitra</a><a href="/p/kalkulator-pip.html">🧮 Tools</a><a href="/p/faq.html">❔ FAQ</a></nav></div></header>';
  const footer = '<footer class="ph-footer"><div class="ph-wrap"><div class="ph-footer-grid"><section><h2>Pipheroes</h2><p>Panduan rebate forex, broker, cashback trading, dan edukasi untuk membantu trader memahami biaya transaksi dan layanan broker.</p></section><section><h2>Tools Trading</h2><ul><li><a href="/p/kalkulator-pip.html">📊 Kalkulator Pip</a></li><li><a href="/p/broker-mitra-pipheroes.html">Broker Mitra</a></li></ul></section><section><h2>Artikel Terbaru</h2><ul><li><a href="/2025/04/apa-itu-rebate.html">Apa Itu Rebate</a></li><li><a href="/2025/04/psikologi-trading.html">Psikologi Trading</a></li><li><a href="/2025/04/manajemen-risiko-forex.html">Manajemen Risiko Forex</a></li></ul></section></div><div class="ph-footer-bottom"><span>© Pipheroes</span><nav class="ph-footer-nav" aria-label="Navigasi footer"><a href="/p/tentang-pipheroes.html">Tentang</a><a href="/p/kebijakan-privasi.html">Privasi</a><a href="/p/disclaimer.html">Disclaimer</a><a href="/p/syarat-dan-ketentuan.html">Syarat dan Ketentuan</a><a href="/p/faq.html">FAQ</a></nav></div></div></footer>';
  const before = html;
  html = html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, header);
  if (!/<header\b[^>]*class=["'][^"']*ph-header/.test(html)) html = html.replace(/<body\b[^>]*>/i, (m) => m + header);
  html = html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/i, footer);
  if (!/<footer\b[^>]*class=["'][^"']*ph-footer/.test(html)) html = html.replace(/<\/body>/i, footer + "\n</body>");
  if (!html.includes(stylesheet)) html = html.replace(/<\/head>/i, '<link rel="stylesheet" href="' + stylesheet + '">\n</head>');
  if (!html.includes(script)) html = html.replace(/<\/body>/i, '<script src="' + script + '" defer></script>\n</body>');
  if (!html.includes(languageSwitcher)) html = html.replace(/<\/body>/i, '<script src="' + languageSwitcher + '" defer></script>\n</body>');
  if (html !== before) {
    fs.writeFileSync(file, html);
    updated += 1;
  }
}
console.log("Applied Pipheroes static theme to " + updated + " HTML files.");