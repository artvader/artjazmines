import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";

const output = ".output/public";
const pages = ["/", "/about", "/services", "/portfolio", "/contact"];
const readPage = (path) => readFile(join(output, path, "index.html"), "utf8");
const meta = (html, name) =>
  [...html.matchAll(/<meta\s+[^>]+>/g)].find(
    ([tag]) =>
      tag.includes(`name="${name}"`) || tag.includes(`property="${name}"`),
  )?.[0];

test("all routes contain search-visible HTML with unique metadata and one h1, without running JavaScript", async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of pages) {
    const html = await readPage(path);
    assert.equal(
      (html.match(/<h1\b/g) || []).length,
      1,
      `${path} heading hierarchy`,
    );
    assert.match(html, /<html[^>]*lang="en"/);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title?.includes("Art Jazmines"), `${path} title`);
    titles.add(title);
    const description = meta(html, "description");
    assert.ok(description?.includes('content="'), `${path} description`);
    descriptions.add(description);
    const canonical = html.match(/<link[^>]+rel="canonical"[^>]*>/)?.[0];
    assert.ok(
      canonical?.includes(`https://artjazmines.pages.dev${path}`),
      `${path} canonical`,
    );
    assert.ok(meta(html, "og:title"));
    assert.ok(meta(html, "robots")?.includes("index, follow"));
    assert.ok(
      !meta(html, "robots")?.includes("noindex"),
      `${path} remains indexable`,
    );
    assert.ok(meta(html, "twitter:card")?.includes("summary_large_image"));
    assert.ok(html.includes("application/ld+json"), `${path} structured data`);
    assert.doesNotMatch(
      html,
      /mailto:|artvader@gmail\.com/i,
      `${path} receiving email privacy`,
    );
    assert.doesNotMatch(
      html,
      /href="(?:#|\/#)/,
      `${path} uses clean navigation paths`,
    );
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(
      main && main.length > 1000,
      `${path} actual server-rendered content`,
    );
  }
  assert.equal(titles.size, 5);
  assert.equal(descriptions.size, 5);
});

test("homepage keeps every section and links to genuine dedicated pages", async () => {
  const home = await readPage("/");
  for (const slug of pages.slice(1)) {
    assert.ok(home.includes(`id="${slug.slice(1)}"`));
    assert.ok(home.includes(`href="${slug}"`), `${slug} is discoverable`);
  }
  assert.equal((home.match(/class="[^"]*project-card/g) || []).length, 7);
  assert.equal((home.match(/class="[^"]*service-card/g) || []).length, 4);
  assert.ok(home.includes("20+"));
  assert.ok(home.includes("Web technologies &amp; tools"));
  for (const skill of ["Bootstrap", "WordPress", "SCSS", "Storybook"])
    assert.ok(home.includes(skill));
  const footerNavigation = home.match(
    /<nav\b[^>]*aria-label="Footer navigation"[^>]*>([\s\S]*?)<\/nav>/,
  )?.[1];
  assert.match(footerNavigation || "", /^<a[^>]+href="\/"[^>]*>Home<\/a>/);
});

test("contact works as a native form before hydration and imagery resolves locally", async () => {
  for (const path of ["/", "/contact"]) {
    const html = await readPage(path);
    assert.match(html, /action="https:\/\/formspree.io\/f\/meaeelvj"/);
    assert.match(html, /method="POST"/);
    for (const name of ["name", "email", "message", "_gotcha"])
      assert.ok(html.includes(`name="${name}"`));
  }
  const home = await readPage("/");
  for (const [, src] of home.matchAll(/<img[^>]+src="(\/[^"?]+)"/g))
    await access(join(output, src));
});

test("sitemap, robots and 404 are generated for static hosting", async () => {
  const sitemap = await readFile(join(output, "sitemap.xml"), "utf8");
  const robots = await readFile(join(output, "robots.txt"), "utf8");
  for (const path of pages)
    assert.ok(
      sitemap.includes(`<loc>https://artjazmines.pages.dev${path}</loc>`),
    );
  assert.ok(
    robots.includes("Sitemap: https://artjazmines.pages.dev/sitemap.xml"),
  );
  const errorPage = await readFile(join(output, "404.html"), "utf8");
  assert.ok(meta(errorPage, "robots")?.includes("noindex"));
});
