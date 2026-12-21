import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const profile = JSON.parse(readFileSync(new URL("../src/data/profile.json", import.meta.url)));
const projects = JSON.parse(readFileSync(new URL("../src/data/projects.json", import.meta.url)));
const repositories = JSON.parse(
  readFileSync(new URL("../src/data/repositories.json", import.meta.url)),
);
const projectIds = new Set(projects.map((project) => project.id));

test("every capability has evidence that resolves to a project record", () => {
  assert.ok(profile.capabilities.length >= 12);

  for (const capability of profile.capabilities) {
    assert.ok(capability.id);
    assert.ok(capability.summary.length > 40);
    assert.ok(capability.application.length > 60);
    assert.ok(capability.evidence.length > 0);
    for (const evidenceId of capability.evidence) {
      assert.ok(projectIds.has(evidenceId), `${capability.id} references missing ${evidenceId}`);
    }
  }
});

test("project identifiers and routes are unique", () => {
  assert.equal(projectIds.size, projects.length);
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
});

test("each project provides technical depth and direct HTTPS evidence", () => {
  for (const project of projects) {
    assert.ok(project.summary.length > 60, `${project.id} needs a meaningful summary`);
    assert.ok(project.architecture.length >= 3, `${project.id} needs architecture detail`);
    assert.ok(project.interfaces.length >= 3, `${project.id} needs interface detail`);
    assert.ok(project.decisions.length >= 2, `${project.id} needs decision detail`);
    assert.ok(project.quality.length >= 3, `${project.id} needs quality detail`);
    assert.ok(project.evidenceLinks.length > 0, `${project.id} needs evidence`);

    for (const link of project.evidenceLinks) {
      assert.equal(new URL(link.url).protocol, "https:");
    }
  }
});

test("the 22 flagship briefs preserve canonical order and interpretation limits", () => {
  const flagships = projects
    .filter((project) => project.flagship)
    .sort((left, right) => left.rank - right.rank);

  assert.equal(flagships.length, 22);
  assert.deepEqual(
    flagships.map((project) => project.id),
    [
      "jcb",
      "playground",
      "joomla-mcp",
      "octovault",
      "getbible-api",
      "kumwe-cms",
      "kumwe-studio",
      "php-wasm",
      "octojoom",
      "joomengine-containers",
      "librarian",
      "joomla-docker",
      "octosolar",
      "kumwe-engine",
      "ductor",
      "erp-architecture",
      "robot",
      "sword",
      "scripture",
      "opencode-platform",
      "colibri-setup",
      "getbible-v3",
    ],
  );

  for (const project of flagships) {
    assert.ok(project.keyEvidence.length > 60);
    assert.ok(project.evidenceLimits.length > 40);
    assert.match(project.reviewedTo, /^2026-\d{2}-\d{2}$/);
  }
});

test("chronology, title, education limits, confidentiality and contact policy remain explicit", () => {
  const serialized = JSON.stringify(profile);
  assert.equal(
    profile.identity.title,
    "Director | Senior Architectural Engineer of Intelligent Software and Systems",
  );
  assert.ok(profile.timeline.some((item) => item.period === "2008–present"));
  assert.ok(profile.timeline.some((item) => item.period === "2010–present"));
  assert.ok(profile.timeline.some((item) => /official Joomla volunteer service/i.test(item.title)));
  assert.match(serialized, /degree not completed/);
  assert.match(serialized, /confidential/i);
  assert.equal(profile.identity.telegram, "https://t.me/llewellynvdm");
  assert.equal(Object.hasOwn(profile.identity, "email"), false);
  assert.equal(Object.hasOwn(profile.identity, "telephone"), false);
  assert.doesNotMatch(serialized, /top 3%/i);
  assert.doesNotMatch(serialized, /GitBible version 2|Summon index/i);
});

test("the canonical repository record contains 191 unique, directly linked lineages", () => {
  assert.equal(repositories.length, 191);
  assert.equal(
    new Set(repositories.map((repository) => repository.repository)).size,
    repositories.length,
  );
  assert.equal(new Set(repositories.map((repository) => repository.url)).size, repositories.length);
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(Object.groupBy(repositories, (repository) => repository.tier)).map(
        ([tier, records]) => [tier, records.length],
      ),
    ),
    {
      flagship: 22,
      major: 47,
      supporting: 83,
      "historical / foundation": 39,
    },
  );

  for (const repository of repositories) {
    assert.ok(repository.rank >= 1 && repository.rank <= repositories.length);
    assert.ok(repository.purpose.length > 20, `${repository.repository} needs meaningful purpose`);
    assert.ok(
      repository.significance.length > 20,
      `${repository.repository} needs professional significance`,
    );
    assert.ok(Array.isArray(repository.technologies));
    assert.equal(new URL(repository.url).hostname, "github.com");
    if (repository.firstEvidence) {
      assert.match(repository.firstEvidence, /^\d{4}-\d{2}-\d{2}$/);
    }
    if (repository.latestEvidence) {
      assert.match(repository.latestEvidence, /^\d{4}-\d{2}-\d{2}$/);
    }
    if (repository.projectId) {
      assert.ok(
        projectIds.has(repository.projectId),
        `${repository.repository} references missing project ${repository.projectId}`,
      );
    }
  }
});

