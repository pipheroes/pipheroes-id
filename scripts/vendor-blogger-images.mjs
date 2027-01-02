import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const imageDirectory = path.join(root, "assets", "images");
const excludedDirectories = new Set([".git", "node_modules", ".github", "migration"]);
const sourceFiles = [];

async function collectFiles(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excludedDirectories.has(entry.name)) {
        await collectFiles(path.join(directory, entry.name));
      }
      continue;
    }
    if (entry.isFile() && /\.(html|css)$/i.test(entry.name)) {
      sourceFiles.push(path.join(directory, entry.name));
    }
  }
}

function isBloggerAsset(value) {
  try {
    const hostname = new URL(value).hostname.toLowerCase();
    return hostname === "blogger.googleusercontent.com"
      || hostname.endsWith(".blogger.googleusercontent.com")
      || hostname.endsWith(".bp.blogspot.com");
  } catch {
    return false;
  }
}

function extensionFor(response, sourceUrl) {
  const contentType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  const byType = new Map([
    ["image/jpeg", ".jpg"],
    ["image/png", ".png"],
    ["image/webp", ".webp"],
    ["image/gif", ".gif"],
    ["image/svg+xml", ".svg"],
    ["image/avif", ".avif"],
  ]);
  if (byType.has(contentType)) return byType.get(contentType);

  const pathnameExtension = path.extname(new URL(sourceUrl).pathname).toLowerCase();
  if (/^\.(jpg|jpeg|png|webp|gif|svg|avif)$/.test(pathnameExtension)) {
    return pathnameExtension === ".jpeg" ? ".jpg" : pathnameExtension;
  }
  throw new Error(\`Unsupported image content type for \${sourceUrl}: \${contentType || "missing"}\`);
}

await collectFiles(root);

const contents = new Map();
const urls = new Set();

for (const file of sourceFiles) {
  const content = await fs.readFile(file, "utf8");
  contents.set(file, content);
  for (const match of content.matchAll(/https?:\/\/[^"'()\s<>]+/g)) {
    if (isBloggerAsset(match[0])) urls.add(match[0]);
  }
}

await fs.mkdir(imageDirectory, { recursive: true });
const replacements = new Map();

for (const sourceUrl of urls) {
  const response = await fetch(sourceUrl, {
    headers: { "user-agent": "Pipheroes-Static-Asset-Mirror/1.0" },
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    throw new Error(\`Image download failed (\${response.status}) for \${sourceUrl}\`);
  }

  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  if (!contentType.startsWith("image/")) {
    throw new Error(\`Remote asset is not an image (\${contentType || "unknown"}): \${sourceUrl}\`);
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 100 || bytes.length > 15 * 1024 * 1024) {
    throw new Error(\`Image size is invalid (\${bytes.length} bytes): \${sourceUrl}\`);
  }

  const extension = extensionFor(response, sourceUrl);
  const digest = createHash("sha256").update(sourceUrl).digest("hex").slice(0, 16);
  const filename = \`blogger-\${digest}\${extension}\`;
  const relativePath = \`/assets/images/\${filename}\`;
  await fs.writeFile(path.join(imageDirectory, filename), bytes);
  replacements.set(sourceUrl, relativePath);
}

for (const [file, original] of contents) {
  let updated = original;
  for (const [sourceUrl, localPath] of replacements) {
    updated = updated.split(sourceUrl).join(localPath);
  }
  if (updated !== original) await fs.writeFile(file, updated);
}

const remaining = [];
for (const file of sourceFiles) {
  const content = await fs.readFile(file, "utf8");
  for (const match of content.matchAll(/https?:\/\/[^"'()\s<>]+/g)) {
    if (isBloggerAsset(match[0])) {
      remaining.push(\`\${path.relative(root, file)}: \${match[0]}\`);
    }
  }
}
if (remaining.length) {
  throw new Error(\`Blogger image URLs remain after localization:\n\${remaining.join("\n")}\`);
}
console.log(\`Localized \${replacements.size} Blogger images across \${sourceFiles.length} HTML/CSS files.\`);
