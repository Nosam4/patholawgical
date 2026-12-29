# RulePath

RulePath opens to **Overview of Florida Law**. Choose **Drills** for 298
questions across eleven subjects or **Lists** for 13 focused checklists
drawn from those same questions. **Survey**
and **Multistate** have their own course tabs. Visiting an empty tab keeps your
place in Overview, including any draft still on screen.

[GitHub Pages site](https://nosam4.github.io/patholawgical/)

## Today's Drills

The [preset schedule](src/studySchedule.js) runs from January 4 through
July 26, 2027. Overview uses your device's date and shows the nearest
scheduled day before or after that range. Choose **Start Today's Drills**
or select a title, then use **Next drill** to move through the session.
Use **View schedule** to open any week and choose a day.

Mondays and Wednesdays cover new material and review. Fridays revisit
earlier drills and Lists. Saturday prompts use your own multiple-choice
materials. The other days are free for rest or catch-up.

Every Core drill returns in at least two different later weeks. Each
additional Standard drill returns in at least one later week. Only full
drills count toward these targets. Every Friday from February 5 through
July 23 includes full reviews of both Civil and Criminal Procedure.

The schedule adds no tracking. It stays the same regardless of scores or
missed days. Existing drills and Lists keep their usual saved runs and scores.

## Back up or restore progress

Use **Progress backup → Export progress** in the browser and at the address
where you studied. The JSON file includes scores, missed answers and unfinished
runs for active and archived courses. Keep it private because it also contains
answer text used to identify the version of each question. Unsubmitted text
stays out of the backup.

Use **Progress backup → Import progress** to restore missing records. Import
preserves records already in this browser. A different website address or local
port has separate browser storage. Git archives preserve the curriculum only.

## What it does

- Organizes material by course, subject, and question. **Resume saved run** offers only active courses.
- **Randomize** beside the Question selector picks another drill in the current
  subject. It uses a shuffled set without repeats until the set is covered, respects
  Overview review depth, and restores unfinished runs. Each subject/depth keeps
  its own set while the app is open; reloading starts new shuffled sets. The button
  is disabled when the selected subject has only one available drill.
- Supports flowchart prompts with a global guess input.
- Flowcharts include an expandable **Text view: steps and branches** with linked
  steps and labeled connections. It shows the same recalled, revealed, and context
  answers as the diagram, while keeping unanswered targets hidden.
- Supports Sporcle-style grid prompts with directly editable answer boxes.
- Showers confetti from the top of the screen when every blank in a question or
  missed-answer practice run is answered correctly. Respects reduced-motion settings.
- Reveals missed answers on demand.
- Saves completed attempts and unfinished runs in this browser. Use **Resume saved
  run** after reloading. Reselecting an unfinished drill restores its run.
  **Start Fresh** keeps score history.
- Offers **Practice missed answers** after revealing a run. Previously correct
  answers stay visible as context; practice never inflates the full-drill best score.
- Overview of Florida Law has a **Review depth** selector: **Core** (default)
  starts with foundations, **Standard** adds broader topics and topical deadlines,
  and **Comprehensive** includes every existing drill. Levels are cumulative and
  keep each drill intact. Switching depth preserves saved progress; resuming a
  drill outside the selected depth opens the level needed to show it. See
  [coverage and selection rationale](docs/overview-review-levels.md).
- **Lists** uses 56 answers from 13 Drills across five subjects. Type one
  item at a time in any order without individual clues. Switch to **Drills**
  to open the matching question, including any related practice beyond the
  checklist. Switching back opens that checklist. All 13 remain available
  regardless of review depth. Each format keeps its own scores and unfinished
  runs. See [checklist coverage and sources](docs/overview-lists-pilot.md).
- **UCC 9: Secured Transactions** has 46 drills with 299 blanks across three
  review depths. Practice tracing proceeds, comparing creditors, and applying
  default remedies. Each drill points to the Bruce handout and Florida law.
  See [coverage and model UCC comparisons](docs/secured-transactions-curriculum.md).
- **FL UCC 3 & 9 Review** has 12 drills with 79 blanks based on Phil Sandon’s
  workshop. Select it under **Drills** after UCC 9. Its scores and saved runs
  are separate from UCC 3 and UCC 9. See [review depths and sources](docs/overview-review-levels.md#fl-ucc-3--9-review).
- Overview of Florida Law → **Florida Criminal Procedure** adds course-based
  recall drills across Core, Standard, and Comprehensive, with source-page
  references and clarifications for updated Florida rules. See
  [curriculum sources and corrections](docs/florida-criminal-procedure-curriculum.md).
- **Partnerships** has 14 drills with 110 blanks covering general partnerships,
  LLPs, LPs, and LLLPs. **Corporations** has 36 drills with 249 blanks,
  including eight LLC drills from the Geis Corporations handout. Both subjects
  support all three review depths and retain the original scores and saved runs.
  See [coverage and corrections](docs/florida-business-entities-curriculum.md).
- Overview of Florida Law → **Florida Trusts** and **Florida Wills** add original
  recall drills from `FL.Kramer.Trusts.pdf` and `FL.Kramer.Wills.pdf`. Each subject
  supports all three review depths and includes PDF page references, official
  legal sources, and clarifications where a course summary needs qualification.
  See [coverage and corrections](docs/florida-trusts-and-wills-curriculum.md).
- Overview of Florida Law → **Florida Evidence Distinctions** adds Florida/federal
  comparisons from `FL.Rose.EvidDist.pdf`. This subject has its own progress and
  review-depth selections. See [coverage and corrections](docs/florida-evidence-distinctions-curriculum.md).
- Grid answers are checked against the selected blank. List recall still accepts items in any order.
- ↓ moves to the next unanswered grid blank; ↑ moves to the previous one.
  Tab and Shift+Tab move directly into the next or previous answer box, with normal
  browser focus navigation allowing access to links and controls outside the grid.
  Unfinished text stays in each box while moving between answers. Press Enter to
  check the selected answer; Escape returns to study controls.
- Florida Civil Procedure: Timelines opens with the professor's **FL Civ —
  Numbers to Know** core: 23 blanks covering the handout's 12 timing rows and
  3 other-number rows. Course material notes distinguish the handout's
  summary-judgment discrepancy and shorthand from current-rule clarifications.
  The comprehensive mixed review is optional; existing drill IDs and progress
  remain unchanged.

## Restore archived courses

The six archived courses retain all their drills, source files and tests.
The standard build includes only the courses listed in
[`src/activeCourses.js`](src/activeCourses.js).

- **View the original eight entries locally.** Run `npm run dev:archive` and use
  the URL printed by Vite. This opens the full catalog with its Class menu. Stop
  the server and run `npm run dev` to return to bar prep.
- **Restore one course to bar prep.** Copy its import from
  [`src/courseData.js`](src/courseData.js) into [`src/activeCourses.js`](src/activeCourses.js).
  Add its variable to the `courseCatalog` array and run `npm run build`. For example,
  use `import evidence from "./courses/evidence.js";` and append `evidence`.
  Keep the original question IDs so existing progress still matches.
- **Inspect the previous catalog.** Run `git show 47fd85e:src/courseData.js`
  to see the version on GitHub before the split without switching branches.

<details>
<summary>Archived course notes</summary>

- Includes a source-backed Professional Responsibility / MPRE curriculum covering
  Model Rules 1–8.
- Evidence → **Hearsay Exception Elements** adds eight drills from the recent
  Class 20–21 PowerPoints: FRE 803(1)–(6), including the professor's six-element
  recorded-recollection checklist, the two business-records checklists, and
  hearsay within hearsay under FRE 805. Recall list items in any order, reveal
  omissions, and practice misses. See [coverage and sources](docs/evidence-hearsay-elements.md).
- Evidence now focuses on cumulative final review: 82 drills across 11 subjects.
  Midterm applications, the midterm-only case quiz, and the duplicate full analysis
  checklist are removed. Rule-name memorization, courtroom objection scripts,
  all 13 final-exam cases, and every existing rule drill remain. Witness foundations
  and illustrative aids versus summaries sit in their regular rule subjects.
  See [review scope](docs/evidence-final-review.md).
- AI and the Law → **Weeks 8–9: Intellectual Property** adds 15 recall drills
  covering copyright, fair use and the assigned cases, AI inventorship, patent
  eligibility, trademarks, and trade secrets. The Week 9 Class 2 **Can We Ship It?**
  slides refine those drills with the GC playbook, statutory analysis order, and
  Meridian launch scenarios. See [coverage and sources](docs/ai-and-law-weeks8-and9.md).
- AI and the Law → **Quiz #4** reviews the two assigned GC go/no-go decks:
  **Should We Patent It?** and **Can We Ship It?** It has separate patent and
  copyright, trade secret, trademark, and launch-decision drills, with deck links
  and page/slide references. See [coverage and sources](docs/ai-and-law-quiz4.md).
- AI and the Law → **Quiz #5** adds 12 focused drills from **Bias, Work & Human
  Judgment**: sources and measures of bias, AI's effects on workers, Florida
  filing responsibility, and the limits of delegating human judgment. See
  [coverage and sources](docs/ai-and-law-quiz5.md).
- Trial Advocacy → **Litanies (Courtroom Scripts)** has six spoken-line drills:
  admitting evidence, refreshing recollection, the Three C's, refreshing on cross,
  a witness's request to see a prior statement, and impeachment by omission.
  Conditional directions stay visible; each drill names its course source.
  See [coverage and sources](docs/trial-advocacy-litanies.md).
- Trial Advocacy → **Expert Witnesses** adds **Direct**, **Cross**, and **Voir Dire**
  from the simplified Dr. Morgan Kahn and Dr. Leslie Torres scripts. Recall the
  numbered questions and direct/cross closing lines; supplied witness responses
  and page references appear after answering or revealing. Courtroom instructions,
  exhibit requests, and the conditional voir dire objection and argument stay visible.
- Trial Advocacy → **Final Trial** adds the latest V1 **Closing Statement**,
  **Harley Judson Cross Examination**, **Jordan Emerson Direct Examination**, and
  **Stipulations** drafts. Optional Judson chapters and Emerson rehabilitation
  questions have separate drills. Recall counsel's script in order; anticipated
  answers, citations, conditions, and preparation references retain their source
  roles. See [draft coverage](docs/final-trial-drafts.md).
- Includes 64 outline-based Sales & Leases drills across eight sections, with
  slide and case context, statutory links, and expandable course-material references.
  See [coverage and source corrections](docs/sales-and-leases-curriculum.md).
- Sales & Leases → **Analysis Patterns** adds six short recall drills based on
  the Writing Option 1 rubric: the seven-step order, each rubric item, and an
  optional fact-to-test practice pattern. Rubric point values are shown as context;
  quiz scores count recalled boxes, not essay points.
</details>

## Run locally

From `/Users/masonrussell/Desktop/PathoLAWgical`, run:

```bash
npm install
npm run dev
```

- Then visit the local URL printed by Vite.

## Test

```bash
npm test
```

Browser regression checks (after building):

```bash
npx playwright install chromium
npm run build
npm run test:browser
```

Playwright checks the active build in `dist/` and builds a full catalog preview
in `dist-archive/` for the original browser tests. GitHub Pages uploads only
`dist/` after both suites pass.

Progress stays on the current browser and origin; it does not sync between devices.
Tabs coordinate saves per question. Shared runs merge recalled answers and count
completion once; a newer **Start Fresh** run takes precedence over stale saves.
Existing whole-map progress remains readable. Safe saving requires browser storage
and Web Locks (available in supported modern browsers on HTTPS or localhost).
If either is unavailable, a warning appears and studying continues in memory only.
Corrected question text invalidates saved runs for that question so outdated answers
are not restored. Unsubmitted text is not saved.

Professional Responsibility source links go directly to the relevant ABA rule.
Deleted-rule drills and the conflicts overview use the ABA table of contents.
The rule links were checked on September 5, 2026; this is not a complete substantive
legal audit of the curriculum.

## Add more questions

Add the first subject with its questions to [Survey](src/courses/survey.js)
or [Multistate](src/courses/multistate.js). The empty state disappears when
the course has a subject. Follow the structure in [Overview](src/courses/overview.js).
Keep question IDs unique across the archive and the active courses. Prefix new
IDs with `survey-` or `multistate-` to avoid collisions.

Each class has:

- `id`, `title`, `term`
- `subjects`: each has `id`, `title`, and `questions`

Questions can be:

- `type: "flowchart"` with `nodes` and `arrows`
- `type: "sporcle-grid"` with `columns`, each containing `answers`

Flowchart nodes may set `quiz: false` for always-visible context, `clue` for a
visible subsection hint, and `kind` to one of `rule`, `decision`, `exception`,
`outcome`, or `note` for semantic styling.

For a substantive correction to a prompt, clue, accepted alias, or other legal
qualification, set or increment the question's `contentVersion` (for example,
`contentVersion: 1`, then `2` for a later correction). This invalidates outdated
scores and unfinished runs even when the canonical answer is unchanged. Leave
the field absent on unchanged existing drills to preserve legacy progress; keep
the version unchanged for source-link, spelling, or layout edits that do not
change what is being tested. Canonical answer/ID changes still invalidate progress
automatically.

To give a Sporcle column an optional mnemonic, add a `mnemonic` string whose
characters match the answer order (for example, `mnemonic: "USFPOS"`). The
Mnemonic button only appears on questions containing at least one mnemonic.

## Note

Use your own outlines/rules and avoid copying proprietary commercial prep material.
