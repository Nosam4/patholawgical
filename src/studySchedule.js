import overview from "./courses/overview.js";
import { overviewListQuestions } from "./overviewLists.js";
import { getOverviewQuestionLevel } from "./overviewReview.js";
import { getQuestionAnswerCount } from "./quizLogic.js";

export const STUDY_START = "2027-01-04";
export const STUDY_END = "2027-07-26";

const subjects = new Map(overview.subjects.map(({ id, questions }) => [id, questions]));
const lists = new Map(overviewListQuestions.map(({ id, drillId }) => [id, drillId]));
const blanks = new Map([...overview.subjects.flatMap(({ questions }) => questions), ...overviewListQuestions]
  .map((q) => [q.id, getQuestionAnswerCount(q)]));

// Use the first depth at which a drill appears. Standard includes Core in the
// browser, but the second pass through each subject adds only the new drills.
function drills(level, subjectIds) {
  return subjectIds.flatMap((id) => subjects.get(id))
    .filter((q) => getOverviewQuestionLevel(q.id) === level)
    .map((q) => q.id);
}

const core = (...ids) => drills("core", ids);
const standard = (...ids) => drills("standard", ids);
const civil = "florida-civil-procedure";
const timelines = "florida-civil-procedure-timelines";
const criminal = "florida-criminal-procedure";
const evidence = "florida-evidence-distinctions";
const partnerships = "florida-partnerships";
const corporations = "florida-corporations";
const article9 = "ucc-9-secured-transactions";
const uccReview = "fl-ucc-3-9-review";
const isLLC = (id) => id.startsWith("fl-be-llc-");

function tasks(ids, kind = "review") {
  return ids.map((id) => ({ id, kind: lists.has(id) ? "list" : kind }));
}

// Split whole drills in course order at the nearest equal share of blanks.
// Friday includes a full drill from each procedure subject every week
// after January. Keep these selections in place when adding spaced reviews.
function studyWeeks(phase, ids, ...weeks) {
  const total = ids.reduce((sum, id) => sum + blanks.get(id), 0);
  const sessions = Array.from({ length: weeks.length * 2 }, () => []);
  let offset = 0;
  for (const id of ids) {
    const size = blanks.get(id);
    const midpoint = offset + size / 2;
    // Break ties in favor of the earlier day, leaving room for the review.
    sessions[Math.ceil(midpoint * sessions.length / total) - 1].push(id);
    offset += size;
  }
  return weeks.map(([topic, friday, practiceSet], i) => {
    const monday = sessions[i * 2];
    return {
      phase, topic, practiceSet,
      monday: tasks(monday, "new"),
      wednesday: [...tasks([monday[0]]), ...tasks(sessions[i * 2 + 1], "new")],
      friday: tasks(friday),
    };
  });
}

function finalWeek(topic, monday, wednesday = [], friday = []) {
  return {
    phase: "Final Review", topic,
    monday: tasks(monday), wednesday: tasks(wednesday), friday: tasks(friday),
  };
}

