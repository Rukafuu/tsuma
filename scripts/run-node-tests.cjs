"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const PROJECT_ROOT = path.join(__dirname, "..");

function findTestFiles(dir) {
  const fullDir = path.join(PROJECT_ROOT, dir);
  if (!fs.existsSync(fullDir)) return [];
  return fs
    .readdirSync(fullDir)
    .filter((file) => file.endsWith(".test.cjs"))
    .map((file) => path.join(dir, file));
}

const testFiles = [...findTestFiles("electron"), ...findTestFiles("scripts")];

const result = spawnSync(process.execPath, ["--test", ...testFiles], {
  cwd: PROJECT_ROOT,
  stdio: "inherit",
});

process.exit(result.status ?? 0);
