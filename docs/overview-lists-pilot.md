# Overview checklists

**Lists** offers 13 focused checklists from five subjects in **Overview of
Florida Law**. The 56 items come directly from scored columns in **Drills**.
Each checklist uses the same answers, accepted wording, explanations and
source references as the corresponding Drill.

## How to practice

- **Drills** checks the answer you enter against the selected blank. A Drill
  can include extra columns, such as hearing procedure alongside the four
  first-appearance advice groups.
- **Lists** hides individual prompts. Type one item at a time in any order.
  Each answer earns credit once. The app places correct answers in study order.
  **Show Mnemonic** gives the initials for the six-item warrant checklist
  (SCANND) and the class prerequisites (CANT).
- Both formats show checklist explanations after completion or reveal. Use
  **Practice missed answers** to work on omissions without changing the best
  full-attempt score.
- Selecting **Lists** from a matching Drill opens its checklist. For other
  Drills the app opens the first checklist in the same subject if available,
  or the first checklist in the menu. All 13 are available at any review depth.
  Selecting **Drills** from a List opens its full question and increases review
  depth only when necessary.

## Coverage

The depth column gives the first level at which the Drill appears. In the
archive build, use the Class menu to switch between **Overview of Florida
Law** and **Overview | Lists**.

| Subject | List | Drill | Depth |
| --- | --- | --- | --- |
| Florida Criminal Procedure | Arrest Warrant: Six Course Contents | Arrest Warrant Course Checklist | Comprehensive |
| Florida Criminal Procedure | Arrest Warrant: Seven Rule Requirements | Arrest Warrant Rule Requirements | Comprehensive |
| Florida Criminal Procedure | First Appearance: Four Advice Groups | First Appearance | Core |
| Florida Civil Procedure | Claims for Relief: Three Required Parts | Pleadings and Claims for Relief | Core |
| Florida Civil Procedure | Pre-Answer Defenses: Four Subject to Early Waiver | Pre-Answer Motions and Waiver | Core |
| Florida Civil Procedure | Class Actions: Four Prerequisites | Class Actions | Comprehensive |
| Florida Civil Procedure | Initial Disclosures: Four Categories | Initial Discovery Disclosures | Standard |
| Corporations | Articles of Incorporation: Five Required Groups | Corporations: Articles and Incorporation | Core |
| Corporations | Corporate Distributions: Two Solvency Tests | Corporations: Dividends and Solvency | Core |
| UCC 3 | Negotiable Instrument: Six Requirements | Is the Note Cash? (Valid Negotiable Instrument) | Core |
| UCC 3 | Transfer Warranties: Five Promises | Commercial Paper: Transfer Warranties | Standard |
| UCC 9: Secured Transactions | Attachment: Three Requirement Groups | UCC 9: Attachment | Core |
| UCC 9: Secured Transactions | Financing Statement: Three General Contents | UCC 9: Financing Statement Contents | Core |

## Sources and scope

The checklists follow the course material and cited authorities. Each one
covers a defined set of items. The selection makes no prediction about exam
frequency.

- The six-item warrant checklist comes from the user's course material,
  **FL.Flowers.CriminalProcedure**, under “Form.” It is explicitly labeled as a
  course checklist. The companion follows the seven numbered groups of
  [Florida Rule of Criminal Procedure 3.121(a)](https://www-media.floridabar.org/uploads/2026/10/2027_04-Oct-Criminal-Procedure-Rules-10-1-2026.pdf),
  including formalities outside the course checklist. Neither drill treats an
  unconditional bail amount as universally required.
- Civil lists follow Rules 1.110(b), 1.140(b)/(g)/(h), 1.220(a), and 1.280(a)(1)
  in the [October 1, 2026 civil-rules compilation](https://www-media.floridabar.org/uploads/2026/10/Civil-Procedure-Rules-10-01-26-1.pdf).
  The disclosures drill retains the rule effective October 23, 2026 and notes
  the [amendment effective January 1, 2027](https://flcourts-media.ccplatform.net/content/download/2496486/opinion/Opinion_SC2025-1497.pdf).
- Articles use the five statutory groups in
  [section 607.0202(1)](https://www.flsenate.gov/Laws/Statutes/2026/607.0202).
  Registered-office address, agent name, and written acceptance are one group
  with cumulative requirements, rather than interchangeable answers.
- Commercial-paper lists follow
  [section 673.1041](https://www.flsenate.gov/Laws/Statutes/2026/673.1041),
  related definitions and qualifications, and
  [section 673.4161](https://www.flsenate.gov/Laws/Statutes/2026/673.4161).
- Attachment follows the three cumulative groups in
  [section 679.2031(2)](https://www.flsenate.gov/Laws/Statutes/2026/679.2031).
  Its formality group contains alternative routes subject to collateral-specific
  requirements; they are not additional cumulative attachment elements.
- The October 24 additions follow Rule 3.130(b)(1) in the linked criminal-rules
  compilation, [section 679.5021(1)](https://www.flsenate.gov/Laws/Statutes/2026/679.5021),
  and [section 607.06401(3)](https://www.flsenate.gov/Laws/Statutes/2026/607.06401).
  Special financing statements can require more information. Both solvency
  tests apply after giving effect to the distribution, with the statutory
  articles-of-incorporation qualification for superior dissolution preferences.

Original sources were checked October 23, 2026; the three additions were checked
October 24, 2026. Canonical answers, reveal notes,
and course-source references retain qualifications and alternatives. Reviewed
short labels are accepted for recall; these do not test word-for-word recitation
of every qualification. Explanations appear only after reveal or completion.

## Maintenance and progress

Edit the source Drill once. Mark a complete, independently recallable column
with `list` metadata (stable ID, title and prompt) and give each scored item
a distinct `listId`. Keep the shared qualifications in `column.explanation`
and individual notes in `answer.explanation`. Keep unrelated items in another
column. The optional `list.order` selects a different presentation order using
the List answer IDs. The optional `list.progressAnswerOrder` preserves an
earlier storage order when the mnemonic changes.

[The Lists view](../src/overviewLists.js) reads those columns from Overview.
Its course-shaped export keeps archive navigation, backups and resume compatible.
The [catalog tests](../src/overviewLists.test.js) check the 13 links, matching
answers and qualifications, distinct IDs and unambiguous aliases.

Each format has its own scores, missed items and unfinished attempts. The
migration preserves the original List IDs and answer revisions. Under the
existing progress rules, a Drill with changed recall targets starts fresh.
The affected Drills cover negotiability, permitted terms, transfer warranties,
attachment, perfection, claims for relief, initial disclosures, first
appearance, incorporation and distributions.
