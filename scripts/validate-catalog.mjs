import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schema = JSON.parse(
  fs.readFileSync(path.join(root, "schema", "dataset.schema.json"), "utf8"),
);
const datasets = JSON.parse(
  fs.readFileSync(path.join(root, "catalog", "datasets.json"), "utf8"),
);
const ajv = new Ajv2020({ allErrors: true });
addFormats(ajv);
const validateSchema = ajv.compile(schema);
const errors = [];
const warnings = [];
const ids = new Set();
const allowedAccess = new Set(["Direct download", "Free account required"]);
const countUnits = new Set([
  "participants",
  "participant entries",
  "records",
  "recordings",
  "nights",
]);

function requireString(dataset, field, value) {
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`${dataset.id ?? "<missing id>"}: ${field} must be a string`);
  }
}

for (const dataset of datasets) {
  if (!validateSchema(dataset)) {
    for (const issue of validateSchema.errors ?? []) {
      errors.push(
        `${dataset.id ?? "<missing id>"}: schema ${issue.instancePath || "/"} ${issue.message}`,
      );
    }
  }

  requireString(dataset, "id", dataset.id);
  requireString(dataset, "title", dataset.title);
  requireString(dataset, "category", dataset.category);
  requireString(dataset, "description", dataset.description);
  requireString(dataset, "citation", dataset.citation);
  requireString(dataset, "license.name", dataset.license?.name);

  if (ids.has(dataset.id)) errors.push(`${dataset.id}: duplicate id`);
  ids.add(dataset.id);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dataset.id)) {
    errors.push(`${dataset.id}: id must be a lowercase kebab-case slug`);
  }
  if (!Array.isArray(dataset.modalities) || dataset.modalities.length === 0) {
    errors.push(`${dataset.id}: modalities must contain at least one item`);
  }
  if (!Array.isArray(dataset.useCases) || dataset.useCases.length === 0) {
    errors.push(`${dataset.id}: useCases must contain at least one item`);
  }
  if (
    !Number.isInteger(dataset.population?.count) ||
    dataset.population.count <= 0
  ) {
    errors.push(`${dataset.id}: population.count must be a positive integer`);
  }
  if (!countUnits.has(dataset.population?.unit)) {
    errors.push(`${dataset.id}: unsupported population.unit`);
  }
  if (!allowedAccess.has(dataset.distribution?.access)) {
    errors.push(`${dataset.id}: unsupported distribution.access`);
  }
  if (!/^https:\/\//.test(dataset.source?.url ?? "")) {
    errors.push(`${dataset.id}: source.url must use HTTPS`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dataset.verifiedOn ?? "")) {
    errors.push(`${dataset.id}: verifiedOn must use YYYY-MM-DD`);
  }
  if (!dataset.license?.url) {
    warnings.push(
      `${dataset.id}: license version/link is not specified by the publisher`,
    );
  }
}

if (!Array.isArray(datasets) || datasets.length === 0) {
  errors.push("catalog/datasets.json must be a non-empty array");
}

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  process.exit(1);
}

console.log(
  `Validated ${datasets.length} datasets (${warnings.length} warning${
    warnings.length === 1 ? "" : "s"
  }).`,
);
