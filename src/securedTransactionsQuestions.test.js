import assert from "node:assert/strict";
import { test } from "node:test";
import overview from "./courses/overview.js";
import { getOverviewSubjects } from "./overviewReview.js";
import { getQuestionAnswers, isAnswerMatch, normalizeAnswer } from "./quizLogic.js";

const drills = (depth) => getOverviewSubjects(overview, depth)
  .find((subject) => subject.id === "ucc-9-secured-transactions").questions;
const questions = drills("comprehensive");
const answers = questions.flatMap(getQuestionAnswers);
const byId = new Map(answers.map((answer) => [answer.id, answer]));

function check(id, correct, incorrect) {
  const entry = byId.get(`ucc9-${id}`);
  assert.ok(entry, id);
  assert.ok(isAnswerMatch(entry, normalizeAnswer(correct)), `${id} should accept ${correct}`);
  assert.ok(!isAnswerMatch(entry, normalizeAnswer(incorrect)), `${id} should reject ${incorrect}`);
}

test("UCC 9 has cumulative, source-backed coverage across all three review depths", () => {
  for (const [level, count, blanks] of [
    ["core", 15, 87], ["standard", 36, 231], ["comprehensive", 46, 299],
  ]) {
    const selected = drills(level);
    assert.equal(selected.length, count, level);
    assert.equal(selected.flatMap(getQuestionAnswers).length, blanks, level);
  }
  assert.equal(byId.size, answers.length);
  for (const question of questions) {
    assert.equal(question.type, "sporcle-grid");
    assert.match(question.sourceUrl, /^https:\/\/www\.flsenate\.gov\/Laws\/Statutes\/2026\/\d+\.\d+$/);
    assert.ok(question.courseSources.some((note) => /^MEE\.Bruce\.SecTrans\.\.pdf — PDF pp?\. \d/.test(note)), question.id);
    assert.equal(new Set(question.columns.map(({ id }) => id)).size, question.columns.length);
  }
  for (const entry of answers) {
    assert.ok(entry.indicator.trim() && entry.answer.trim(), entry.id);
    for (const text of [entry.answer, ...entry.acceptedAnswers]) {
      assert.ok(isAnswerMatch(entry, normalizeAnswer(text)), `${entry.id} — ${text}`);
    }
  }
});

test("classification and attachment distinguish parties, payment rights and coverage", () => {
  check("loan-roles-owner", "debtor", "obligor");
  check("loan-roles-borrower", "obligor", "debtor");
  check("collateral-farm-products", "farm products", "equipment");
  check("payment-rights-paper", "chattel paper", "account");
  check("payment-rights-intangible", "payment intangible", "instrument");
  check("other-collateral-deposit", "deposit account", "account");
  check("attachment-timing-attach", "May 8", "May 3");
  check("description-generic", "no", "yes");
  check("future-property-days", "10 days", "20 days");
  check("commingled-ratio", "30 percent", "70 percent");
  check("purchase-nexus-partial", "6000", "8000");
  check("lease-application-deal", "secured transaction", "true lease");
  check("consignment-test-threshold", "1000", "500");
});

test("perfection, priority and buyer protections depend on distinct events", () => {
  check("filing-location-company", "Delaware", "Florida");
  check("name-change-amend", "four months", "one year");
  check("interstate-filing-transfer", "12 months", "four months");
  check("perfection-method-electronic", "control", "possession");
  check("same-office-break", "cash", "accounts");
  check("pmsi-equipment", "20 days", "no grace period");
  check("pmsi-inventory", "no grace period", "20 days");
  check("priority-perfected", "first to file or perfect", "first to attach");
  check("advances-creditors-days", "45 days", "20 days");
  check("retail-knowledge-existence", "free", "subject to");
  check("retail-knowledge-violation", "subject to", "free");
  check("consumer-resale-filing", "UCC-1", "automatic perfection");
  check("inventory-dates-bank", "June 5", "June 1");
  check("inventory-dates-winner", "Bank", "Supply");
});

test("Florida and model UCC answers stay separate, including different objection periods", () => {
  check("purchase-software-florida", "no", "yes");
  check("florida-fixtures-earlier", "no", "yes");
  check("model-fixtures-days", "twenty days", "30 days");
  check("notice-recipients-model", "consumer transactions", "nonconsumer transactions");
  check("acceptance-objections-model", "20 days", "30 days");
  check("acceptance-objections-florida", "30 days", "20 days");
  check("acceptance-objections-junior", "20 days", "30 days");
});

test("disposition and deficiency answers track the foreclosing party and statutory limits", () => {
  check("sale-order-foreclosing", "Bank", "Apex");
  check("sale-order-amount", "1500", "2000");
  check("sale-balance-senior", "Apex", "Cedar");
  check("default-deficiency", "obligor", "debtor");
  check("mandatory-disposition-pmsi", "cash price", "principal");
  check("mandatory-disposition-deadline", "90 days", "60 days");
  check("redemption-contract", "no", "yes");
  check("deficiency-challenge-cap", "2000", "4000");
});
