import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = path.join(root, "catalog", "datasets.json");
const categoryDir = path.join(root, "catalog", "categories");
const readmePath = path.join(root, "README.md");
const datasets = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

function categorySlug(category) {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function compareStrings(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

function markdownCell(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
}

function buildDatasetTable(entries) {
  const rows = [...entries]
    .sort((left, right) => compareStrings(left.title, right.title))
    .map((dataset) => {
      const title = markdownCell(dataset.title);
      const category = markdownCell(dataset.category);
      const modalities = markdownCell(dataset.modalities.join(", "));
      const population = markdownCell(
        `${dataset.population.count} ${dataset.population.unit}`,
      );
      const license = markdownCell(dataset.license.name);
      return `| [${title}](${dataset.source.url}) | ${category} | ${modalities} | ${population} | ${license} |`;
    });

  return [
    "| Dataset | Category | Modalities | Population | License |",
    "| --- | --- | --- | ---: | --- |",
    ...rows,
  ].join("\n");
}

const byCategory = new Map();
for (const dataset of datasets) {
  const entries = byCategory.get(dataset.category) ?? [];
  entries.push(dataset);
  byCategory.set(dataset.category, entries);
}

fs.rmSync(categoryDir, { recursive: true, force: true });
fs.mkdirSync(categoryDir, { recursive: true });

const categorySlugs = new Set();
const categories = [...byCategory.entries()]
  .sort(([left], [right]) => compareStrings(left, right))
  .map(([category, entries]) => {
    const slug = categorySlug(category);
    if (categorySlugs.has(slug)) {
      throw new Error(`Category slug collision: ${category} -> ${slug}`);
    }
    categorySlugs.add(slug);
    const sortedEntries = entries.sort((left, right) =>
      compareStrings(left.title, right.title),
    );
    fs.writeFileSync(
      path.join(categoryDir, `${slug}.json`),
      `${JSON.stringify(sortedEntries, null, 2)}\n`,
    );
    return {
      id: slug,
      title: category,
      datasetCount: sortedEntries.length,
      path: `categories/${slug}.json`,
    };
  });

const index = {
  name: "WorldChangers NeuroData Catalog",
  schemaVersion: "1.0.0",
  datasetCount: datasets.length,
  categoryCount: categories.length,
  updatedOn: datasets
    .map((dataset) => dataset.verifiedOn)
    .sort()
    .at(-1),
  datasets: "datasets.json",
  schema: "../schema/dataset.schema.json",
  categories,
};

fs.writeFileSync(
  path.join(root, "catalog", "index.json"),
  `${JSON.stringify(index, null, 2)}\n`,
);

const tableStart = "<!-- BEGIN GENERATED DATASET TABLE -->";
const tableEnd = "<!-- END GENERATED DATASET TABLE -->";
const readme = fs.readFileSync(readmePath, "utf8");
const startIndex = readme.indexOf(tableStart);
const endIndex = readme.indexOf(tableEnd);

if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
  throw new Error("README dataset table markers are missing or out of order");
}

const generatedTable = `${tableStart}
${buildDatasetTable(datasets)}
${tableEnd}`;
const nextReadme =
  readme.slice(0, startIndex) +
  generatedTable +
  readme.slice(endIndex + tableEnd.length);

fs.writeFileSync(readmePath, nextReadme);
