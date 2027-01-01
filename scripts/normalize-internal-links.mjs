import fs from "node:fs";
import path from "node:path";

const repo = process.env.GITHUB_REPOSITORY ?? "";
const hosts = {
  "pipheroes/pipheroes-id": ["id.pipheroes.com", "idd.pipheroes.com"],
  "pipheroes/pipheroes-en": ["en.pipheroes.com", "enn.pipheroes.com"],
  "pipheroes/pipheroes-my": ["my.pipheroes.com", "myy.pipheroes.com"]
};
const allowedHosts = hosts[repo];
if (!allowedHosts) throw new Error(`Unsupported repository: ${repo}`);

function normalizeAnchorTags(html) {
  return html.replace(/<a\\b[^>]*>/gi, (tag) =>
    tag.replace(/\\bhref=(["'])(https?:\\/\\/[^"']+)\\1/i, (attribute, quote, value) => {
      let url;
      try { url = new URL(value); } catch { return attribute; }
      if (!allowedHosts.includes(url.hostname.toLowerCase())) return attribute;
      const relative = `${url.pathname || "/"}${url.search}${url.hash}`;
      return `href=${quote}${relative}${quote}`;
    })
  );
}

let changed = 0;
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if ([".git", "node_modules"].includes(entry.name)) continue;
      walk(fullPath);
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
