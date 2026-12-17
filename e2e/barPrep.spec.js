import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { courseCatalog as active } from "../src/activeCourses.js";
import { courseCatalog as original } from "../src/courseData.js";
import { OVERVIEW_COURSE_ID } from "../src/overviewReview.js";
import { overviewListsCourse } from "../src/overviewLists.js";
import { getQuestionAnswers, STORAGE_KEY } from "../src/quizLogic.js";
import { saveRun } from "../src/studyProgress.js";

const overview = "Overview of Florida Law";
const navigation = active.filter((course) => course !== overviewListsCourse);
const emptyCourses = navigation.filter((course) => !course.subjects.length);
const courses = (page) => page.getByRole("navigation", { name: "Courses" });
const mode = (page, name) => page.getByRole("group", { name: "Study mode" })
  .getByRole("button", { name, exact: true });
const question = (page) => page.getByLabel("Select question", { exact: true });
const subject = (page) => page.getByLabel("Select subject", { exact: true });
const depth = (page) => page.getByLabel("Select review depth", { exact: true });
const resume = (page) => page.getByRole("button", { name: "Resume saved run" });

test("Overview opens in Core and keeps an unfinished drill when visiting empty courses", async ({ page }) => {
  await page.goto("./");
  const titles = navigation.map((course) => course.title);
  expect(titles.slice(0, 3)).toEqual([overview, "Survey", "Multistate"]);
  await expect(courses(page).getByRole("button")).toHaveText(titles);
  await expect(page.getByLabel("Select class", { exact: true })).toHaveCount(0);
  await expect(mode(page, "Drills")).toHaveAttribute("aria-pressed", "true");
  await expect(depth(page)).toHaveValue("core");
  await expect(subject(page).locator("option")).toHaveCount(9);
  await depth(page).selectOption("standard");
  await subject(page).selectOption("florida-civil-procedure-timelines");
  await question(page).selectOption("fl-civpro-timelines-service");
  const draft = page.locator(".answer-slot input").first();
  await draft.fill("unfinished answer");

  for (const { title } of emptyCourses) {
    const tab = courses(page).getByRole("button", { name: title });
    await tab.press("Enter");
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(subject(page)).toHaveCount(0);
    await expect(question(page)).toHaveCount(0);
    await expect(page.locator(".quiz-panel, .answer-slot")).toHaveCount(0);
  }
  await courses(page).getByRole("button", { name: overview }).press("Enter");
  await expect(depth(page)).toHaveValue("standard");
  await expect(question(page)).toHaveValue("fl-civpro-timelines-service");
  await expect(draft).toHaveValue("unfinished answer");
});

test("all Overview questions and lists are selectable in their original order", async ({ page }) => {
  await page.goto("./");
  await depth(page).selectOption("comprehensive");
  const drills = original.find((course) => course.id === OVERVIEW_COURSE_ID);
  for (const course of [drills, overviewListsCourse]) {
    if (course === overviewListsCourse) await mode(page, "Lists").click();
    await expect(subject(page).locator("option")).toHaveText(course.subjects.map((item) => item.title));
    for (const item of course.subjects) {
      await subject(page).selectOption(item.id);
      const ids = await question(page).locator("option").evaluateAll((options) => options.map((option) => option.value));
      expect(ids).toEqual(item.questions.map((drill) => drill.id));
    }
  }
});

test("mobile course navigation preserves Lists and its draft", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("./");
  await mode(page, "Lists").click();
  await expect(depth(page)).toHaveCount(0);
  await expect(subject(page).locator("option")).toHaveCount(5);
  const input = page.getByRole("textbox", { name: "List answer", exact: true });
  await input.fill("unfinished list item");
  for (const title of [...emptyCourses.map((course) => course.title), overview]) {
    await courses(page).getByRole("button", { name: title }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), title).toBe(true);
  }
  await expect(mode(page, "Lists")).toHaveAttribute("aria-pressed", "true");
  await expect(input).toHaveValue("unfinished list item");
  await mode(page, "Drills").click();
  await expect(depth(page)).toBeVisible();
});

const list = overviewListsCourse.subjects[0].questions[0];
const archived = original.find((course) => !active.includes(course)).subjects[0].questions[0];

function unfinished(drill, now) {
  const targetIds = getQuestionAnswers(drill).map((answer) => answer.id);
  return saveRun({ progressMap: {}, question: drill, targetIds, guessedIds: [targetIds[0]], now });
}

async function seedLegacyProgress(page, progress) {
  await page.evaluate(([key, map]) => localStorage.setItem(key, JSON.stringify(map)), [STORAGE_KEY, progress]);
  await page.reload();
  await expect(mode(page, "Drills")).toBeVisible();
}

test("Resume skips a newer archived run while retaining its saved answers", async ({ page }) => {
  await page.goto("./");
  const history = { ...unfinished(list, 1000), ...unfinished(archived, 2000) };
  await seedLegacyProgress(page, history);
  await resume(page).click();
  await expect(mode(page, "Lists")).toHaveAttribute("aria-pressed", "true");
  await expect(question(page)).toHaveValue(list.id);
  await expect(page.locator(".list-item-answer")).toHaveText(getQuestionAnswers(list)[0].answer);
  await page.getByRole("button", { name: "Reveal Missed Answers" }).click();
  await expect(page.locator(".save-state")).toContainText("Progress saved");
  await page.reload();
  await expect(mode(page, "Drills")).toBeVisible();
  await expect(resume(page)).toHaveCount(0);
  expect(await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), STORAGE_KEY)).toEqual(history);
});

test("a progress backup includes archived courses and restores only missing records", async ({ page }) => {
  await page.goto("./");
  await seedLegacyProgress(page, { ...unfinished(list, 1000), ...unfinished(archived, 2000) });
  const trigger = page.getByRole("button", { name: "Progress backup" });
  const dialog = page.getByRole("dialog", { name: "Progress backup" });
  await trigger.click();
  async function exportFile() {
    const downloadPromise = page.waitForEvent("download");
    await dialog.getByRole("button", { name: "Export progress" }).click();
    const download = await downloadPromise;
    return { name: download.suggestedFilename(), mimeType: "application/json", buffer: await readFile(await download.path()) };
  }
  const file = await exportFile();
  const backup = JSON.parse(file.buffer.toString());
  expect(backup.format).toBe(STORAGE_KEY);
  expect(backup.progress[archived.id]).toMatchObject(unfinished(archived, 2000)[archived.id]);
  expect(backup.progress[list.id]).toMatchObject(unfinished(list, 1000)[list.id]);

  // Simulate a destination with an existing record and no Overview history.
  await seedLegacyProgress(page, unfinished(archived, 3000));
  await expect(resume(page)).toHaveCount(0);
  await trigger.click();
  const chooserPromise = page.waitForEvent("filechooser");
  await dialog.getByRole("button", { name: "Import progress" }).click();
  await (await chooserPromise).setFiles(file);
  await expect(dialog.getByRole("status")).toContainText("Restored 1 drill. Kept 1 existing drill.");
  const merged = JSON.parse((await exportFile()).buffer.toString());
  expect(merged.progress[archived.id]).toMatchObject(unfinished(archived, 3000)[archived.id]);
  expect(merged.progress[list.id]).toEqual(backup.progress[list.id]);
  await dialog.getByRole("button", { name: "Close", exact: true }).click();
  await resume(page).click();
  await expect(question(page)).toHaveValue(list.id);
  await expect(page.locator(".list-item-answer")).toHaveText(getQuestionAnswers(list)[0].answer);
});
