import { answer } from "./answer.js";
import { aiAndLawWeek3Questions, aiAndLawWeek4Questions } from "../aiAndLawQuestions.js";
import { aiAndLawWeek5Questions, aiAndLawWeek6Questions } from "../aiAndLawWeeks5And6.js";
import { aiAndLawWeeks8And9Questions } from "../aiAndLawWeeks8And9.js";
import { aiAndLawQuiz4Subject } from "../aiAndLawQuiz4.js";
import { aiAndLawQuiz5Subject } from "../aiAndLawQuiz5.js";
import { aiAndLawPresentationSubject } from "../aiAndLawPresentation.js";

const turingNineArgumentsQuestion = {
  id: "turing-nine-arguments-against-machine-thinking",
  type: "sporcle-grid",
  title: "Nine Arguments Against Machines Can “Think”",
  prompt: "Recall the objections in THC MC LIVE order. Use Show Mnemonic for letter clues.",
  columns: [
    {
      id: "thc-group",
      title: "THC",
      mnemonic: "THC",
      answers: [
        answer("turing-argument-theological", "Theological", [
          "theological objection",
          "the theological argument",
        ], "Argument 1"),
        answer("turing-argument-heads-in-sand", "Heads in Sand", [
          "heads in the sand",
          "heads in the sand objection",
          "heads in the sand argument",
        ], "Argument 2"),
        answer("turing-argument-consciousness", "Consciousness", [
          "from consciousness",
          "consciousness objection",
          "argument from consciousness",
        ], "Argument 4"),
      ],
    },
    {
      id: "mc-group",
      title: "MC",
      mnemonic: "MC",
      answers: [
        answer("turing-argument-mathematical", "Mathematical", [
          "mathematical objection",
          "mathematical argument",
          "godel",
          "godels incompleteness theorem",
        ], "Argument 3"),
        answer("turing-argument-continuity", "Continuity Argument", [
          "continuity",
          "continuity objection",
        ], "Argument 7"),
      ],
    },
    {
      id: "live-group",
      title: "LIVE",
      mnemonic: "LIVE",
      answers: [
        answer("turing-argument-lovelace", "Lady Lovelace", [
          "lady lovelaces",
          "lady lovelaces objection",
          "lovelace objection",
        ], "Argument 6"),
        answer("turing-argument-informal-behavior", "Informal Behavior", [
          "informality of behavior",
          "informality of behavior argument",
          "informal behavior argument",
        ], "Argument 8"),
        answer("turing-argument-disabilities", "Various Disabilities", [
          "various disabilities objection",
          "disabilities",
        ], "Argument 5"),
        answer("turing-argument-esp", "ESP Argument", [
          "esp",
          "extrasensory perception",
          "extrasensory perception argument",
        ], "Argument 9"),
      ],
    },
  ],
};

const consciousnessFiveViewsQuestion = {
  id: "consciousness-five-views",
  type: "sporcle-grid",
  title: "What Explains Consciousness? Five Views",
  prompt: "Use each short thesis as the clue and name the view of consciousness.",
  columns: [
    {
      id: "substance-and-identity",
      title: "Substance and Identity",
      answers: [
        answer("consciousness-dualism", "Dualism", [
          "substance dualism",
        ], "Mind ≠ matter"),
        answer("consciousness-physicalism", "Physicalism", [
          "materialism",
        ], "Brain activity"),
      ],
    },
    {
      id: "role-and-awareness",
      title: "Role and Awareness",
      answers: [
        answer("consciousness-functionalism", "Functionalism", [], "Functional role"),
        answer("consciousness-higher-order", "Higher-Order Theories", [
          "higher order theory",
          "higher order theories",
          "higher order",
        ], "Self-monitoring"),
      ],
    },
    {
      id: "explanatory-gap",
      title: "Explanatory Gap",
      answers: [
        answer("consciousness-hard-problem", "The Hard Problem", [
          "hard problem",
          "chalmers hard problem",
          "the hard problem of consciousness",
        ], "Why does it feel?"),
      ],
    },
  ],
};

