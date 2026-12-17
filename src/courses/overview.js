import { answer } from "./answer.js";
import { securedTransactionsQuestions } from "../securedTransactionsQuestions.js";
import { commercialPaperQuestions } from "../commercialPaperQuestions.js";
import { floridaCivilProcedureQuestions } from "../floridaCivilProcedureQuestions.js";
import { floridaCivilProcedureTimelineQuestions } from "../floridaCivilProcedureTimelines.js";
import { floridaCriminalProcedureQuestions } from "../floridaCriminalProcedureQuestions.js";
import { floridaBusinessEntitiesQuestions } from "../floridaBusinessEntitiesQuestions.js";
import { floridaTrustsQuestions } from "../floridaTrustsQuestions.js";
import { floridaWillsQuestions } from "../floridaWillsQuestions.js";
import { floridaEvidenceDistinctionsQuestions } from "../floridaEvidenceDistinctionsQuestions.js";

const ucc3NegotiableNoteQuestion = {
  id: "ucc-3-is-the-note-cash",
  type: "sporcle-grid",
  title: "Is the Note Cash? (Valid Negotiable Instrument)",
  prompt: "Fill all six requirements for a note to qualify as a negotiable instrument.",
  sourceUrl:
    "https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0673/Sections/0673.1041.html",
  sourceLabel: "Florida Statutes § 673.1041",
  columns: [
    {
      id: "negotiability-requirements",
      title: "Is the Note Cash?",
      mnemonic: "USFPOS",
      answers: [
        answer("ucc-3-unconditional", "Unconditional", [
          "unconditional promise or order",
        ], "1"),
        answer(
          "ucc-3-signed-promise-or-order",
          "Signed promise or order to pay",
          [
            "signed promise or order to pay with or without interest",
            "signed promise or order to pay",
            "signed promise to pay",
            "signed order to pay",
            "promise or order to pay",
          ],
          "2",
        ),
        answer("ucc-3-with-or-without-interest", "Fixed amount of money (with or without interest)", [
          "fixed amount of money with or without interest",
          "with or without interest",
          "a fixed amount of money",
          "fixed amount",
        ], "3"),
        answer("ucc-3-order-or-bearer", "Payable to order or bearer", [
          "payable to bearer or order",
          "order or bearer",
          "bearer or order",
        ], "4"),
        answer("ucc-3-demand-or-definite-time", "Payable on demand or at a definite time", [
          "on demand or at a definite time",
          "demand or definite time",
        ], "5"),
        answer(
          "ucc-3-no-unauthorized-undertakings",
          "No unauthorized undertaking or instruction by the party ordering payment",
          [
            "no unauthorized undertakings or instructions by the party ordering payment",
            "no other undertaking or instruction",
            "does not state any other undertaking or instruction",
            "no additional undertaking or instruction",
          ],
          "6",
        ),
      ],
    },
  ],
};

export default {
  id: "overview-of-florida-law-fall-2026",
  title: "Overview of Florida Law",
  term: "Fall 2026",
  subjects: [
    {
      id: "ucc-3",
      title: "UCC 3",
      questions: [ucc3NegotiableNoteQuestion, ...commercialPaperQuestions],
    },
    {
      id: "ucc-9-secured-transactions",
      title: "UCC 9: Secured Transactions",
      questions: securedTransactionsQuestions,
    },
    {
      id: "florida-civil-procedure",
      title: "Florida Civil Procedure",
      questions: floridaCivilProcedureQuestions,
    },
    {
      id: "florida-civil-procedure-timelines",
      title: "Florida Civil Procedure: Timelines",
      questions: floridaCivilProcedureTimelineQuestions,
    },
    {
      id: "florida-criminal-procedure",
      title: "Florida Criminal Procedure",
      questions: floridaCriminalProcedureQuestions,
    },
    {
      id: "florida-business-entities",
      title: "Business Entities",
      questions: floridaBusinessEntitiesQuestions,
    },
    {
      id: "florida-trusts",
      title: "Florida Trusts",
      questions: floridaTrustsQuestions,
    },
    {
      id: "florida-wills",
      title: "Florida Wills",
      questions: floridaWillsQuestions,
    },
    {
      id: "florida-evidence-distinctions",
      title: "Florida Evidence Distinctions",
      questions: floridaEvidenceDistinctionsQuestions,
    },
  ],
};
