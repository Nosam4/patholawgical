import assert from "node:assert/strict";
import { test } from "node:test";
import { courseCatalog } from "./courseData.js";
import {
  floridaPartnershipsQuestions,
  floridaCorporationsQuestions,
  floridaBusinessEntitiesLevels,
} from "./floridaBusinessEntitiesQuestions.js";
import { getQuestionAnswers, isAnswerMatch, normalizeAnswer } from "./quizLogic.js";
import {
  OVERVIEW_COURSE_ID,
  OVERVIEW_REVIEW_LEVELS,
  getOverviewQuestionLevel,
  getOverviewSubjects,
} from "./overviewReview.js";

const overview = courseCatalog.find((course) => course.id === OVERVIEW_COURSE_ID);
const questions = [...floridaPartnershipsQuestions, ...floridaCorporationsQuestions];
const answersById = new Map(questions.flatMap(getQuestionAnswers).map((answer) => [answer.id, answer]));
const answer = (id) => {
  const entry = answersById.get(`fl-be-${id}`);
  assert.ok(entry, `Missing recall target: ${id}`);
  return entry;
};
const accepts = (id, guess) => isAnswerMatch(answer(id), normalizeAnswer(guess));

test("Partnerships and Corporations are separate subjects in handout order at every depth", () => {
  assert.ok(!overview.subjects.some((subject) => subject.title === "Business Entities"));
  assert.deepEqual(Object.keys(floridaBusinessEntitiesLevels).sort(), questions.map(({ id }) => id).sort());
  const counts = [[5, 14], [10, 31], [14, 36]];
  for (const [index, level] of OVERVIEW_REVIEW_LEVELS.entries()) {
    const subjects = getOverviewSubjects(overview, level.id);
    const start = subjects.findIndex(({ title }) => title === "Partnerships");
    const [partnerships, corporations] = subjects.slice(start, start + 2);
    assert.equal(partnerships.id, "florida-partnerships");
    assert.equal(corporations.id, "florida-corporations");
    assert.equal(corporations.title, "Corporations");
    assert.deepEqual([partnerships.questions.length, corporations.questions.length], counts[index]);
    for (const question of partnerships.questions) {
      assert.match(question.courseSources[0], /^FL\.Geis\.Partnerships\.pdf/);
    }
    assert.ok(corporations.questions.some(({ id }) => id === "fl-be-corporate-identity"));
    assert.ok(corporations.questions.some(({ title }) => title.startsWith("LLC ")));
    assert.ok(corporations.questions.every(({ id }) => !/^fl-be-(gp-|lp-|special-partnerships)/.test(id)));
    if (level.id === "comprehensive") {
      assert.deepEqual(partnerships.questions, floridaPartnershipsQuestions);
      assert.deepEqual(corporations.questions, floridaCorporationsQuestions);
      assert.equal(corporations.questions.filter(({ id }) => id.startsWith("fl-be-llc-")).length, 8);
    }
  }
  for (const question of questions) {
    assert.doesNotMatch(question.title, /Business Entities/);
    assert.equal(getOverviewQuestionLevel(question.id), floridaBusinessEntitiesLevels[question.id]);
  }
});

