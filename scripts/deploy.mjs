// scripts/deploy.mjs
// Uploads the built site (public/) to the live server over SFTP (SSH key). Only changed files go up:
// a local manifest (.deploy-manifest.json, git-ignored) remembers the hash of every uploaded file.
// Flags: --dry-run (list what would change, upload nothing), --full (ignore the manifest, upload everything).
// Usage: "npm run site:build" first when the content changed, then "npm run deploy [-- --dry-run]".
// Map: read .env -> collect files (public/) -> rewrite local .test URLs -> diff manifest -> .htaccess -> sftp batch upload
//
// .env (never committed):
//   DEPLOY_HOST=<server hostname>   DEPLOY_USER=…   DEPLOY_PORT=4000   DEPLOY_PATH=/home/<user>/public_html
//   DEPLOY_KEY=~/.ssh/omniaui_deploy (default)
//   DEPLOY_SITE_URL=https://omniaui.eu  DEPLOY_OMNIACSS_URL=https://omniacss.eu   (optional, these are the defaults)

import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const manifestFile = path.join(root, ".deploy-manifest.json");

/** KEY=value lines; the value is taken literally. */
async function readEnv(file) {
  const env = {};
  for (const line of (await fs.readFile(file, "utf8")).split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=(.*)$/i);
    if (m) env[m[1]] = m[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return env;
}

const env = await readEnv(path.join(root, ".env")).catch(() => ({}));
for (const key of ["DEPLOY_HOST", "DEPLOY_USER"]) {
  if (!env[key]) throw new Error(`${key} is missing in .env`);
}
const sshKey = (env.DEPLOY_KEY || "~/.ssh/omniaui_deploy").replace(/^~/, os.homedir());
if (!(await fs.stat(sshKey).catch(() => null))) throw new Error(`SSH key ${sshKey} not found (DEPLOY_KEY in .env)`);
// Accept the cPanel address too ("https://host:2083"). SFTP starts in the home folder.
const host = env.DEPLOY_HOST.replace(/^\w+:\/\//, "").replace(/[:/].*$/, "");
const remoteRoot = env.DEPLOY_PATH || "public_html";
const siteUrl = env.DEPLOY_SITE_URL || "https://omniaui.eu";
const omniacssUrl = env.DEPLOY_OMNIACSS_URL || "https://omniacss.eu";

// Local-only files: source maps (devtools only) and the Herd router (Apache uses .htaccess below).
const SKIP = [/\.map$/, /^index\.php$/];
const TEXT = /\.(html|js|json|css|xml|txt|svg|md)$/;

async function collect() {
  const files = new Map(); // remote path -> local path
  for await (const rel of fs.glob("**/*", { cwd: path.join(root, "public") })) {
    const local = path.join(root, "public", rel);
    if (!(await fs.stat(local)).isFile()) continue;
    const posix = rel.split(path.sep).join("/");
    if (!SKIP.some((re) => re.test(posix))) files.set(posix, local);
  }
  return files;
}

// Search engines: robots.txt points at sitemap.xml, and sitemap.xml lists all pages. Not listed: redirects, noindex
// pages (404.html) and Google Search Console verification files. Pages carry their canonical URL from the layout
// (apps/site/src/layouts/seo.mjs); a page without one (an older static file) gets it here.
// Same rules as scripts/lib/seo-files.mjs in the OmniaCSS repo and the local copy in scripts/build-llms.mjs.
const NOT_A_PAGE = [/(^|\/)google[0-9a-f]+\.html$/, /(^|\/)404\.html$/];
const isPage = (remote) => remote.endsWith(".html") && !NOT_A_PAGE.some((re) => re.test(remote));
const isListable = (html) => !/http-equiv="refresh"/i.test(html) && !/<meta name="robots" content="[^"]*noindex/i.test(html);
// The address of a page: no .html (clean URLs), a folder's index.html is the folder itself.
const pageUrl = (remote) => `${siteUrl}/${remote.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "")}`;
function withCanonical(remote, text) {
  if (!isPage(remote) || !isListable(text) || /rel="canonical"/.test(text)) return text;
  return text.replace("</head>", `<link rel="canonical" href="${pageUrl(remote)}">\n</head>`);
}
async function seoFiles(files) {
  const urls = [];
  const key = (remote) => (remote === "index.html" ? "" : remote); // home first
  for (const [remote, local] of [...files].filter(([remote]) => isPage(remote)).sort(([a], [b]) => (key(a) < key(b) ? -1 : 1))) {
    if (!isListable(await fs.readFile(local, "utf8"))) continue; // redirect from an old URL, or noindex
    const lastmod = (await fs.stat(local)).mtime.toISOString().slice(0, 10);
    urls.push(`  <url><loc>${pageUrl(remote)}</loc><lastmod>${lastmod}</lastmod></url>`);
  }
  return new Map([
    ["robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`],
    ["sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`],
  ]);
}

/** The local build links to the Herd hosts (omniaui.test, omniacss.test); the live site uses the real domains. */
async function contentOf(remote, local) {
  const buf = await fs.readFile(local);
  if (!TEXT.test(remote)) return buf;
  return Buffer.from(withCanonical(remote, buf.toString("utf8").replaceAll("https://omniacss.test", omniacssUrl).replaceAll("https://omniaui.test", siteUrl)));
}

// Security headers for every answer; public/index.php sends the same list on Herd. HSTS only makes sense live.
const securityHeaders = JSON.parse(await fs.readFile(new URL("./security-headers.json", import.meta.url), "utf8"));
const headerLines = Object.entries({ ...securityHeaders, "Strict-Transport-Security": "max-age=31536000" })
  .map(([name, value]) => `  Header always set ${name} "${value}"`)
  .join("\n");

// Same routes as public/index.php on Herd.
const htaccess = `# Generated by scripts/deploy.mjs — changes here are overwritten on the next deploy.
DirectoryIndex index.html
Options -Indexes
# Apache would add a "/" to every folder by itself. For a folder next to a page of the same name that undoes the
# "page wins" rule below and loops (/ui/components -> /ui/components/ -> /ui/components …); the slash rule below
# adds the "/" only to folders that have an index.html.
DirectorySlash Off
AddType application/manifest+json .webmanifest
AddType image/x-icon .ico
AddType "text/markdown; charset=utf-8" .md
# Unknown addresses get the "not found" page (public/404.html, noindex) with status 404.
ErrorDocument 404 /404.html

RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
# The CSS docs live on the OmniaCSS site.
RewriteRule ^(docs|pages)/(.*)$ ${omniacssUrl}/$1/$2 [L,R=301]
# The icon settings are part of the webicons overview
RewriteRule ^ui/icons/settings(\\.html)?$ /ui/webicons [L,R=301]
# Clean URLs (scripts/clean-urls.mjs): an old .html address redirects to the address without it
# (/docs/index.html -> /docs/), and the address without .html serves the file. google*.html keeps its name.
RewriteCond %{THE_REQUEST} \\s/+((?:[^\\s?]*/)?)index\\.html[\\s?] [NC]
RewriteRule ^ /%1 [L,R=301]
RewriteCond %{REQUEST_URI} !/google[0-9a-f]+\\.html$
RewriteCond %{THE_REQUEST} \\s/+([^\\s?]+)\\.html[\\s?] [NC]
RewriteRule ^ /%1 [L,R=301]
# A folder with an index.html keeps its "/" (what DirectorySlash did): /ui -> /ui/.
RewriteCond %{REQUEST_FILENAME} -d
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.*[^/])$ /$1/ [L,R=301]
# A page wins over a folder of the same name (ui/components.html next to ui/components/, which has no index.html):
# "/ui/components/" redirects to "/ui/components" (so relative links on the page resolve from /ui/), which serves the page.
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteCond %{DOCUMENT_ROOT}/$1/index.html !-f
RewriteRule ^(.+)/$ /$1 [L,R=301]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+)$ $1.html [L]

<IfModule mod_headers.c>
${headerLines}
  Header always unset X-Powered-By
  Header unset X-Powered-By
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml font/ttf
</IfModule>
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  # CSS and JS URLs carry a content hash (?v=…), see scripts/cache-bust-assets.mjs.
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType font/ttf "access plus 1 year"
  ExpiresByType image/webp "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 month"
</IfModule>
`;

const files = await collect();

// ui/pro.html carries placeholders until the Polar checkout links exist: never put those online.
const pro = files.get("ui/pro.html");
if (pro && /POLAR_(CHECKOUT|PORTAL)/.test(await fs.readFile(pro, "utf8"))) {
  throw new Error("ui/pro.html still has POLAR_CHECKOUT_* / POLAR_PORTAL placeholders: fill in the Polar links first");
}

const uploads = [];
const manifest = args.has("--full") ? {} : JSON.parse(await fs.readFile(manifestFile, "utf8").catch(() => "{}"));
const next = {};
// Generated files. robots.txt and sitemap.xml always come fresh with the live address (public/ may hold local copies
// for Herd, made by scripts/build-llms.mjs).
for (const name of ["robots.txt", "sitemap.xml"]) files.delete(name);
// A local page for comparing drafts: never online.
files.delete("voorstellen.html");
const generated = new Map([[".htaccess", htaccess], ...(await seoFiles(files))]);
for (const [remote, local] of [...files, ...[...generated.keys()].map((name) => [name, null])]) {
  const body = local ? await contentOf(remote, local) : Buffer.from(generated.get(remote));
  const hash = crypto.createHash("sha1").update(body).digest("hex");
  next[remote] = hash;
  if (manifest[remote] !== hash) uploads.push([remote, body]);
}
const bytes = uploads.reduce((n, [, body]) => n + body.length, 0);
console.log(`[deploy] ${files.size + generated.size} files, ${uploads.length} changed (${(bytes / 1024 / 1024).toFixed(1)} MB) → sftp ${host}:${remoteRoot}`);
if (dryRun || !uploads.length) {
  for (const [remote] of uploads) console.log(`  ${remote}`);
  process.exit(0);
}

// SFTP with the system OpenSSH client (Windows and Git Bash ship it): write the changed files to a staging folder,
// then one batch session creates the folders ("-" ignores "already exists") and uploads them.
const stage = await fs.mkdtemp(path.join(os.tmpdir(), "omniaui-deploy-"));
const quote = (p) => `"${p.replaceAll("\\", "/")}"`;
const dirs = new Set();
const puts = [];
for (const [remote, body] of uploads) {
  const local = path.join(stage, remote);
  await fs.mkdir(path.dirname(local), { recursive: true });
  await fs.writeFile(local, body);
  for (let d = path.posix.dirname(remote); d !== "."; d = path.posix.dirname(d)) dirs.add(d);
  puts.push(`put ${quote(local)} ${quote(path.posix.join(remoteRoot, remote))}`);
}
const mkdirs = [...dirs].sort((a, b) => a.length - b.length).map((d) => `-mkdir ${quote(path.posix.join(remoteRoot, d))}`);
const batch = path.join(stage, "batch.txt");
await fs.writeFile(batch, [...mkdirs, ...puts].join("\n") + "\n");
try {
  const sftp = spawnSync("sftp", ["-b", batch, "-i", sshKey, "-o", "IdentitiesOnly=yes", "-o", "BatchMode=yes", "-P", env.DEPLOY_PORT || "22", `${env.DEPLOY_USER}@${host}`], { encoding: "utf8" });
  // "mkdir … Failure" only means the folder exists already.
  const errors = sftp.stderr.split(/\r?\n/).filter((l) => l.trim() && !/^remote mkdir .*: Failure$/.test(l));
  if (sftp.status !== 0 || errors.length) throw new Error(`sftp failed (exit ${sftp.status}):\n${errors.join("\n")}`);
  Object.assign(manifest, next);
  console.log(`[deploy] done: ${siteUrl}`);
} finally {
  await fs.rm(stage, { recursive: true, force: true });
  await fs.writeFile(manifestFile, JSON.stringify(manifest, null, 1) + "\n");
}