const weeks = [
  // January 4 – March 28
  ...studyWeeks("Core", core(civil, timelines),
    ["Civil Procedure I", ["fl-lists-claim-for-relief", "fl-lists-waivable-defenses",
      "fl-civpro-formal-service", "fl-civpro-venue"], "Civil Procedure Set 1"],
    ["Civil Procedure II and Timelines", ["fl-civpro-pre-answer-motions", "fl-civpro-summary-judgment",
      "fl-civpro-timelines-clock-rules"], "Civil Procedure Set 2"]),
  ...studyWeeks("Core", core(criminal),
    ["Criminal Procedure I", ["fl-lists-first-appearance-advice", "fl-crimpro-probable-cause",
      "fl-civpro-service-and-waiver", "fl-crimpro-pleas"], "Criminal Procedure Set 1"],
    ["Criminal Procedure II", ["fl-crimpro-speedy-default", "fl-crimpro-speedy-demand",
      "fl-crimpro-speedy-expiration", "fl-civpro-trial"], "Criminal Procedure Set 2"]),
  ...studyWeeks("Core", core(evidence),
    ["Evidence Distinctions I", ["fl-evid-dist-character", "fl-evid-dist-convictions",
      "fl-civpro-discovery-scope", "fl-crimpro-jury-selection"]],
    ["Evidence Distinctions II", ["fl-evid-dist-admissions", "fl-evid-dist-recorded-recollection",
      "fl-crimpro-first-appearance", "fl-civpro-defaults-and-dismissals"]]),
  ...studyWeeks("Core", core("florida-wills"),
    ["Wills", ["fl-wills-execution", "fl-wills-homestead", "fl-evid-dist-prior-statements",
      "fl-crimpro-charging-documents", "fl-lists-waivable-defenses", "fl-civpro-jurisdiction"]]),
  ...studyWeeks("Core", core("florida-trusts"),
    ["Trusts", ["fl-trusts-spendthrift", "fl-wills-elective-share",
      "fl-crimpro-speedy-expiration", "fl-civpro-timelines-clock-rules"]]),
  ...studyWeeks("Core", [...core(partnerships), ...core(corporations).filter(isLLC)],
    ["Partnerships and LLCs", ["fl-be-gp-authority-liability", "fl-be-llc-agency-shield",
      "fl-civpro-pleadings", "fl-crimpro-competency"]]),
  ...studyWeeks("Core", core(corporations).filter((id) => !isLLC(id)),
    ["Corporations", ["fl-lists-articles-contents", "fl-lists-corporate-distribution-solvency",
      "fl-be-director-duties", "fl-crimpro-counsel", "fl-civpro-venue"], "Corporations Set"]),
  ...studyWeeks("Core", core("ucc-3", article9, uccReview),
    ["UCC 3 and Secured Transactions", ["fl-lists-negotiable-instrument-requirements",
      "fl-lists-attachment-requirements", "ucc-3-holder-in-due-course", "fl-civpro-formal-service",
      "fl-crimpro-dismissal"]],
    ["Secured Transactions and UCC Review", ["fl-lists-financing-statement-contents",
      "fl-ucc-review-priority", "fl-crimpro-speedy-default", "fl-civpro-pre-answer-motions"],
      "Secured Transactions and Commercial Paper Set"]),

  // March 29 – June 6
  ...studyWeeks("Standard", standard(civil, timelines),
    ["Civil Procedure and Discovery", ["fl-lists-initial-disclosures", "fl-civpro-discovery-devices",
      "fl-crimpro-pleas", "fl-evid-dist-opinions", "fl-civpro-answers-and-amendments"]],
    ["Civil Procedure Timelines", ["fl-civpro-numbers-to-know", "fl-crimpro-speedy-demand"]]),
  ...studyWeeks("Standard", standard(criminal),
    ["Criminal Procedure", ["fl-crimpro-pretrial-release", "fl-crimpro-speedy-extensions",
      "fl-civpro-timelines-service", "fl-evid-dist-marital-privilege", "fl-crimpro-courts-and-process"]]),
  ...studyWeeks("Standard", standard(evidence),
    ["Evidence Distinctions", ["fl-evid-dist-lawyer-privilege", "fl-evid-dist-unavailable-declarants",
      "fl-crimpro-depositions", "fl-civpro-depositions"]]),
  ...studyWeeks("Standard", standard("florida-wills"),
    ["Wills and Estates", ["fl-wills-revival", "fl-wills-creditor-deadlines", "fl-trusts-substitutes",
      "fl-civpro-post-trial", "fl-lists-first-appearance-advice", "fl-crimpro-insanity"]]),
  ...studyWeeks("Standard", standard("florida-trusts"),
    ["Trusts and Trustees", ["fl-trusts-creditor-exceptions", "fl-trusts-liability", "fl-wills-antilapse",
      "fl-crimpro-judgment-of-acquittal", "fl-lists-waivable-defenses", "fl-civpro-remedies"]]),
  ...studyWeeks("Standard", standard(partnerships, corporations),
    ["Partnerships and Corporations", ["fl-be-gp-dissociation", "fl-be-veil-piercing",
      "fl-civpro-counterclaims-and-crossclaims", "fl-crimpro-jury-waiver-and-alternates"]],
    ["Corporations and LLCs", ["fl-be-director-conflicts", "fl-be-llc-duties",
      "fl-civpro-appeals-and-execution", "fl-crimpro-verdict-and-juror-inquiries"]]),
  ...studyWeeks("Standard", standard("ucc-3", article9, uccReview),
    ["UCC Liability and Perfection", ["fl-lists-transfer-warranties", "ucc-9-proceeds-perfection",
      "fl-civpro-timelines-pleadings", "fl-crimpro-speedy-expiration"]],
    ["UCC Priority and Default", ["ucc-9-pmsi-conflicts", "fl-ucc-review-remedies",
      "fl-crimpro-arrest-of-judgment", "fl-civpro-case-management"]]),

  // June 7 – July 4. Target selected Comprehensive topics.
  ...studyWeeks("Comprehensive", [
    "fl-civpro-class-actions", "fl-civpro-intervention-and-impleader", "fl-civpro-small-claims",
    "fl-crimpro-warrants", "fl-crimpro-arrest-warrant-course-contents",
    "fl-crimpro-arrest-warrant-rule-requirements", "fl-crimpro-judicial-disqualification-and-contempt",
  ], ["Civil Procedure and Warrants", ["fl-lists-class-prerequisites",
    "fl-lists-arrest-warrant-course-contents", "fl-lists-arrest-warrant-rule-requirements",
    "fl-civpro-timelines-clock-rules", "fl-crimpro-witnesses-and-jury-view"]]),
  ...studyWeeks("Comprehensive", [
    "fl-crimpro-joinder-and-severance", "fl-crimpro-discovery", "fl-crimpro-suppression-and-venue",
    "fl-evid-dist-routine-practice", "fl-evid-dist-former-testimony", "fl-evid-dist-supported-testimony",
  ], ["Criminal Procedure and Evidence", ["fl-crimpro-charging-documents", "fl-evid-dist-prior-statements",
    "fl-civpro-document-discovery", "fl-lists-class-prerequisites"]]),
  ...studyWeeks("Comprehensive", [
    "fl-wills-lost-wills", "fl-wills-creditor-priority", "fl-wills-appointment-powers",
    "fl-trusts-judicial-relief", "fl-trusts-limitations", "fl-trusts-perpetuities",
  ], ["Wills and Trusts", ["fl-wills-revocation", "fl-trusts-modification", "fl-civpro-timelines-trial",
    "fl-crimpro-speedy-extensions"]]),
  ...studyWeeks("Comprehensive", [
    "fl-be-derivative-procedure", "fl-be-indemnification", "fl-be-llc-transfers-actions",
    "fl-be-gp-authority-filings", "ucc-9-future-advance-priority", "ucc-9-fixture-priority",
    "ucc-9-inventory-dispute", "fl-ucc-review-mixed",
  ], ["Business Entities and UCC Priority", ["fl-be-shareholder-litigation", "ucc-9-competing-lenders",
    "fl-civpro-parties", "fl-crimpro-discovery"]]),

  // July 5 – 26
  finalWeek("Procedure and Evidence",
    ["fl-civpro-numbers-to-know", "fl-civpro-pre-answer-motions"],
    ["fl-crimpro-first-appearance", "fl-crimpro-speedy-default", "fl-crimpro-speedy-demand",
      "fl-crimpro-speedy-expiration"],
    ["fl-evid-dist-character", "fl-evid-dist-prior-statements", "fl-evid-dist-former-testimony",
      "fl-lists-waivable-defenses", "fl-lists-first-appearance-advice", "fl-civpro-timelines-resolution",
      "fl-crimpro-preliminary-hearing-and-charges"]),
  finalWeek("Estates, Business Entities and the UCC",
    ["fl-wills-spouse-intestacy", "fl-wills-homestead", "fl-trusts-spendthrift", "fl-trusts-loyalty"],
    ["fl-be-gp-authority-liability", "fl-be-llc-voting", "fl-be-director-duties", "fl-be-director-conflicts"],
    ["fl-lists-negotiable-instrument-requirements", "fl-lists-attachment-requirements",
      "fl-ucc-review-priority", "fl-lists-first-appearance-advice", "fl-lists-waivable-defenses",
      "fl-civpro-jurisdiction", "fl-crimpro-pretrial-release"]),
  finalWeek("Mixed Review and Deadlines",
    ["fl-civpro-timelines-service", "fl-civpro-timelines-discovery", "fl-crimpro-speedy-expiration"],
    ["fl-wills-execution", "fl-trusts-creation", "fl-evid-dist-convictions", "fl-ucc-review-enforcement"],
    ["fl-lists-initial-disclosures", "fl-lists-articles-contents", "fl-lists-transfer-warranties",
      "fl-lists-first-appearance-advice", "fl-civpro-summary-judgment", "fl-crimpro-probable-cause"]),
  finalWeek("Light Review", ["fl-lists-claim-for-relief", "fl-lists-waivable-defenses"]),
];

