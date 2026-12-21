import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const repositories = JSON.parse(read("src/data/repositories.json"));
const headings = {
  joomengine: "JoomEngine",
  octoleo: "OctoLeo",
  getbible: "GetBible",
  kumwe: "Kumwe App and Business Platform",
  "vast-development-method": "Vast Development Method",
  trueChristian: "True Christian Publishing and Ministry Systems",
  Llewellynvdm: "Personal Engineering and Joomla Applications",
  "joomla-docker": "Official Joomla Project Contribution",
  sermonindex: "SermonIndex Data Systems",
  mychamplain: "Formal-Study Software Repositories",
  namibia: "Historical Namibian Joomla Applications",
  "vdm-io": "Earlier Joomla and Infrastructure Utilities",
};

function sentence(text) {
  const trimmed = text.trim();
  return /[.!?]$/.test(trimmed) ? trimmed : trimmed + ".";
}

function entry(record) {
  const {
    owner,
    name,
    repository,
    url,
    purpose,
    role,
    technologies,
    firstEvidence,
    latestEvidence,
  } = record;
  const dates = [...new Set([firstEvidence, latestEvidence].filter(Boolean))].join(" to ");
  const credit = record.attribution === "team" ? "Team project. " : "";
  const label = owner === "vdm-io" ? name : repository;
  const fields = [
    `- **[${label}](${url})** — ${credit}${sentence(purpose)}`,
    `**Technologies:** ${sentence(technologies.join(", "))}`,
    `**Role:** ${sentence(role)}`,
  ];
  if (dates) fields.push(`**Dated public evidence:** ${dates}.`);
  return fields.join(" ") + "\n  " + sentence(record.significance);
}

function catalogue() {
  const groups = Object.groupBy(repositories, (record) => record.owner);
  for (const owner of Object.keys(groups)) {
    if (!Object.hasOwn(headings, owner)) throw new Error(`Missing catalogue heading for ${owner}`);
  }
  return Object.entries(headings)
    .filter(([owner]) => groups[owner])
    .map(([owner, heading]) => `## ${heading}\n\n${groups[owner].map(entry).join("\n")}`)
    .join("\n\n");
}

const check = process.argv.includes("--check");
function sync(path, text) {
  if (read(path) === text) return;
  if (check) throw new Error(`${path} is out of date. Run npm run sync:cvs.`);
  writeFileSync(new URL(path, root), text);
}

for (const [kind, route] of [
  ["Executive", "cv"],
  ["Exhaustive", "record"],
]) {
  const path = `sources/${kind}_CV.md`;
  let source = read(path);
  if (kind === "Exhaustive") {
    const start = "<!-- catalogue:start -->",
      end = "<!-- catalogue:end -->";
    const before = source.indexOf(start),
      after = source.indexOf(end);
    if (before < 0 || after <= before) throw new Error("Missing catalogue boundaries");
    source = source.slice(0, before) + start + "\n\n" + catalogue() + "\n\n" + source.slice(after);
    sync(path, source);
  }
  const page = `src/pages/${route}/index.md`;
  // DocumentLayout supplies the name, title and portrait. Keep the route metadata.
  const header = read(page).match(/^---\n[\s\S]+?\n---\n\n/)?.[0];
  const intro = source.indexOf("**Senior Software");
  if (!header || intro === -1) throw new Error(`Unrecognised CV heading in ${page} or ${path}`);
  const body = source.slice(intro).replace(/^!\[.*?\]\(.*?\)\n\n/m, "");
  sync(page, header + body);
}
