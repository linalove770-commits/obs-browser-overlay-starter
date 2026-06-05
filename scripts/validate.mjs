#!/usr/bin/env node
// Repository sanity check — no dependencies.
//   1. Required files exist.
//   2. Runtime files (overlay/, assets/) contain no credential-like strings.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.cwd();
const required = [
  "overlay/obs_timer.html",
  "overlay/obs_control.html",
  "README.md",
  "LICENSE"
];
const forbidden = ["PHPSESSID", "auth_token", "ct0", "token", "password", "secret"];
const scanDirs = ["overlay", "assets"];
const scanExt = new Set([".html", ".htm", ".js", ".mjs", ".css", ".svg", ".json"]);

const errors = [];

for (const f of required) {
  if (!existsSync(join(root, f))) errors.push("Missing required file: " + f);
}

function scanFile(rel) {
  const text = readFileSync(join(root, rel), "utf8").toLowerCase();
  for (const needle of forbidden) {
    if (text.includes(needle.toLowerCase())) {
      errors.push('Forbidden string "' + needle + '" found in ' + rel);
    }
  }
}

function walk(dir) {
  const abs = join(root, dir);
  if (!existsSync(abs)) return;
  for (const name of readdirSync(abs)) {
    const rel = dir + "/" + name;
    if (statSync(join(root, rel)).isDirectory()) walk(rel);
    else if (scanExt.has(extname(name).toLowerCase())) scanFile(rel);
  }
}

scanDirs.forEach(walk);

if (errors.length) {
  console.error("Validation failed:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("Validation passed: required files present, no credential-like strings in runtime files.");
