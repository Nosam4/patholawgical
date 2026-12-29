import { test, expect } from "@playwright/test";
import { studySchedule } from "../src/studySchedule.js";

const plan = (page) => page.getByRole("region", { name: /today['’]s drills/i });
const button = (page, name) => page.getByRole("button", { name });
const startToday = (page) => button(page, /start today['’]s drills/i);
const question = (page) => page.getByLabel("Select question", { exact: true });
const storage = (page) => page.evaluate(() => [{ ...localStorage }, { ...sessionStorage }]);

test.use({ timezoneId: "America/New_York" });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-04T12:00:00-05:00"));
  await page.goto("./");
});

test("January 4 opens the four assigned drills in order without recording navigation", async ({ page }) => {
  await expect(plan(page)).toContainText("Monday, January 4");
  await startToday(page).click();
  await expect(question(page)).toHaveValue("fl-civpro-jurisdiction");
  for (const id of ["fl-civpro-service-and-waiver", "fl-civpro-formal-service", "fl-civpro-venue"]) {
    await button(page, /next drill/i).click();
    await expect(question(page)).toHaveValue(id);
  }
  await button(page, /finish session/i).click();
  await expect(startToday(page)).toBeVisible();
  expect(await storage(page)).toEqual([{}, {}]);
});

test("starting a scheduled drill restores the existing run after leaving and reloading", async ({ page }) => {
  await startToday(page).click();
  const input = page.getByRole("textbox", { name: "Answer 1 for Court System", exact: true });
  await input.fill("supreme court");
  await input.press("Enter");
  await expect(page.locator(".save-state")).toContainText("Progress saved");
  const saved = await storage(page);
  await button(page, /next drill/i).click();
  await button(page, /back to schedule/i).click();
  await expect(startToday(page)).toBeVisible();
  await page.reload();
  await startToday(page).click();
  await expect(page.locator(".answer-value")).toHaveText("Florida Supreme Court");
  expect(await storage(page)).toEqual(saved);
});

test("mobile date controls preview a rest day and jump to Friday's Lists and drills", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await button(page, /next day/i).click();
  await expect(plan(page)).toContainText("Tuesday, January 5");
  await expect(plan(page)).toContainText(/rest/i);
  await expect(startToday(page)).toHaveCount(0);
  await button(page, /previous day/i).click();
  await expect(startToday(page)).toBeVisible();
  await button(page, /view schedule/i).click();
  const friday = button(page, /Friday, January 8/);
  await expect(friday).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await friday.click();
  await expect(plan(page)).toContainText("Friday, January 8");
  await button(page, /start drills/i).click();
  await expect(question(page)).toHaveValue("fl-lists-claim-for-relief");
  await expect(page.getByRole("textbox", { name: "List answer" })).toBeVisible();
  await button(page, /next drill/i).click();
  await expect(question(page)).toHaveValue("fl-lists-waivable-defenses");
  await button(page, /next drill/i).click();
  await expect(page.locator(".answer-slot input").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await storage(page)).toEqual([{}, {}]);
});

test("a full Friday review opens every scheduled item on mobile without saving a session", async ({ page }) => {
  const friday = studySchedule.find(({ date }) => date === "2027-07-23");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.clock.setFixedTime(new Date(friday.date + "T12:00:00-04:00"));
  await page.reload();
  await expect(plan(page).getByRole("listitem")).toHaveCount(friday.tasks.length);
  await expect(plan(page)).toContainText("Summary Judgment and Settlement");
  await expect(plan(page)).toContainText("Nonadversary Probable Cause");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await startToday(page).click();
  for (const [index, task] of friday.tasks.entries()) {
    if (index) await button(page, /next drill/i).click();
    await expect(question(page)).toHaveValue(task.id);
  }
  await button(page, /finish session/i).click();
  await expect(startToday(page)).toBeVisible();
  expect(await storage(page)).toEqual([{}, {}]);
});

test("local day boundaries select the first and last dates without wrapping", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-04T04:30:00Z")); // Sunday in New York
  await page.reload();
  await expect(plan(page)).toContainText("Starts January 4");
  await expect(button(page, /previous day/i)).toBeDisabled();
  await expect(button(page, /start drills/i)).toBeVisible();

  await page.clock.setFixedTime(new Date("2027-07-27T03:30:00Z")); // Monday in New York
  await page.reload();
  await expect(plan(page)).toContainText("Monday, July 26");
  await expect(plan(page)).toContainText("1 day until the Florida Bar");
  await expect(button(page, /next day/i)).toBeDisabled();
  await expect(startToday(page)).toBeVisible();

  await page.clock.setFixedTime(new Date("2027-07-27T04:30:00Z"));
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(plan(page)).toContainText("Plan ended July 26");
  await expect(button(page, /next day/i)).toBeDisabled();
  await expect(startToday(page)).toHaveCount(0);
});

test("selecting a later assignment opens the correct depth and manual practice exits the sequence", async ({ page }) => {
  await button(page, /view schedule/i).click();
  await page.getByText(/Week 23 · Jun 7/).click();
  await button(page, /Monday, June 7/).click();
  await plan(page).getByRole("button", { name: /Class Actions/ }).click();
  await expect(question(page)).toHaveValue("fl-civpro-class-actions");
  await expect(page.getByLabel("Select review depth")).toHaveValue("comprehensive");
  await button(page, /next drill/i).click();
  await expect(question(page)).toHaveValue("fl-civpro-intervention-and-impleader");
  await question(page).selectOption("fl-civpro-venue");
  await expect(button(page, /next drill/i)).toHaveCount(0);
  await expect(plan(page)).toContainText("Monday, June 7");
  await plan(page).getByRole("button", { name: "Today", exact: true }).click();
  await expect(startToday(page)).toBeVisible();
  await expect(question(page)).toHaveValue("fl-civpro-venue");
});
