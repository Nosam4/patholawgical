import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { courseCatalog as active } from "../src/activeCourses.js";
import { courseCatalog as original } from "../src/courseData.js";
import { OVERVIEW_COURSE_ID, getOverviewSubjects } from "../src/overviewReview.js";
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
  await expect(subject(page).locator("option")).toHaveCount(11);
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

test("FL UCC 3 & 9 Review saves progress separately from both original UCC subjects", async ({ page }) => {
  await page.goto("./");
  const core = getOverviewSubjects(active.find((course) => course.id === OVERVIEW_COURSE_ID));
  const runs = ["fl-ucc-3-9-review", "ucc-3", "ucc-9-secured-transactions"].map((id, index) => {
    const drill = core.find((item) => item.id === id).questions[0];
    return { id, drill, solved: getQuestionAnswers(drill).slice(0, index + 1) };
  });
  await expect(subject(page).locator('option[value="fl-ucc-3-9-review"]')).toHaveText("FL UCC 3 & 9 Review");
  for (const { id, solved } of runs) {
    await subject(page).selectOption(id);
    await expect(page.locator(".answer-value")).toHaveCount(0);
    for (const entry of solved) {
      const input = page.locator(`[data-answer-id="${entry.id}"] input`);
      await input.fill(entry.answer);
      await input.press("Enter");
    }
    await expect(page.locator(".save-state")).toContainText("Progress saved");
  }

  await page.reload();
  for (const { id, drill, solved } of runs) {
    await subject(page).selectOption(id);
    await expect(question(page)).toHaveValue(drill.id);
    await expect(page.locator(".answer-value")).toHaveText(solved.map((entry) => entry.answer));
  }
});

