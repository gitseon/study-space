// Runs the Vue code of the questions and compares the observed result with the independently written expectation.
// Every question carries verification "run" (a check in source/vue/vue-checks.json) or "review" (a re-solve record in
// source/vue/vue-reviews.json). A missing check, a stale revision or a differing result fails the run.
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const base = join(root, "source", "vue");

export function readQuestions(dir = base) {
  const questions = [];
  if (!existsSync(dir)) return questions;
  for (const folder of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, folder.name, "questions.md");
    if (!folder.isDirectory() || !existsSync(file)) continue;
    const text = readFileSync(file, "utf8").replace(/^﻿/, "");
    for (const m of text.matchAll(/^## question: (\S+)\r?\n```json\r?\n([\s\S]*?)\r?\n```/gm)) {
      questions.push({ ...JSON.parse(m[2]), id: m[1], exam: folder.name });
    }
  }
  return questions;
}

const readJson = (name, fallback, dir = base) => {
  const file = join(dir, name);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8").replace(/^﻿/, "")) : fallback;
};

/** Structural comparison of the manuscripts with the check and review records. Returns a list of problems. */
export function planProblems(questions, checks, reviews) {
  const problems = [];
  const byId = new Map(questions.map((q) => [q.id, q]));
  const seen = new Set();
  for (const q of questions) {
    if (!["run", "review"].includes(q.verification)) problems.push(`${q.id}: verification must be run or review`);
  }
  for (const check of checks) {
    const q = byId.get(check.questionId);
    if (seen.has(check.questionId)) problems.push(`${check.questionId}: duplicate check`);
    seen.add(check.questionId);
    if (!q) { problems.push(`${check.questionId}: check for an unknown question`); continue; }
    if (q.verification !== "run") problems.push(`${q.id}: has a check but verification is ${q.verification}`);
    if (check.revision !== q.revision) problems.push(`${q.id}: check is for revision ${check.revision} but the question is at ${q.revision}`);
    if (q.type === "mc" && check.expectedChoiceId !== q.correctChoiceId) problems.push(`${q.id}: expected choice ${check.expectedChoiceId} differs from the answer ${q.correctChoiceId}`);
    if (q.type === "short") {
      const accepted = q.acceptedAnswers || [];
      if (!accepted.includes(check.expectedAnswer)) problems.push(`${q.id}: expected answer is not among acceptedAnswers`);
    }
  }
  for (const q of questions) if (q.verification === "run" && !seen.has(q.id)) problems.push(`${q.id}: no check for a run question`);
  const reviewed = new Set();
  for (const record of reviews) {
    const q = byId.get(record.questionId);
    if (reviewed.has(record.questionId)) problems.push(`${record.questionId}: duplicate review`);
    reviewed.add(record.questionId);
    if (!q) { problems.push(`${record.questionId}: review of an unknown question`); continue; }
    if (q.verification !== "review") problems.push(`${q.id}: has a review but verification is ${q.verification}`);
    if (record.revision !== q.revision) problems.push(`${q.id}: review is for revision ${record.revision} but the question is at ${q.revision}`);
    if (!record.reviewer || !record.note) problems.push(`${q.id}: review needs reviewer and note`);
  }
  for (const q of questions) if (q.verification === "review" && !reviewed.has(q.id)) problems.push(`${q.id}: no review record for a review question`);
  return problems;
}

async function main() {
  const questions = readQuestions();
  const rawChecks = readJson("vue-checks.json", []);
  const checks = Array.isArray(rawChecks) ? rawChecks : rawChecks.checks;
  const rawReviews = readJson("vue-reviews.json", []);
  const reviews = Array.isArray(rawReviews) ? rawReviews : rawReviews.reviews;
  const problems = planProblems(questions, checks, reviews);
  const results = [];
  if (checks.length) {
    const { installDom, cleanCache } = await import(pathToFileURL(join(root, "tests", "vue-runtime", "lib", "harness.mjs")).href);
    installDom();
    const harness = await import(pathToFileURL(join(root, "tests", "vue-runtime", "lib", "harness.mjs")).href);
    for (const check of checks) {
      try {
        const module = await import(pathToFileURL(join(base, check.module)).href);
        const observed = JSON.parse(JSON.stringify(await module.default(harness)));
        const ok = isDeepStrictEqual(observed, check.expect);
        if (!ok) problems.push(`${check.questionId}: observed ${JSON.stringify(observed)} but expected ${JSON.stringify(check.expect)}`);
        results.push({ questionId: check.questionId, revision: check.revision, ok });
      } catch (error) {
        problems.push(`${check.questionId}: ${error.message}`);
        results.push({ questionId: check.questionId, revision: check.revision, ok: false });
      }
    }
    cleanCache();
  }
  mkdirSync(join(root, "reports"), { recursive: true });
  writeFileSync(join(root, "reports", "vue-verification.json"), JSON.stringify({ questions: questions.length, runChecks: results, reviews: reviews.length, problems }, null, 2) + "\n");
  for (const p of problems) console.error(p);
  console.log(`Vue verification: ${questions.length} questions, ${checks.length} run checks, ${reviews.length} reviews, ${problems.length} problems`);
  process.exit(problems.length ? 1 : 0);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
