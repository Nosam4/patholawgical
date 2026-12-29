import assert from "node:assert/strict";
import { test } from "node:test";
import overview from "./courses/overview.js";
import { overviewListQuestions } from "./overviewLists.js";
import { getOverviewQuestionLevel } from "./overviewReview.js";
import { STUDY_START, STUDY_END, studySchedule } from "./studySchedule.js";

const drillIds = new Set(overview.subjects.flatMap(({ questions }) => questions.map(({ id }) => id)));
const listDrills = new Map(overviewListQuestions.map(({ id, drillId }) => [id, drillId]));
const tasksBetween = (start, end) => studySchedule
  .filter(({ date }) => date >= start && date <= end)
  .flatMap(({ tasks }) => tasks);

test("every local calendar day from January 4 through July 26 has a preset assignment or note", () => {
  assert.equal(STUDY_START, "2027-01-04");
  assert.equal(STUDY_END, "2027-07-26");
  assert.equal(studySchedule.length, 204);
  for (const [index, day] of studySchedule.entries()) {
    const date = new Date(Date.UTC(2027, 0, 4 + index));
    assert.equal(day.date, date.toISOString().slice(0, 10));
    assert.equal(day.week, Math.floor(index / 7) + 1, day.date);
    assert.ok(day.topic && day.phase, day.date);
    const weekday = date.getUTCDay();
    if ([1, 3, 5].includes(weekday)) {
      assert.ok(day.tasks.length > 0, day.date);
      if (weekday === 3) assert.ok(day.tasks.some(({ kind }) => kind === "review"), day.date);
    } else {
      assert.equal(day.tasks.length, 0, day.date);
      assert.ok(day.note.trim(), day.date);
      if (weekday === 6) assert.match(day.note, /question|MCQ|multiple.choice/i, day.date);
    }
  }
});

test("each day has distinct tasks, with reviews and all Lists following the original drills", () => {
  const introduced = new Set();
  const scheduledLists = new Set();
  for (const { date, tasks } of studySchedule) {
    assert.equal(new Set(tasks.map(({ id }) => id)).size, tasks.length, date);
    for (const { id, kind } of tasks) {
      assert.ok(["new", "review", "list"].includes(kind), date);
      if (kind === "new") {
        assert.ok(drillIds.has(id) && !introduced.has(id), `${date} – ${id}`);
        introduced.add(id);
      } else {
        assert.ok(introduced.has(kind === "list" ? listDrills.get(id) : id), `${date} – ${id}`);
      }
      if (kind === "list") scheduledLists.add(id);
    }
  }
  assert.deepEqual(scheduledLists, new Set(listDrills.keys()));
});

test("the first session opens with the four planned Civil Procedure drills in order", () => {
  assert.deepEqual(studySchedule[0].tasks.map(({ id }) => id), [
    "fl-civpro-jurisdiction", "fl-civpro-service-and-waiver", "fl-civpro-formal-service", "fl-civpro-venue",
  ]);
});

test("each of the 117 Core and 108 additional Standard drills is introduced exactly once", () => {
  for (const [level, start, end, count] of [
    ["core", STUDY_START, "2027-03-28", 117],
    ["standard", "2027-03-29", "2027-06-06", 108],
  ]) {
    const introduced = tasksBetween(start, end).filter(({ kind }) => kind === "new").map(({ id }) => id);
    assert.equal(introduced.length, count);
    const expected = [...drillIds].filter((id) => getOverviewQuestionLevel(id) === level);
    assert.deepEqual(introduced.sort(), expected.sort());
  }
});

test("full reviews cover every Core drill in at least two later weeks and Standard drill in at least one", () => {
  const drills = new Map();
  for (const { week, tasks } of studySchedule) {
    for (const { id, kind } of tasks) {
      if (kind === "new") drills.set(id, { firstWeek: week, reviewWeeks: new Set() });
      if (kind !== "review") continue;
      const { firstWeek, reviewWeeks } = drills.get(id);
      if (week > firstWeek) reviewWeeks.add(week);
    }
  }
  for (const id of drillIds) {
    const level = getOverviewQuestionLevel(id);
    if (level === "comprehensive") continue;
    const { reviewWeeks } = drills.get(id);
    assert.ok(reviewWeeks.size >= (level === "core" ? 2 : 1),
      `${id} (${level}) reviewed in ${reviewWeeks.size} later weeks`);
  }
});

test("every Friday after January revisits full Civil and Criminal Procedure drills from earlier weeks", () => {
  const subjects = new Map(overview.subjects.flatMap((subject) =>
    subject.questions.map(({ id }) => [id, subject.id])));
  const introduced = new Map();
  let fridays = 0;
  for (const { date, week, tasks } of studySchedule) {
    for (const task of tasks) if (task.kind === "new") introduced.set(task.id, week);
    if (date < "2027-02-01" || new Date(date).getUTCDay() !== 5) continue;
    fridays++;
    const reviews = tasks.filter(({ id, kind }) => kind === "review" && introduced.get(id) < week)
      .map(({ id }) => subjects.get(id));
    assert.ok(reviews.includes("florida-civil-procedure") || reviews.includes("florida-civil-procedure-timelines"),
      `Week ${week} is missing Civil Procedure`);
    assert.ok(reviews.includes("florida-criminal-procedure"), `Week ${week} is missing Criminal Procedure`);
  }
  assert.equal(fridays, 25);
});

test("targeted Comprehensive work gives way to mixed final review", () => {
  const targeted = tasksBetween("2027-06-07", "2027-07-04");
  assert.ok(targeted.some(({ id, kind }) => kind !== "list" && getOverviewQuestionLevel(id) === "comprehensive"));
  const final = tasksBetween("2027-07-05", STUDY_END);
  assert.ok(final.every(({ kind }) => kind !== "new"));
  const reviews = new Set(final.filter(({ kind }) => kind === "review").map(({ id }) => id));
  const subjects = overview.subjects.filter(({ questions }) => questions.some(({ id }) => reviews.has(id)));
  assert.ok(subjects.length > 1);
  const lastDay = studySchedule.at(-1);
  assert.match(lastDay.note, /optional/i);
  assert.deepEqual(lastDay.tasks.map(({ id }) => id), ["fl-lists-claim-for-relief", "fl-lists-waivable-defenses"]);
});
