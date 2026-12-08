import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { mergeClasses } from "../app/utils/classes.ts";

test("caller utilities replace shared defaults while preserving semantic hooks", () => {
  const result = mergeClasses(
    "surface-card rounded-card p-8 text-section text-heading md:p-10 font-body font-bold",
    ["rounded-xl p-4 text-sm text-body md:p-6 font-display"],
  );
  for (const kept of [
    "surface-card",
    "rounded-xl",
    "p-4",
    "text-sm",
    "text-body",
    "md:p-6",
    "font-display",
    "font-bold",
  ])
    assert.ok(result.split(" ").includes(kept), kept);
  for (const removed of [
    "rounded-card",
    "p-8",
    "text-section",
    "text-heading",
    "md:p-10",
    "font-body",
  ])
    assert.ok(!result.split(" ").includes(removed), removed);
  assert.ok(!result.includes("!"));
});

test("named material utilities and local custom properties can be replaced", () => {
  assert.equal(
    mergeClasses(
      "surface-card bg-card [--bloom-a:1_2_3]",
      "bg-none bg-indigo [--bloom-a:4_5_6]",
    ),
    "surface-card bg-none bg-indigo [--bloom-a:4_5_6]",
  );
});

test("component hooks have no external selector rules or important utility overrides", async () => {
  const cssFiles = await readdir("app/assets/css");
  for (const file of cssFiles.filter((file) => file.endsWith(".css"))) {
    const css = await readFile(`app/assets/css/${file}`, "utf8");
    assert.doesNotMatch(
      css,
      /^\s*[.#][\w-]+(?:\s|:|\.|\[|\{|,)/m,
      `${file}: component selectors belong in templates`,
    );
    assert.doesNotMatch(
      css,
      /@apply|!important|@media/,
      `${file}: states/responsive styles belong in utilities`,
    );
  }
  for (const file of (await readdir("app/components")).filter((file) =>
    file.endsWith(".vue"),
  )) {
    const source = await readFile(`app/components/${file}`, "utf8");
    assert.doesNotMatch(
      source,
      /<style\b/,
      `${file}: no hidden local stylesheet`,
    );
    assert.doesNotMatch(
      source,
      /class="[^"\n]*!/,
      `${file}: important class modifier`,
    );
  }
});