test("the canonical record includes the complete flagship repository order", () => {
  const flagships = repositories
    .filter((repository) => repository.tier === "flagship")
    .sort((left, right) => left.rank - right.rank);

  assert.deepEqual(
    flagships.map((repository) => repository.repository),
    [
      "joomengine/Joomla-Component-Builder",
      "joomengine/playground",
      "joomengine/mcp_component",
      "octoleo/octovault",
      "getbible/api",
      "kumwe/app",
      "kumwe/studio",
      "joomengine/php-wasm-int64",
      "octoleo/octojoom",
      "octoleo/joomengine",
      "getbible/librarian",
      "joomla-docker/docker-joomla",
      "octoleo/octosolar",
      "kumwe/engine",
      "vast-development-method/ductor",
      "vast-development-method/odoo-doc",
      "getbible/robot",
      "getbible/sword",
      "getbible/scripture",
      "vast-development-method/opencode-platform",
      "vast-development-method/colibri-setup",
      "getbible/v3_builder",
    ],
  );
});

test("Kumwe App preserves its historical audit and now covers RC4", () => {
  const kumweProject = projects.find((project) => project.id === "kumwe-cms");
  const kumweRepository = repositories.find((repository) => repository.repository === "kumwe/app");
  assert.ok(kumweProject);
  assert.equal(kumweProject.flagship, true);
  assert.equal(kumweProject.rank, 6);
  assert.equal(kumweProject.featured, true);
  assert.equal(kumweProject.reviewedTo, "2026-12-21");

  assert.ok(kumweRepository);
  assert.equal(kumweRepository.tier, "flagship");
  assert.equal(kumweRepository.rank, 6);
  assert.equal(kumweRepository.projectId, "kumwe-cms");
  assert.equal(kumweRepository.latestEvidence, "2026-12-15");
  assert.equal(kumweRepository.metrics.commits, 331);
  assert.equal(kumweRepository.metrics.uniquePaths, 2054);
});

test("Shell and native engineering evidence extends beyond the newest flagships", () => {
  const repositoryNames = new Set(repositories.map((repository) => repository.repository));
  for (const repository of [
    "octoleo/octojoom",
    "octoleo/octosync",
    "octoleo/joomengine",
    "Llewellynvdm/Backup-System",
    "Llewellynvdm/CoinRate",
    "Llewellynvdm/game-of-life",
    "Llewellynvdm/GoFish",
  ]) {
    assert.ok(repositoryNames.has(repository), `${repository} is missing from the public record`);
  }
});

test("each flagship has one lead repository, matching rank and working evidence links", () => {
  const ordered = projects.filter((project) => project.flagship);
  assert.equal(profile.proof[2].value, String(repositories.length));
  assert.equal(profile.proof[3].value, String(ordered.length));
  for (const [index, row] of repositories.entries()) {
    assert.equal(row.rank, index + 1);
    assert.equal(row.url, "https://github.com/" + row.repository);
    assert.ok(row.technologies.length, row.repository);
    if (row.firstEvidence && row.latestEvidence)
      assert.ok(row.firstEvidence <= row.latestEvidence, row.repository);
    if (row.tier === "flagship") {
      const project = ordered[index];
      assert.equal(row.projectId, project.id);
      assert.equal(project.rank, row.rank);
      assert.equal(row.attribution, "individual");
    }
  }
  for (const domain of profile.technologyDomains) {
    for (const id of domain.evidence) assert.ok(projectIds.has(id), id);
  }
});

test("aliases, forked demos and team delivery are counted once at the correct scope", () => {
  const names = repositories.map((row) => row.repository.toLowerCase());
  assert.equal(new Set(names).size, names.length);
  const aliases = Object.fromEntries(
    repositories.flatMap((row) => row.aliases.map((alias) => [alias, row.repository])),
  );
  assert.deepEqual(aliases, {
    "Kumwe/cms": "kumwe/app",
    "getbible/flutter": "getbible/app",
    "Llewellynvdm/Joomla-Daily-Scripture": "trueChristian/Joomla-Daily-Scripture",
  });
  for (const alias of Object.keys(aliases)) assert.ok(!names.includes(alias.toLowerCase()));
  assert.ok(names.every((name) => !name.startsWith("leading-playground/")));
  assert.deepEqual(
    repositories
      .filter((r) => r.attribution === "team")
      .map((r) => r.repository)
      .sort(),
    [
      "getbible/sword-modules",
      "octoleo/octoapate",
      "octoleo/octork",
      "vast-development-method/dolibarr-doc",
    ],
  );
  for (const r of repositories) {
    if (r.attribution === "team") assert.equal(r.metrics.commits, null);
    if (r.metricBasis === "github") {
      assert.ok(r.metrics.commits > 0);
      assert.equal(r.metrics.changedLines, null);
    }
  }
  for (const name of [
    "vdm-io/Joomla-Docker-Fun",
    "sermonindex/audio_api",
    "Llewellynvdm/Joomla-Cost-Benefit-Projection",
  ]) {
    assert.equal(repositories.find((r) => r.repository === name)?.tier, "historical / foundation");
  }
});

test("both published CVs match their Markdown sources and the full catalogue", () => {
  execFileSync(process.execPath, ["scripts/sync-cvs.mjs", "--check"]);
  const cv = readFileSync(new URL("../sources/Exhaustive_CV.md", import.meta.url), "utf8");
  const catalogue = cv.split("<!-- catalogue:start -->")[1].split("<!-- catalogue:end -->")[0];
  for (const row of repositories)
    assert.equal(catalogue.split("](" + row.url + ")").length, 2, row.repository);
});
