import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

import { createElement } from "react";
import { renderToString } from "react-dom/server";
import * as main from "yet-another-react-lightbox";
import * as core from "yet-another-react-lightbox/core";
import * as plugins from "yet-another-react-lightbox/plugins";

const pluginNames = [
  "Captions",
  "Counter",
  "Download",
  "Fullscreen",
  "Inline",
  "Rotate",
  "Share",
  "Slideshow",
  "Thumbnails",
  "Video",
  "Zoom",
];

function resolve(entry) {
  return new URL(import.meta.resolve(`yet-another-react-lightbox${entry}`));
}

function render(props) {
  return renderToString(createElement(main.default, { slides: [{ src: "image.jpg" }], ...props }));
}

assert.equal(main.default, main.Lightbox);
assert.equal(core.default, main.default, "The core entry is a separate copy of the main entry");

// a sample of the exports that custom plugins and render functions rely on
for (const name of ["IconButton", "ImageSlide", "addToolbarButton", "createIcon", "createModule", "useController"]) {
  assert.ok(name in main, `${name} is not exported`);
}

assert.match(readFileSync(resolve(""), "utf8"), /^"use client";/);

assert.deepEqual(Object.keys(plugins).sort(), pluginNames);
for (const name of pluginNames) {
  const plugin = await import(`yet-another-react-lightbox/plugins/${name.toLowerCase()}`);
  assert.equal(plugin.default, plugins[name], `${name} differs between its own entry and the plugins entry`);
}

// read by path, because the package does not export its package.json
const manifest = new URL("node_modules/yet-another-react-lightbox/package.json", import.meta.url);
const entries = Object.keys(JSON.parse(readFileSync(manifest, "utf8")).exports);

assert.deepEqual(entries.filter((entry) => entry.endsWith(".css")).sort(), [
  "./plugins/captions.css",
  "./plugins/counter.css",
  "./plugins/thumbnails.css",
  "./styles.css",
]);
for (const entry of entries) {
  const url = resolve(entry.slice(1));
  assert.ok(existsSync(url), `${entry} does not exist`);
  if (!entry.endsWith(".css")) await import(url.href);
}

// the lightbox renders through a portal after mount, so the server output is empty
assert.equal(render({ open: false }), "");
assert.equal(render({ open: true, plugins: Object.values(plugins).filter((plugin) => plugin !== plugins.Inline) }), "");

// the inline lightbox renders in place
assert.match(render({ plugins: [plugins.Inline] }), /yarl__root/);
