import { fileURLToPath } from "node:url";
import child_process from "child_process";
import path from "path";
import fse from "fs-extra";

function resolve(...paths) {
  return fileURLToPath(new URL(path.join(...paths), import.meta.url));
}

function execSync(cmd) {
  child_process.execSync(cmd, { cwd: resolve(), timeout: 300_000, stdio: "inherit" });
}

execSync("npm install --no-save");

function copySync(file) {
  const target = resolve("node_modules", "yet-another-react-lightbox", file);
  fse.removeSync(target);
  fse.copySync(resolve("..", "..", file), target);
}

copySync("dist");
copySync("package.json");

execSync("npm run build");

/**
 * Type-check the published declarations with `skipLibCheck` off (the compiler's default).
 *
 * Each plugin gets its own program: TypeScript can omit errors in a module augmentation when several
 * plugins are checked together.
 */
function checkDeclarations() {
  const root = "node_modules/yet-another-react-lightbox";
  const { exports } = fse.readJsonSync(resolve(root, "package.json"));
  const core = `${root}/${exports["."].types}`;

  Object.values(exports).forEach(({ types }) => {
    // stylesheets have no types
    if (!types) return;

    execSync(
      `node node_modules/typescript/bin/tsc --ignoreConfig --noEmit --strict --target es2020 --module esnext --moduleResolution bundler ${core} ${root}/${types}`,
    );
  });
}

checkDeclarations();
