import assert from "node:assert/strict";
import { test } from "node:test";
import overview from "./courses/overview.js";
import { getOverviewSubjects } from "./overviewReview.js";
import { getQuestionAnswers, isAnswerMatch, normalizeAnswer } from "./quizLogic.js";

const reviewId = "fl-ucc-3-9-review";
const drills = (level) => getOverviewSubjects(overview, level)
  .find((subject) => subject.id === reviewId).questions;
const questions = drills("comprehensive");
const answers = questions.flatMap(getQuestionAnswers);
const byId = new Map(answers.map((entry) => [entry.id, entry]));

function check(id, correct, incorrect) {
  const entry = byId.get(`fl-ucc-review-${id}`);
  assert.ok(entry, id);
  assert.ok(isAnswerMatch(entry, normalizeAnswer(correct)), `${id} should accept ${correct}`);
  assert.ok(!isAnswerMatch(entry, normalizeAnswer(incorrect)), `${id} should reject ${incorrect}`);
}

test("Sandon review covers both articles at every depth with independent question and answer IDs", () => {
  for (const [level, count, blanks] of [
    ["core", 6, 40], ["standard", 10, 68], ["comprehensive", 12, 79],
  ]) {
    const selected = drills(level);
    assert.equal(selected.length, count, level);
    assert.equal(selected.flatMap(getQuestionAnswers).length, blanks, level);
    assert.ok(selected.some(({ title }) => title.startsWith("Article 3")), level);
    assert.ok(selected.some(({ title }) => title.startsWith("Article 9")), level);
  }
  assert.equal(byId.size, answers.length);
  const otherQuestions = overview.subjects.filter(({ id }) => id !== reviewId)
    .flatMap(({ questions }) => questions);
  const otherIds = new Set([...otherQuestions, ...otherQuestions.flatMap(getQuestionAnswers)]
    .map(({ id }) => id));
  for (const { id } of [...questions, ...answers]) {
    assert.ok(!otherIds.has(id), id);
  }
});

test("every review drill keeps its page reference, statute, clues and scoreable aliases", () => {
  for (const question of questions) {
    assert.equal(question.answerMatching, "active");
    assert.match(question.courseSources[0], /^FL\.Sandon\.FLReview_UCC3and9\.pdf — PDF pp?\. [1-4](–[1-4])?\.$/);
    assert.match(question.sourceUrl, /^https:\/\/www\.flsenate\.gov\/Laws\/Statutes\/2026\/67[39]\.\d+$/);
  }
  for (const entry of answers) {
    assert.ok(entry.indicator.trim(), entry.id);
    for (const text of [entry.answer, ...entry.acceptedAnswers]) {
      assert.ok(isAnswerMatch(entry, normalizeAnswer(text)), `${entry.id} — ${text}`);
    }
  }
});

test("Article 3 distinguishes transfer from negotiation and qualifies the defenses", () => {
  check("note-amount", "certain", "variable");
  check("transfer-bearer", "delivery", "indorsement");
  check("transfer-order", "endorsement", "delivery");
  check("defenses-fraud", "fraud in factum", "fraud in the inducement");
  check("defenses-duress", "void", "voidable");
  check("settlement-message", "paid in full", "partial payment");
  check("settlement-payment", "payment", "receipt");
});

test("Article 9 distinguishes the grant, priority rules and post-default remedies", () => {
  check("scope-broad", "UCC-1", "security agreement");
  check("scope-specific", "security agreement", "financing statement");
  check("priority-perfected", "first to file or perfect", "first to file");
  check("priority-one", "unperfected", "priority");
  check("priority-neither", "first to attach", "first to file");
  check("pmsi-seller", "seller", "enabling lender");
  check("pmsi-lenders", "no", "yes");
  check("recovery-writ", "replevin", "redemption");
  check("balance-consumer", "full satisfaction", "partial satisfaction");
  check("balance-deficiency", "obligor", "debtor");
  check("redeem-amount", "all secured obligations", "missed installments");
  check("redeem-cutoff", "no", "yes");
});
