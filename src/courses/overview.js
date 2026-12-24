import { securedTransactionsQuestions } from "../securedTransactionsQuestions.js";
import { commercialPaperQuestions } from "../commercialPaperQuestions.js";
import { floridaUccReviewQuestions } from "../floridaUccReviewQuestions.js";
import { floridaCivilProcedureQuestions } from "../floridaCivilProcedureQuestions.js";
import { floridaCivilProcedureTimelineQuestions } from "../floridaCivilProcedureTimelines.js";
import { floridaCriminalProcedureQuestions } from "../floridaCriminalProcedureQuestions.js";
import { floridaPartnershipsQuestions, floridaCorporationsQuestions } from "../floridaBusinessEntitiesQuestions.js";
import { floridaTrustsQuestions } from "../floridaTrustsQuestions.js";
import { floridaWillsQuestions } from "../floridaWillsQuestions.js";
import { floridaEvidenceDistinctionsQuestions } from "../floridaEvidenceDistinctionsQuestions.js";

const ucc3NegotiableNoteQuestion = {
  id: "ucc-3-is-the-note-cash",
  type: "sporcle-grid",
  title: "Is the Note Cash? (Valid Negotiable Instrument)",
  prompt: "Fill the six general negotiability requirements for ordinary non-check notes and drafts.",
  sourceUrl: "https://www.flsenate.gov/Laws/Statutes/2026/673.1041",
  sourceLabel: "Fla. Stat. §§ 673.1041(1), 673.1031(1)(f), (i) — 2026",
  courseSources: [
    "UCC3 Commercial Paper Slides.pdf — PDF p. 7, Negotiability Defined; pp. 8–9, Unconditional and Fixed Amount of Money.",
    "Overview Commercial Paper Outline.docx — Negotiability of Instrument (signed writing).",
    "Current definitions of written, signed promises and orders: https://m.flsenate.gov/Statutes/673.1031 .",
  ],
  columns: [
    {
      id: "negotiability-requirements",
      title: "Is the Note Cash?",
      mnemonic: "USFPOS",
      list: {
        id: "fl-lists-negotiable-instrument-requirements",
        title: "Negotiable Instrument: Six Requirements",
        prompt: "Recall six grouped general negotiability requirements for ordinary non-check notes and drafts under Florida Article 3, in any order. Statutory qualifications appear with the completed list.",
      },
      explanation: "The six groups are cumulative; promise OR order, order OR bearer, and demand OR definite time are alternatives within groups. A qualifying check can lack order/bearer wording. A conspicuous nonnegotiability statement can exclude a non-check; a Florida state warrant is excluded. The writing and signature requirements come from the definitions of promise and order.",
      answers: [
        {
          id: "ucc-3-unconditional",
          listId: "fl-lists-negotiability-unconditional",
          indicator: "1",
          answer: "Unconditional",
          acceptedAnswers: [
            "unconditional promise or order", "unconditional promise",
            "unconditional order", "unconditional payment obligation",
          ],
        },
        {
          id: "ucc-3-signed-promise-or-order",
          listId: "fl-lists-negotiability-signed-writing",
          indicator: "2",
          answer: "Written promise or order to pay, signed by its maker or drawer",
          acceptedAnswers: [
            "signed promise or order to pay", "signed promise or order",
            "signed writing", "written and signed promise or order",
            "written signed promise or order to pay", "promise or order to pay",
            "signed promise to pay", "signed order to pay",
          ],
        },
        {
          id: "ucc-3-with-or-without-interest",
          listId: "fl-lists-negotiability-fixed-money",
          indicator: "3",
          answer: "A fixed amount of money, with or without stated interest or charges",
          acceptedAnswers: [
            "fixed amount of money", "fixed sum of money", "fixed principal amount",
            "fixed amount", "fixed monetary amount",
            "fixed amount of money with or without interest", "a fixed amount of money",
          ],
        },
        {
          id: "ucc-3-order-or-bearer",
          listId: "fl-lists-negotiability-order-bearer",
          indicator: "4",
          answer: "Payable to order or bearer when issued or first held",
          acceptedAnswers: [
            "payable to order or bearer", "payable to bearer or order",
            "order or bearer", "bearer or order", "order or bearer paper",
          ],
        },
        {
          id: "ucc-3-demand-or-definite-time",
          listId: "fl-lists-negotiability-time",
          indicator: "5",
          answer: "Payable on demand or at a definite time",
          acceptedAnswers: [
            "on demand or at a definite time", "demand or definite time",
            "payable on demand or definite time", "definite time or demand",
          ],
        },
        {
          id: "ucc-3-no-unauthorized-undertakings",
          listId: "fl-lists-negotiability-no-extra-undertaking",
          indicator: "6",
          answer: "No additional undertaking or instruction except those authorized by statute",
          acceptedAnswers: [
            "no unauthorized undertakings",
            "no unauthorized undertaking or instruction",
            "no other undertaking or instruction", "no additional undertaking",
            "no unauthorized undertakings or instructions",
            "No unauthorized undertaking or instruction by the party ordering payment",
            "no unauthorized undertakings or instructions by the party ordering payment",
            "does not state any other undertaking or instruction",
            "no additional undertaking or instruction",
          ],
          explanation: "Section 673.1041(1)(c) permits collateral protection, confession of judgment or collateral realization, waivers of an obligor's legal protections, governing-law terms, and specified-forum dispute terms.",
        },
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
      id: "fl-ucc-3-9-review",
      title: "FL UCC 3 & 9 Review",
      questions: floridaUccReviewQuestions,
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
      id: "florida-partnerships",
      title: "Partnerships",
      questions: floridaPartnershipsQuestions,
    },
    {
      id: "florida-corporations",
      title: "Corporations",
      questions: floridaCorporationsQuestions,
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