// Fill the preset once from the curriculum alone. Leave July 26 for the two
// optional Lists and preserve the order of the original assignments.
function addSpacedReviews() {
  const fullWeeks = weeks.slice(0, -1);
  // One unit per blank, plus one for opening each drill or List.
  const weight = (id) => blanks.get(id) + 1;
  const sessions = fullWeeks.flatMap(({ monday, wednesday, friday }, week) =>
    [monday, wednesday, friday].map((items) => ({
      week, items, load: items.reduce((sum, { id }) => sum + weight(id), 0),
    })));
  const drills = new Map();
  for (const { week, items } of sessions) {
    for (const { id, kind } of items) {
      if (kind === "new") drills.set(id, { first: week, reviews: new Set(), listWeeks: new Set() });
      const drill = drills.get(lists.get(id) ?? id);
      if (kind === "list") drill.listWeeks.add(week);
      if (kind === "review" && week > drill.first) drill.reviews.add(week);
    }
  }

  // Count previously scheduled full reviews in distinct later weeks. If
  // there is only one, fill the other side of the eight-week mark for Core.
  const pending = [];
  for (const [id, { first, reviews }] of drills) {
    const level = getOverviewQuestionLevel(id);
    if (level === "core" && reviews.size < 2) {
      const [existing] = reviews;
      const later = first + 8;
      if (!reviews.size || existing >= later) pending.push({ id, start: first + 2, end: first + 5 });
      if (!reviews.size || existing < later) pending.push({ id, start: later, end: fullWeeks.length - 1 });
    } else if (level === "standard" && !reviews.size) {
      pending.push({ id, start: first + 2, end: first + 10 });
    }
  }

  // Place the least flexible reviews first. Avoid linked Lists that week
  // and keep new repeats at least three weeks apart from other full reviews.
  pending.sort((a, b) => (a.end - a.start) - (b.end - b.start) || blanks.get(b.id) - blanks.get(a.id));
  for (const { id, start, end } of pending) {
    const { reviews, listWeeks } = drills.get(id);
    const options = sessions.filter(({ week }) => week >= start && week <= end &&
      !listWeeks.has(week) && [...reviews].every((other) => Math.abs(week - other) >= 3));
    const day = options.reduce((best, slot) => slot.load < best.load ? slot : best);
    day.items.push({ id, kind: "review" });
    day.load += weight(id);
    reviews.add(day.week);
  }
}

addSpacedReviews();

// UTC arithmetic keeps the preset calendar independent of daylight saving.
// The caller selects today's entry using the device's local date.
const start = Date.parse(STUDY_START);
const dayMs = 86_400_000;
const days = (Date.parse(STUDY_END) - start) / dayMs + 1;
export const studySchedule = Array.from({ length: days }, (_, index) => {
  const date = new Date(start + index * dayMs).toISOString().slice(0, 10);
  const week = Math.floor(index / 7) + 1;
  const { phase, topic, monday, wednesday, friday, practiceSet } = weeks[week - 1];
  const weekday = index % 7;
  const assignments = [monday, [], wednesday, [], friday, [], []][weekday];
  let note = "";
  if (date === STUDY_END) {
    note = "Optional light review. Rest and get ready for tomorrow.";
  } else if (weekday === 5) {
    const source = practiceSet ? `your ${practiceSet}` : "your bar prep materials";
    note = `Use ${source} for 15 Florida multiple-choice questions in 27 minutes. Then review your answers.`;
  } else if (!assignments.length) {
    note = weekday === 6 ? "Rest or catch up on an earlier session." : "Rest day. No drills scheduled.";
  }
  return { date, week, phase, topic, tasks: assignments, note };
});
