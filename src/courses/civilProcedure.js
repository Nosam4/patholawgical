import { flowcharts } from "../flowcharts.js";

const twoDismissalRule = flowcharts.find((chart) => chart.id === "two-dismissal-rule");

export default {
  id: "civil-procedure-fall-2026",
  title: "Civil Procedure",
  term: "Fall 2026",
  subjects: [
    {
      id: "dismissals",
      title: "Dismissals",
      questions: [{ ...twoDismissalRule, type: "flowchart" }],
    },
  ],
};