test("all Overview questions and lists are selectable in catalog order", async ({ page }) => {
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

for (const width of [1280, 375]) {
  test(`all 13 checklists link both ways and reveal their drill's qualifications at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("./");
    await mode(page, "Lists").click();
    await expect(page.locator(".list-bank-description")).toContainText("13 checklists from 5 subjects");
    for (const group of overviewListsCourse.subjects) {
      await subject(page).selectOption(group.id);
      for (const item of group.questions) {
        await question(page).selectOption(item.id);
        await expect(page.locator(".list-item-blank")).toHaveCount(getQuestionAnswers(item).length);
        await expect(page.locator(".answer-indicator, .list-explanation")).toHaveCount(0);
        await mode(page, "Drills").click();
        await expect(subject(page)).toHaveValue(group.id);
        await expect(question(page)).toHaveValue(item.drillId);
        await expect(page.locator(".quiz-heading .meta")).toContainText(item.title);
        if (item === list) await expect(depth(page)).toHaveValue("comprehensive");
        await expect(page.locator(".checklist-column input")).toHaveCount(getQuestionAnswers(item).length);
        await expect(page.locator(".column-explanation")).toHaveCount(0);
        await page.getByRole("button", { name: "Reveal Missed Answers" }).click();
        await expect(page.locator(".column-explanation")).toHaveText(item.listExplanation);
        const revealed = await page.locator(".checklist-column .answer-value").allTextContents();
        expect(revealed.sort()).toEqual(getQuestionAnswers(item).map((entry) => entry.answer).sort());
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), item.id).toBe(true);
        await mode(page, "Lists").click();
        await expect(question(page)).toHaveValue(item.id);
        await expect(page.locator(".study-summary")).toContainText("Full attempts: 0");
      }
    }
  });
}

test("switching formats restores each run and keeps non-checklist blanks in Drills", async ({ page }) => {
  await page.goto("./");
  await subject(page).selectOption("ucc-9-secured-transactions");
  await question(page).selectOption("ucc-9-attachment-requirements");
  const value = page.locator('[data-answer-id="ucc9-attachment-value"] input');
  await value.fill("value");
  await value.press("Enter");
  await expect(page.locator(".completion-indicator")).toHaveText("Filled 1 of 4");
  await mode(page, "Lists").click();
  await expect(question(page)).toHaveValue("fl-lists-attachment-requirements");
  await expect(page.locator(".completion-indicator")).toHaveText("Recalled 0 of 3");
  const input = page.getByRole("textbox", { name: "List answer", exact: true });
  await input.fill("after acquired property");
  await input.press("Enter");
  await expect(page.getByRole("status")).toContainText("No match");
  await input.fill("signed security agreement");
  await input.press("Enter");
  await expect(page.locator(".completion-indicator")).toHaveText("Recalled 1 of 3");
  await mode(page, "Drills").click();
  await expect(depth(page)).toHaveValue("core");
  await expect(page.locator(".answer-value")).toHaveText("Value has been given");
  await mode(page, "Lists").click();
  await expect(page.locator(".list-item-answer")).toContainText("security-agreement formality");
  await expect(page.locator(".list-item-explanation")).toHaveCount(0);
  await page.getByRole("button", { name: "Reveal Missed Answers" }).click();
  await expect(page.locator(".list-item-explanation")).toContainText("chattel paper");
});

test("Bruce drills distinguish Florida answers and resume at the required review depth", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("./");
  await subject(page).selectOption("ucc-9-secured-transactions");
  await expect(question(page).locator("option")).toHaveCount(15);
  await depth(page).selectOption("standard");
  await question(page).selectOption("ucc-9-strict-foreclosure");
  await page.locator(".course-sources summary").click();
  await expect(page.locator(".course-sources")).toContainText("MEE.Bruce.SecTrans..pdf — PDF pp. 41–42");
  await expect(page.locator(".source-line a")).toHaveAttribute("href", /2026\/679\.620$/);

  const florida = page.locator('[data-answer-id="ucc9-acceptance-objections-florida"]');
  const blank = florida.getByRole("textbox");
  await blank.fill("20 days");
  await blank.press("Enter");
  await expect(page.getByRole("status")).toContainText("No match for this blank");
  await expect(page.locator(".completion-indicator")).toHaveText("Filled 0 of 6");
  await blank.fill("thirty days");
  await blank.press("Enter");
  await expect(florida.locator(".answer-value")).toHaveText("30 days");
  await expect(page.locator(".save-state")).toContainText("Progress saved");

  await page.reload();
  await resume(page).click();
  await expect(depth(page)).toHaveValue("standard");
  await expect(question(page)).toHaveValue("ucc-9-strict-foreclosure");
  await expect(page.locator(".completion-indicator")).toHaveText("Filled 1 of 6");
  await page.getByRole("button", { name: "Reveal Missed Answers" }).click();
  await expect(page.locator('[data-answer-id="ucc9-acceptance-objections-model"] .answer-value')).toHaveText("20 days");
  await expect(florida.locator(".answer-value")).toHaveText("30 days");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("a Standard checklist opens its full drill at Standard and shows notes on completion", async ({ page }) => {
  await page.goto("./");
  await mode(page, "Lists").click();
  await question(page).selectOption("fl-lists-transfer-warranties");
  await mode(page, "Drills").click();
  await expect(depth(page)).toHaveValue("standard");
  await expect(question(page)).toHaveValue("ucc-3-transfer-warranties");
  const answers = ["entitled to enforce", "genuine and authorized signatures", "no alteration",
    "no defenses or recoupment claims", "no known insolvency proceedings"];
  for (const answer of answers) {
    await expect(page.locator(".column-explanation")).toHaveCount(0);
    const blank = page.locator(".checklist-column input").first();
    await blank.fill(answer);
    await blank.press("Enter");
  }
  await expect(page.locator(".completion-indicator")).toHaveText("Filled 5 of 5");
  await expect(page.locator(".column-explanation")).toContainText("authenticity and authorization");
  await mode(page, "Lists").click();
  await expect(page.locator(".completion-indicator")).toHaveText("Recalled 0 of 5");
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
