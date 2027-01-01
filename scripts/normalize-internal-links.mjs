import fs from "node:fs";
import path from "node:path";

const hosts = {
  "pipheroes/pipheroes-id": ["id.pipheroes.com", "idd.pipheroes.com"],
  "pipheroes/pipheroes-en": ["en.pipheroes.com", "enn.pipheroes.com"],
  "pipheroes/pipheroes-my": ["my.pipheroes.com", "myy.pipheroes.com"]
};
const allowedHosts = hosts[process.env.GITHUB_REPOSITORY ?? ""];
if (!allowedHosts) throw new Error("Unsupported repository");

function normalizeAnchorTags(html) {
  return html.replace(/<a\b[^>]*>/gi, (tag) =>
    tag.replace(/\bhref=(["'])(https?:\/\/[^"']+)\1/i, (attribute, quote, value) => {
      let url;
      try { url = new URL(value); } catch { return attribute; }
      if (!allowedHosts.includes(url.hostname.toLowerCase())) return attribute;
      return `href=${quote}${url.pathname || "/"}${url.search}${url.hash}${quote}`;
    })
  );
}

let changed = 0;
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (![".git", "node_modules"].includes(entry.name)) walk(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      const original = fs.readFileSync(fullPath, "utf8");
      const updated = normalizeAnchorTags(original);
      if (updated !== original) {
        fs.writeFileSync(fullPath, updated);
        changed += 1;
      }
    }
  }
}
walk(".");
console.log(`Normalized internal anchor URLs in ${changed} HTML files.`);
