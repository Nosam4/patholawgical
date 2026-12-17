import { answer } from "./answer.js";
import { jordanPeytonDirectExaminationQuestion } from "../directExaminationQuestions.js";
import { sarahBakerCrossExaminationQuestion } from "../crossExaminationQuestions.js";
import { trialAdvocacyLitanyQuestions } from "../trialAdvocacyLitanies.js";
import { trialAdvocacyLitanyWordsSubject } from "../trialAdvocacyLitanyWords.js";
import { miniTrialSubject } from "../miniTrialQuestions.js";
import { expertWitnessesSubject } from "../expertWitnessQuestions.js";
import { finalTrialSubject } from "../finalTrialQuestions.js";

const openingStatementStructureQuestion = {
  id: "opening-statements-structure",
  type: "sporcle-grid",
  title: "Structure",
  prompt: "Recite the seven parts of an opening statement in order.",
  columns: [
    {
      id: "opening-statement-structure",
      title: "Opening Statement Structure",
      mnemonic: "TSRIRFC",
      answers: [
        answer("opening-structure-theme", "Theme"),
        answer("opening-structure-story", "Short, Compelling Story", [
          "short compelling story",
        ]),
        answer("opening-structure-repeat-theme", "Repeat the Theme"),
        answer("opening-structure-introduction", "Introduction Paragraph", [
          "introduction",
          "intro paragraph",
        ]),
        answer("opening-structure-roadmap", "Roadmap Paragraph", ["roadmap"]),
        answer("opening-structure-follow-roadmap", "Follow the Roadmap"),
        answer("opening-structure-conclusion", "Concluding Paragraph", [
          "conclusion",
          "conclusion paragraph",
        ]),
      ],
    },
  ],
};

const openingStatementIntroductionParagraphQuestion = {
  id: "opening-statements-introduction-paragraph",
  type: "sporcle-grid",
  title: "Introduction Paragraph",
  prompt: "Fill in the first words of each sentence in order.",
  columns: [
    {
      id: "introduction-paragraph-sentence-openings",
      title: "Sentence Openings",
      answers: [
        answer("opening-introduction-members-jury", "Members of the Jury"),
        answer("opening-introduction-prosecution", "As the prosecution"),
        answer("opening-introduction-end-trial", "At the end of trial"),
        answer("opening-introduction-shot", "Shot the victim with a gun"),
        answer("opening-introduction-intended", "Intended to kill"),
        answer("opening-introduction-premeditation", "Acted with Premeditation"),
        answer("opening-introduction-caused-death", "caused the victim's death"),
        answer("opening-introduction-lets-talk", "So, let's talk about"),
      ],
    },
  ],
};

export default {
  id: "trial-advocacy-fall-2026",
  title: "Trial Advocacy",
  term: "Fall 2026",
  subjects: [
    finalTrialSubject,
    trialAdvocacyLitanyWordsSubject,
    miniTrialSubject,
    expertWitnessesSubject,
    {
      id: "opening-statements",
      title: "Opening Statements",
      questions: [
        openingStatementStructureQuestion,
        openingStatementIntroductionParagraphQuestion,
      ],
    },
    {
      id: "direct-examination",
      title: "Direct Examination",
      questions: [jordanPeytonDirectExaminationQuestion],
    },
    {
      id: "cross-examination",
      title: "Cross Examination",
      questions: [sarahBakerCrossExaminationQuestion],
    },
    {
      id: "litanies",
      title: "Litanies",
      questions: trialAdvocacyLitanyQuestions,
    },
  ],
};