test("Business Entities drills identify course PDF pages and Florida or federal legal references", () => {
  for (const question of questions) {
    assert.match(question.id, /^fl-be-/);
    assert.equal(question.type, "sporcle-grid", question.id);
    assert.equal(question.answerMatching, "active", question.id);
    assert.equal(question.clueLayout, "above", question.id);
    assert.equal(question.answerLayout, "stacked", question.id);
    assert.ok(question.title.trim() && question.prompt.trim(), question.id);
    if (question.id === "fl-be-federal-securities") {
      assert.match(question.sourceUrl, /^https:\/\/www\.law\.cornell\.edu\/cfr\/text\//);
      assert.match(question.sourceLabel, /Federal securities law/, question.id);
    } else if (question.id === "fl-be-distributions") {
      const source = new URL(question.sourceUrl);
      assert.equal(source.origin, "https://www.leg.state.fl.us");
      assert.equal(source.searchParams.get("URL"), "0600-0699/0607/Sections/0607.06401.html");
      assert.match(question.sourceLabel, /Florida Statutes § 607\.06401/);
    } else {
      assert.match(question.sourceUrl, /^https:\/\/www\.flsenate\.gov\/Laws\/Statutes\/2026\/\d+\.\d+$/);
      assert.match(question.sourceLabel, /Florida Statutes/, question.id);
    }
    assert.ok(question.courseSources.every((reference) => typeof reference === "string" && reference.trim()), question.id);
    assert.ok(question.courseSources.some((reference) => /\.pdf.*PDF pp?\. \d/.test(reference)), question.id);
    assert.ok(question.courseSources.some((reference) => /reference:/.test(reference)), question.id);
    assert.ok(question.columns.length > 0 && question.columns.every((column) => column.id && column.title && column.answers.length), question.id);
  }
});

test("every canonical answer and alias scores in its selected blank without colliding with existing curriculum IDs", () => {
  const catalogQuestions = courseCatalog.flatMap((course) => course.subjects.flatMap((subject) => subject.questions));
  const questionIds = catalogQuestions.map((question) => question.id);
  const answerIds = catalogQuestions.flatMap(getQuestionAnswers).map((answer) => answer.id);
  for (const question of questions) {
    assert.equal(questionIds.filter((id) => id === question.id).length, 1, question.id);
    for (const entry of getQuestionAnswers(question)) {
      assert.equal(answerIds.filter((id) => id === entry.id).length, 1, entry.id);
      assert.match(entry.id, /^fl-be-/);
      assert.ok(entry.indicator?.trim(), entry.id);
      assert.ok(Array.isArray(entry.acceptedAnswers), entry.id);
      for (const text of [entry.answer, ...entry.acceptedAnswers]) {
        assert.ok(typeof text === "string" && text.trim(), entry.id);
        assert.ok(isAnswerMatch(entry, normalizeAnswer(text)), `${entry.id}: ${text}`);
      }
    }
  }
});

test("articles score the five complete groups and keep each office's requirements together", () => {
  const formation = questions.find((question) => question.id === "fl-be-formation");
  const articles = formation.columns.find((column) => column.id === "articles");
  assert.equal(articles.answers.length, 5);
  assert.ok(accepts("articles-office", "principal office and mailing addresses"));
  assert.ok(!accepts("articles-office", "principal office"));
  assert.ok(accepts("articles-registered-office", "registered office agent and written acceptance"));
  assert.ok(!accepts("articles-registered-office", "registered agent"));
  assert.ok(!accepts("articles-registered-office", "registered office address"));
  assert.ok(!answersById.has("fl-be-articles-agent"));
});

test("distribution blanks require the two solvency tests while preserving the board and liability questions", () => {
  assert.ok(accepts("distributions-equity", "cash flow test"));
  assert.ok(accepts("distributions-assets", "balance sheet test"));
  assert.ok(!accepts("distributions-equity", "due"));
  assert.ok(!accepts("distributions-assets", "preferences"));
  assert.ok(accepts("distributions-declare", "board"));
  assert.ok(accepts("distributions-both", "yes"));
  assert.ok(accepts("distributions-liability", "conduct"));
});

test("corporate documents, promoter release, and direct claims retain their distinct legal answers", () => {
  assert.ok(accepts("formation-document", "articles of incorporation"));
  assert.ok(!accepts("formation-document", "articles of organization"));
  assert.ok(!accepts("llc-formation-documents-filing", "articles of incorporation"));
  assert.ok(!accepts("llc-formation-documents-agreement", "bylaws"));
  assert.ok(accepts("promoters-adoption", "adoption"));
  assert.ok(!accepts("promoters-adoption", "ratification"));
  assert.ok(!accepts("promoters-release", "adoption"));
  assert.ok(accepts("promoters-release", "novation"));
  assert.ok(!accepts("claims-direct", "derivative action"));
  assert.ok(!accepts("claims-derivative", "direct action"));
  assert.ok(!accepts("llc-transfer-actions-direct", "derivative action"));
  assert.ok(!accepts("llc-transfer-actions-derivative", "direct action"));
});

test("Florida partnership and LLC votes distinguish headcount, economic interest, and unanimous consent", () => {
  assert.ok(accepts("gp-management-votes-ordinary", "majority of partners"));
  assert.ok(!accepts("gp-management-votes-ordinary", "majority in interest"));
  assert.ok(accepts("gp-management-votes-extraordinary", "all partners"));
  assert.ok(!accepts("gp-management-votes-extraordinary", "majority"));
  assert.ok(accepts("llc-voting-members-outside", "majority in interest"));
  assert.ok(!accepts("llc-voting-members-outside", "all members"));
  assert.ok(!accepts("llc-voting-members-weight", "equal"));
  assert.ok(!accepts("llc-voting-managers-nomeeting", "majority"));
  assert.ok(!accepts("llc-voting-members-amend", "majority in interest"));
});

test("status shields, economic transfers, and departure do not imply broader immunity or membership", () => {
  for (const id of [
    "special-partnerships-shields-own",
    "special-partnerships-shields-control",
    "lp-operation-members-agency",
    "lp-operation-members-fiduciary",
    "gp-property-economic-management",
    "llc-transfer-economic-management",
    "llc-agency-agents-passive",
    "llc-departure-effects-buyout",
    "gp-dissociation-timing-old",
  ]) {
    assert.ok(accepts(id, "no"), id);
    assert.ok(!accepts(id, "yes"), id);
  }
  assert.ok(accepts("llc-departure-power-wrongful", "wrongful"));
  assert.ok(!accepts("llc-departure-power-wrongful", "rightful"));
  assert.ok(!accepts("special-partnerships-filings-llp", "certificate of limited partnership"));
  assert.ok(!accepts("special-partnerships-filings-lp", "statement of qualification"));
});

test("timing aliases preserve business days, calendar months, and Florida's one-year dissociation tail", () => {
  assert.ok(accepts("inspection-notice", "five business days"));
  assert.ok(!accepts("inspection-notice", "5 days"));
  assert.ok(accepts("subscriptions-period", "six months"));
  assert.ok(!accepts("subscriptions-period", "180 days"));
  assert.ok(accepts("gp-dissociation-timing-tail", "one year"));
  assert.ok(!accepts("gp-dissociation-timing-tail", "two years"));
  assert.ok(!accepts("gp-dissociation-timing-demand", "90 days"));
  assert.ok(!accepts("sh-meetings-minimum", "60 days"));
});

test("Geis voting and management arrangements preserve their different consent and ownership rules", () => {
  assert.ok(accepts("voting-trust-benefit", "equitable ownership"));
  assert.ok(!accepts("voting-trust-benefit", "legal ownership"));
  assert.ok(accepts("voting-agreement-transfer", "no"));
  assert.ok(!accepts("voting-agreement-transfer", "yes"));
  assert.ok(accepts("management-agreement-creation-approval", "all shareholders"));
  assert.ok(!accepts("management-agreement-creation-approval", "majority of shareholders"));
  assert.ok(accepts("management-agreement-effects-buyer", "rescission"));
  assert.ok(!accepts("management-agreement-effects-buyer", "appraisal"));
  assert.ok(accepts("share-transfer-notice-knowledge", "actual knowledge"));
  assert.ok(!accepts("share-transfer-notice-knowledge", "no knowledge"));
});

test("an officer's removal and a transferee's title do not erase independent legal protections", () => {
  for (const id of [
    "officer-departure-cause",
    "officer-departure-contract",
    "officer-departure-survive",
    "share-transfer-limits-earlier",
    "gp-filings-authority-ordinary",
    "gp-filings-transfers-shelter",
  ]) {
    assert.ok(accepts(id, "no"), id);
    assert.ok(!accepts(id, "yes"), id);
  }
  assert.ok(accepts("gp-filings-transfers-expires", "five years"));
  assert.ok(!accepts("gp-filings-transfers-expires", "90 days"));
  assert.ok(accepts("gp-filings-authority-deny", "statement of denial"));
  assert.ok(!accepts("gp-filings-authority-deny", "statement of dissociation"));
});

test("LP enforcement and conversion keep the LP rules separate from corporate and GP defaults", () => {
  assert.ok(accepts("lp-derivative-demand-wait", "reasonable time"));
  assert.ok(!accepts("lp-derivative-demand-wait", "90 days"));
  assert.ok(accepts("lp-derivative-pleading-recipient", "limited partnership"));
  assert.ok(!accepts("lp-derivative-pleading-recipient", "plaintiff"));
  assert.ok(accepts("lp-restructure-approval-lp", "distribution rights"));
  assert.ok(!accepts("lp-restructure-approval-lp", "headcount"));
  assert.ok(accepts("lp-restructure-approval-gp", "all general partners"));
  assert.ok(!accepts("lp-restructure-approval-gp", "majority of general partners"));
  assert.ok(accepts("lp-contribution-protection-preferences", "preferential rights"));
  assert.ok(!accepts("lp-contribution-protection-preferences", "profits"));
  assert.ok(accepts("lp-contribution-promises-death", "no"));
  assert.ok(!accepts("lp-contribution-promises-death", "yes"));
});