const aiHistoryTimelineQuestion = {
  id: "ai-history-1943-2022",
  type: "sporcle-grid",
  title: "AI History: 1943–2022",
  prompt: "Use each date in the left column as the clue and name the AI history event.",
  columns: [
    {
      id: "ai-history-foundations",
      title: "Foundations: 1943–1958",
      answers: [
        answer(
          "ai-history-1943-neural-network",
          "First neural-network model",
          [
            "first mathematical model of a neural network",
            "mcculloch and pitts neural network model",
            "mcculloch pitts neural network",
          ],
          "1943",
        ),
        answer(
          "ai-history-1946-eniac",
          "ENIAC completed",
          [
            "eniac is completed",
            "eniac completed",
            "first programmable general purpose computer",
          ],
          "1946",
        ),
        answer(
          "ai-history-1950-turing",
          "Turing: Computing Machinery and Intelligence",
          [
            "turing publishes computing machinery and intelligence",
            "computing machinery and intelligence",
            "alan turing paper",
          ],
          "1950",
        ),
        answer(
          "ai-history-1956-dartmouth",
          "AI coined; Dartmouth Conference",
          [
            "mccarthy coins artificial intelligence",
            "dartmouth conference",
            "john mccarthy dartmouth conference",
            "artificial intelligence coined",
          ],
          "1956",
        ),
        answer(
          "ai-history-1958-perceptron",
          "Perceptron",
          [
            "rosenblatt publishes the perceptron",
            "perceptron",
            "first artificial neuron",
          ],
          "1958",
        ),
      ],
    },
    {
      id: "ai-history-boom-bust",
      title: "Boom, Bust, and Two Winters",
      answers: [
        answer(
          "ai-history-1960-adaline",
          "ADALINE",
          ["adaline", "widrow and hoff develop adaline", "adaline gradient descent"],
          "1960",
        ),
        answer(
          "ai-history-1965-multilayer",
          "Multilayer models",
          [
            "first multilayer models",
            "multilayer models",
            "ivakhnenko and lapa multilayer models",
          ],
          "1965",
        ),
        answer(
          "ai-history-1966-eliza",
          "ELIZA",
          [
            "eliza",
            "weizenbaum creates eliza",
            "first chatbot",
            "eliza effect",
          ],
          "1966",
        ),
        answer(
          "ai-history-1969-perceptrons",
          "Perceptrons; XOR limitation",
          [
            "minsky and papert publish perceptrons",
            "perceptrons",
            "xor problem",
            "xor limitation",
          ],
          "1969",
        ),
        answer(
          "ai-history-1970s-first-winter",
          "First AI winter",
          ["the first ai winter", "ai winter"],
          "1970s",
        ),
        answer(
          "ai-history-1980s-resurgence",
          "Expert-systems resurgence",
          [
            "ai resurgence",
            "neural networks and expert systems",
            "expert systems resurgence",
          ],
          "1980s",
        ),
        answer(
          "ai-history-1986-backpropagation",
          "Backpropagation",
          [
            "backpropagation",
            "backprop",
            "learning representations by back propagating errors",
            "rumelhart hinton and williams",
          ],
          "1986",
        ),
        answer(
          "ai-history-1990s-second-winter",
          "Second AI winter",
          [
            "the second ai winter",
            "second ai winter",
            "not enough data or compute",
          ],
          "1990s",
        ),
      ],
    },
    {
      id: "ai-history-breakthroughs",
      title: "Breakthroughs to ChatGPT",
      answers: [
        answer(
          "ai-history-1997-deep-blue",
          "Deep Blue defeats Kasparov",
          [
            "deep blue defeats garry kasparov",
            "deep blue defeats kasparov",
            "ibm deep blue",
          ],
          "1997",
        ),
        answer(
          "ai-history-2006-deep-learning-imagenet",
          "Deep-learning advances; ImageNet begins",
          [
            "hinton and salakhutdinov publish faster deep learning methods and fei fei li begins imagenet",
            "deep learning methods and imagenet",
            "imagenet begins",
            "fei fei li begins imagenet",
          ],
          "2006",
        ),
        answer(
          "ai-history-2010-ilsvrc",
          "ImageNet Challenge launches",
          [
            "imagenet challenge launches",
            "ilsvrc launches",
            "imagenet large scale visual recognition challenge",
          ],
          "2010",
        ),
        answer(
          "ai-history-2011-watson",
          "Watson wins Jeopardy!",
          [
            "watson wins jeopardy",
            "watson defeats jeopardy champions",
            "ibm watson",
          ],
          "2011",
        ),
        answer(
          "ai-history-2012-alexnet",
          "AlexNet wins ImageNet",
          [
            "alexnet wins imagenet",
            "alexnet",
            "alexnet uses gpus",
          ],
          "2012",
        ),
        answer(
          "ai-history-2022-chatgpt",
          "ChatGPT released (GPT-3.5)",
          [
            "openai releases chatgpt",
            "chatgpt released",
            "chatgpt gpt 3.5",
            "openai releases chatgpt gpt 3.5",
          ],
          "2022",
        ),
      ],
    },
  ],
};

export default {
  id: "ai-and-law-fall-2026",
  title: "AI and the Law",
  term: "Fall 2026",
  subjects: [
    {
      id: "week-1-thinking-and-consciousness",
      title: "Week 1: Thinking and Consciousness",
      questions: [turingNineArgumentsQuestion, consciousnessFiveViewsQuestion],
    },
    {
      id: "week-2-ai-history",
      title: "Week 2: AI History",
      questions: [aiHistoryTimelineQuestion],
    },
    {
      id: "week-3-technical-primer",
      title: "Week 3: Technical Primer",
      questions: aiAndLawWeek3Questions,
    },
    {
      id: "week-4-gc-hat",
      title: "Week 4: Putting on the GC Hat",
      questions: aiAndLawWeek4Questions,
    },
    {
      id: "week-5-which-law-applies",
      title: "Week 5: Which Law Applies?",
      questions: aiAndLawWeek5Questions,
    },
    {
      id: "week-6-compliance-and-ftc",
      title: "Week 6: Compliance and the FTC",
      questions: aiAndLawWeek6Questions,
    },
    {
      id: "week-8-9-intellectual-property",
      title: "Weeks 8–9: Intellectual Property",
      questions: aiAndLawWeeks8And9Questions,
    },
    aiAndLawQuiz4Subject,
    aiAndLawQuiz5Subject,
    aiAndLawPresentationSubject,
  ],
};
