// Packs the library, installs the tarball into a temporary project, and checks it as a consumer would.
// Requires `npm run build`.

import assert from "node:assert/strict";
import { exec, execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { cp, mkdir, mkdtemp, readdir, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";
import { after, before, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const root = fileURLToPath(new URL("../..", import.meta.url));
const tsc = path.join(root, "node_modules/typescript/bin/tsc");
const library = "node_modules/yet-another-react-lightbox";

const { exports, typesVersions } = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

// several entries can share the same declarations, and stylesheets have none
const declarations = new Set(
  Object.values(exports)
    .map(({ types }) => types)
    .filter(Boolean),
);

const declarationFlags = [
  "--ignoreConfig",
  "--noEmit",
  "--strict",
  "--skipDefaultLibCheck",
  "--target",
  "es2020",
  "--module",
  "esnext",
  "--moduleResolution",
  "bundler",
];

/** @type {string} */
let consumer;

async function runNode(...args) {
  try {
    await promisify(execFile)(process.execPath, args, { cwd: consumer });
  } catch (error) {
    // tsc reports errors to stdout, which is not a part of the error message
    throw new Error(`node ${args.join(" ")}\n${error.stdout}${error.stderr}`, { cause: error });
  }
}

async function installPackage() {
  const target = path.join(consumer, library);
  await mkdir(target, { recursive: true });
  await promisify(exec)(`npm pack --ignore-scripts --pack-destination "${consumer}"`, { cwd: root });
  // npm 10 also prints the output of the `prepare` script, so the file name cannot be read from stdout
  const tarball = (await readdir(consumer)).find((file) => file.endsWith(".tgz"));
  await promisify(execFile)("tar", ["-xzf", `../../${tarball}`, "--strip-components=1"], { cwd: target });
}

async function linkDependencies() {
  await mkdir(path.join(consumer, "node_modules/@types"), { recursive: true });
  await Promise.all(
    ["react", "react-dom", "@types/react"].map((name) =>
      symlink(path.join(root, "node_modules", name), path.join(consumer, "node_modules", name), "junction"),
    ),
  );
}

before(async () => {
  consumer = await realpath(await mkdtemp(path.join(tmpdir(), "yet-another-react-lightbox-")));
  await cp(new URL("consumer", import.meta.url), consumer, { recursive: true });
  await writeFile(path.join(consumer, "package.json"), JSON.stringify({ private: true, type: "module" }));
  await Promise.all([installPackage(), linkDependencies()]);
});

after(async () => {
  if (consumer) await rm(consumer, { recursive: true, force: true });
});

describe("package", { concurrency: availableParallelism() }, () => {
  test("types: bundler resolution", () => runNode(tsc, "-p", "."));

  test("types: nodenext resolution", () =>
    runNode(tsc, "-p", ".", "--module", "nodenext", "--moduleResolution", "nodenext"));

  // TypeScript 7 cannot run the `node10` resolution, so compare the maps instead
  test("types: typesVersions matches exports", () => {
    const expected = Object.fromEntries(
      Object.entries(exports)
        .filter(([, { types }]) => types)
        .map(([entry, { types }]) => [entry === "." ? "*" : entry.slice(2), [types.slice(2)]]),
    );
    assert.deepEqual(typesVersions, { "*": expected });
  });

  // Each file gets its own program: TypeScript can omit errors in a module augmentation when several plugins are
  // checked together.
  declarations.forEach((types) => {
    test(`types: ${types}`, () =>
      runNode(tsc, ...declarationFlags, path.join(library, exports["."].types), path.join(library, types)));
  });

  test("runtime: exports and SSR", () => runNode("runtime.mjs"));
});
