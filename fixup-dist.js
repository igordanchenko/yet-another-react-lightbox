import os from "os";
import fs from "fs";
import path from "path";
import ts from "typescript";
import { globSync } from "glob";
import chokidar from "chokidar";

const ROOT = "dist";

/**
 * Read file contents.
 *
 * @param {string} file - file name
 * @returns {string} - file contents
 */
function readFile(file) {
  return fs.readFileSync(path.resolve(file), { encoding: "utf8", flag: "r" });
}

/**
 * Write file contents.
 *
 * @param {string} file - file name
 * @param {string} data - file contents
 */
function writeFile(file, data) {
  fs.writeFileSync(path.resolve(file), data, { encoding: "utf8" });
}

/**
 * Edit file contents.
 *
 * @param {string} file - file name
 * @param {function} callback - callback function
 */
function editFile(file, callback) {
  if (fs.existsSync(file)) {
    const data = readFile(file);
    const result = callback(data);

    // unnecessary writes would keep re-triggering watch mode
    if (result !== data) writeFile(file, result);
  }
}

/**
 * Fixup main bundle.
 *
 * @param {string} file - file name
 */
function fixupMainBundle(file) {
  editFile(file, (data) => {
    if (data.startsWith('"use client";')) return data;

    const regex = /import.*\r?\n/g;
    return ['"use client";', ...data.match(regex).map((line) => line.trim()), data.replaceAll(regex, "").trim()].join(
      os.EOL,
    );
  });
}

/**
 * Remove side effect imports.
 *
 * @param {string} file - file name
 */
function cleanupSideEffectImports(file) {
  editFile(file, (data) => {
    const regex = /import\s*['"]+[^'"]+['"]+;*\r?\n/g;
    return data.replaceAll(regex, "");
  });
}

/**
 * Parse TypeScript declarations.
 *
 * @param {string} data - file contents
 * @returns {ts.SourceFile} - syntax tree
 */
function parseDeclarations(data) {
  return ts.createSourceFile("index.d.ts", data, ts.ScriptTarget.Latest);
}

/**
 * List names exported from the types bundle.
 *
 * @returns {Set<string>} - exported names
 */
function listExportedTypes() {
  const { statements } = parseDeclarations(readFile(`${ROOT}/types.d.ts`));
  return new Set(
    statements
      .filter(ts.isExportDeclaration)
      .flatMap(({ exportClause }) => exportClause.elements.map(({ name }) => name.text)),
  );
}

/**
 * List identifiers that module augmentations refer to, leaving out the names they declare.
 *
 * @param {string} data - file contents
 * @returns {Set<string>} - identifiers
 */
function listAugmentationReferences(data) {
  const identifiers = new Set();

  function visit(node) {
    ts.forEachChild(node, (child) => {
      if (ts.isIdentifier(child) && child !== node.name) identifiers.add(child.text);
      visit(child);
    });
  }

  parseDeclarations(data).statements.filter(ts.isModuleDeclaration).forEach(visit);

  return identifiers;
}

/**
 * Fixup plugin's imports.
 *
 * In the source code, module augmentations can refer to the types declared in `types.ts` without
 * importing them. The published augmentations target the package entry point, where those names are
 * out of scope, so import the ones they use.
 *
 * @param {string} file - file name
 * @param {Set<string>} exportedTypes - names exported from the types bundle
 */
function fixupPluginsImports(file, exportedTypes) {
  editFile(file, (data) => {
    const used = [...listAugmentationReferences(data)].filter((name) => exportedTypes.has(name));
    return data.replace(/import\s*\{(.*)}\s*from\s*['"]\.\.\/\.\.\/types\.js['"]/, (_, specifiers) => {
      const imports = new Set([...specifiers.trim().split(/\s*,\s*/), ...used]);
      return `import { ${[...imports].join(", ")} } from '../../types.js'`;
    });
  });
}

/**
 * Fixup plugin's module augmentation.
 *
 * @param {string} file - file name
 */
function fixupPluginsModuleAugmentation(file) {
  editFile(file, (data) => {
    const regex = /declare module "\.\.\/\.\.\/types.js"/g;
    return data.replaceAll(regex, 'declare module "yet-another-react-lightbox"');
  });
}

/**
 * Run all fix-ups.
 *
 * @param {boolean} [watchMode] - watch mode flag
 */
function fixup(watchMode) {
  try {
    fixupMainBundle(`${ROOT}/index.js`);

    globSync(`${ROOT}/**/*.{js,d\\.ts}`).forEach((file) => {
      cleanupSideEffectImports(file);
    });

    const exportedTypes = listExportedTypes();
    globSync(`${ROOT}/plugins/*/index.d.ts`).forEach((file) => {
      fixupPluginsModuleAugmentation(file);
      fixupPluginsImports(file, exportedTypes);
    });

    globSync(`${ROOT}/**/*-*.{js,d\\.ts}`).forEach((file) => {
      // eslint-disable-next-line no-console
      console.error(`Unexpected chunk: ${file}${os.EOL}`);

      if (!watchMode) {
        process.exit(1);
      }
    });
  } catch (error) {
    if (watchMode) {
      // eslint-disable-next-line no-console
      console.error(error);
    } else {
      throw error;
    }
  }
}

/**
 * Run all fix-ups in watch mode.
 */
function watch() {
  let timeout;
  let running = false;
  chokidar.watch(ROOT).on("all", () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      if (!running) {
        running = true;
        try {
          fixup(true);
        } finally {
          running = false;
        }
      }
    }, 3_000);
  });
}

/**
 * Main entrypoint.
 */
function main() {
  if ([...process.argv].includes("-w")) {
    watch();
  } else {
    fixup();
  }
}

main();
