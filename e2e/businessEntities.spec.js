import { test, expect } from "@playwright/test";
import { courseCatalog } from "../src/courseData.js";
import { getQuestionAnswers, isAnswerMatch, normalizeAnswer } from "../src/quizLogic.js";
import { OVERVIEW_COURSE_ID } from "../src/overviewReview.js";

const overview = courseCatalog.find((course) => course.id === OVERVIEW_COURSE_ID);
const identityQuestion = overview.subjects.find((subject) => subject.id === "florida-corporations")
  .questions.find((question) => question.id === "fl-be-corporate-identity");

async function openSubject(page, title) {
  await page.goto("./");
  await page.getByLabel("Select class", { exact: true }).selectOption(OVERVIEW_COURSE_ID);
  await page.getByLabel("Select subject", { exact: true }).selectOption({ label: title });
}

test("switching subjects keeps independent answers and random practice within each topic", async ({ page }) => {
  await openSubject(page, "Partnerships");
  const subject = page.getByLabel("Select subject", { exact: true });
  const question = page.getByLabel("Select question", { exact: true });
  const randomize = page.getByRole("button", { name: "Randomize", exact: true });
  const people = page.locator('[data-answer-id="fl-be-gp-formation-elements-people"]');
  await people.getByRole("textbox").fill("2");
  await people.getByRole("textbox").press("Enter");
  await expect(people.locator(".answer-value")).toHaveText("Two");
  await randomize.click();
  await expect(question).toHaveValue(/^fl-be-(gp-|special-partnerships)/);

  await subject.selectOption({ label: "Corporations" });
  await expect(question).toHaveValue(identityQuestion.id);
  const identity = page.locator('[data-answer-id="fl-be-identity-separate"]');
  await identity.getByRole("textbox").fill("separate entity");
  await identity.getByRole("textbox").press("Enter");
  await expect(identity.locator(".answer-value")).toHaveText("Separate legal entity");
  await randomize.click();
  await expect(question).not.toHaveValue(/^fl-be-(gp-|lp-|special-partnerships)/);
  await subject.selectOption({ label: "Partnerships" });
  await expect(people.locator(".answer-value")).toHaveText("Two");
  await subject.selectOption({ label: "Corporations" });
  await expect(identity.locator(".answer-value")).toHaveText("Separate legal entity");
});

test("another corporate answer cannot fill the selected entity-identity blank", async ({ page }) => {
  await openSubject(page, "Corporations");
  await page.getByLabel("Select question", { exact: true }).selectOption(identityQuestion.id);
  const answers = getQuestionAnswers(identityQuestion);
  const target = answers.find((answer) => answer.id === "fl-be-identity-separate");
  const other = answers.find((answer) => !isAnswerMatch(target, normalizeAnswer(answer.answer)));
  expect(other).toBeTruthy();
  await page.locator(`[data-answer-id="${target.id}"] input`).click();
  await page.locator("input:focus").fill(other.answer);
  await page.locator("input:focus").press("Enter");
  await expect(page.locator(".completion-indicator")).toHaveText(`Filled 0 of ${answers.length}`);
  await expect(page.locator("input:focus")).toHaveValue(other.answer);
  await page.locator("input:focus").fill(target.answer);
  await page.locator("input:focus").press("Enter");
  await expect(page.locator(".completion-indicator")).toHaveText(`Filled 1 of ${answers.length}`);
});
