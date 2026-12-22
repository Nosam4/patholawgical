import overview from "./courses/overview.js";

// Keep the existing storage keys for unprompted attempts. A list is a view of
// one drill column, independent of the depth selected for the full drill.
export const OVERVIEW_LISTS_COURSE_ID = "overview-lists-fall-2026";

function listFromColumn(subjectId, drill, column) {
  const { id, title, prompt, mnemonic, order, progressAnswerOrder } = column.list;
  const answers = column.answers.map(({ listId, answer, acceptedAnswers, explanation }) => ({
    id: listId, answer, acceptedAnswers, explanation,
  }));
  // Mnemonic order can differ from the grid and from the saved revision.
  if (order) answers.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

  return {
    id, title, prompt, subjectId, drillId: drill.id,
    type: "sporcle-grid",
    recallMode: "list",
    answerMatching: "column",
    contentVersion: drill.contentVersion,
    sourceUrl: drill.sourceUrl,
    sourceLabel: drill.sourceLabel,
    courseSources: drill.courseSources,
    listExplanation: column.explanation,
    progressAnswerOrder,
    columns: [{ id: `${id}-items`, title: column.title, mnemonic, answers }],
  };
}

// Preserve the familiar subject menu, using the names and content in Overview.
const subjectOrder = [
  "florida-criminal-procedure",
  "florida-civil-procedure",
  "florida-corporations",
  "ucc-3",
  "ucc-9-secured-transactions",
];

export const overviewListQuestions = overview.subjects.flatMap((subject) =>
  subject.questions.flatMap((drill) => drill.columns
    .filter((column) => column.list)
    .map((column) => listFromColumn(subject.id, drill, column))),
);

// The archive selector and progress lookup consume the same course-shaped view.
export const overviewListsCourse = {
  id: OVERVIEW_LISTS_COURSE_ID,
  title: "Overview | Lists",
  term: overview.term,
  subjects: overview.subjects
    .map(({ id, title }) => ({
      id, title, questions: overviewListQuestions.filter((question) => question.subjectId === id),
    }))
    .filter((subject) => subject.questions.length)
    .sort((a, b) => subjectOrder.indexOf(a.id) - subjectOrder.indexOf(b.id)),
};
