import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const HAS_DIST = fs.existsSync(DIST_DIR);

test(
  "Built dist contains index.html, 404.html, sitemap.xml, and robots.txt with expected content",
  { skip: !HAS_DIST && "dist/ not present yet (run npm run build first)" },
  () => {
    const indexPath = path.join(DIST_DIR, "index.html");
    const notFoundPath = path.join(DIST_DIR, "404.html");
    const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
    const robotsPath = path.join(DIST_DIR, "robots.txt");

    assert.equal(fs.existsSync(indexPath), true, "Missing dist/index.html");
    assert.equal(fs.existsSync(notFoundPath), true, "Missing dist/404.html");
    assert.equal(fs.existsSync(sitemapPath), true, "Missing dist/sitemap.xml");
    assert.equal(fs.existsSync(robotsPath), true, "Missing dist/robots.txt");

    const indexHtml = fs.readFileSync(indexPath, "utf8");
    const notFoundHtml = fs.readFileSync(notFoundPath, "utf8");
    const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
    const robotsTxt = fs.readFileSync(robotsPath, "utf8");

    assert.match(indexHtml, /<title>.*<\/title>/i);
    assert.match(indexHtml, /cotizador-form/);
    assert.match(notFoundHtml, /404/);
    assert.match(sitemapXml, /<urlset/i);
    assert.match(robotsTxt, /Sitemap:\s*https:\/\/servicios-limpieza-concepcion\.ashcrow13\.workers\.dev\/sitemap\.xml/);
  },
);
