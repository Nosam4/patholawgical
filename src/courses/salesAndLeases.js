import { flowcharts } from "../flowcharts.js";
import { salesAndLeasesSubjects } from "../salesAndLeasesQuestions.js";
import { salesAnalysisPatternsSubject } from "../salesAnalysisPatterns.js";

const predominantPurposeTest = flowcharts.find((chart) => chart.id === "sales-predominant-purpose-test");
const gravamenOfTheAction = flowcharts.find((chart) => chart.id === "sales-gravamen-of-the-action");
const ucc2022Amendments = flowcharts.find((chart) => chart.id === "sales-2022-ucc-amendments");

export default {
  id: "sales-and-leases-fall-2026",
  title: "Sales & Leases",
  term: "Fall 2026",
  subjects: [
    salesAndLeasesSubjects[0],
    {
      id: "hybrid-transactions",
      title: "Hybrid Transactions",
      questions: [
        { ...predominantPurposeTest, type: "flowchart" },
        { ...gravamenOfTheAction, type: "flowchart" },
        { ...ucc2022Amendments, type: "flowchart" },
      ],
    },
    ...salesAndLeasesSubjects.slice(1),
    salesAnalysisPatternsSubject,
  ],
};
