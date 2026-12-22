import { bruceSource, sources } from "./securedTransactionsDrills.js";
import {
  scopeDrills, classificationDrills, attachmentDrills, purchaseMoneyDrills, leaseAndConsignmentDrills,
} from "./securedTransactionsFoundations.js";
import { perfectionDrills } from "./securedTransactionsPerfection.js";
import { priorityDrills } from "./securedTransactionsPriority.js";
import { defaultDrills } from "./securedTransactionsDefault.js";

function answer(id, answerText, acceptedAnswers = [], indicator = null) {
  return {
    id,
    answer: answerText,
    acceptedAnswers,
    ...(indicator ? { indicator } : {}),
  };
}

const analysisOrderQuestion = {
  id: "ucc-9-analysis-order",
  type: "sporcle-grid",
  reviewLevel: "core",
  title: "UCC 9: Order of Analysis",
  prompt: "Fill the five secured-transactions issues in the order they should be analyzed.",
  ...sources("1–2, 25–26, 38", "679.1091", "§§ 679.1091, 679.2031, 679.3081, 679.322, 679.601",
    "This five-issue course roadmap includes enforcement. For the handout's priority analysis, first check scope, identify the property and each claimant, date each interest's attachment and perfection, then select and apply the rule for that pair of claimants."),
  columns: [
    {
      id: "analysis-order",
      title: "Analytical Roadmap",
      mnemonic: "IAPPR",
      answers: [
        answer("ucc9-analysis-identify", "Define and identify the collateral type", [
          "identify the collateral type",
          "identify collateral",
          "collateral type",
        ], "1"),
        answer("ucc9-analysis-attachment", "Attachment", [], "2"),
        answer("ucc9-analysis-perfection", "Perfection", [], "3"),
        answer("ucc9-analysis-priority", "Priority", ["priorities"], "4"),
        answer("ucc9-analysis-remedies", "Remedies", ["available remedies"], "5"),
      ],
    },
  ],
};

const collateralTypesQuestion = {
  id: "ucc-9-collateral-types",
  contentVersion: 1,
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Types of Collateral",
  prompt: "Identify rights and property received on sale. Classify goods by the debtor's primary use when the interest attaches.",
  ...sources("4–8, 12–13", "679.1021", "§§ 679.1021, 679.3151",
    "A grower's unprocessed fruit can become a grocer's inventory and then a family's consumer goods. Proceeds may themselves be goods, cash or rights to payment."),
  columns: [
    {
      id: "intangible-collateral",
      title: "Rights to Payment and Proceeds",
      answers: [
        answer("ucc9-collateral-accounts", "Accounts", [
          "account",
          "accounts receivable",
          "account receivable",
        ], "Unsecured trade invoices for goods sold on credit, with no note"),
        answer("ucc9-collateral-proceeds", "Proceeds", [
          "money from disposition of collateral",
        ], "What the debtor receives in a sale or exchange of collateral"),
      ],
    },
    {
      id: "tangible-collateral",
      title: "Tangible Collateral: Classified by Use",
      answers: [
        answer("ucc9-collateral-consumer-goods", "Consumer goods", [
          "consumer good",
        ], "Personal, family, or household use"),
        answer("ucc9-collateral-farm-products", "Farm products", [
          "farm product", "agricultural products",
        ], "A farmer's growing crops, livestock and feed used in farming"),
        answer("ucc9-collateral-inventory", "Inventory", [], "A factory's raw materials, work in progress and goods held for sale or lease"),
        answer("ucc9-collateral-equipment", "Equipment", [
          "business equipment",
        ], "A farmer's tractor kept for plowing or a store's delivery van"),
      ],
    },
  ],
};

const attachmentQuestion = {
  id: "ucc-9-attachment-requirements",
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Attachment",
  prompt: "Fill the three attachment requirements and the clause that reaches later-acquired collateral. The grid puts the third statutory group first.",
  sourceUrl: "https://www.flsenate.gov/Laws/Statutes/2026/679.2031",
  sourceLabel: "Fla. Stat. § 679.2031(1)–(2) — 2026",
  courseSources: [
    bruceSource("8–11"),
    "UCC9 Secured Transaction Slides.pdf — PDF p. 8, Attachment: Rights Against the Debtor.",
    "Current statute expands the course's signed-agreement-or-possession shorthand to five formality routes under § 679.2031(2)(c).",
    "Signing may be electronic: Fla. Stat. § 671.201(42), https://flsenate.gov/Laws/Statutes/2026/Chapter671/All .",
  ],
  columns: [
    {
      id: "attachment-requirements",
      title: "Requirements",
      mnemonic: "AVR",
      list: {
        id: "fl-lists-attachment-requirements",
        title: "Attachment: Three Requirement Groups",
        prompt: "Recall the three cumulative general attachment requirement groups under section 679.2031(2), in any order. Keep alternative ways of satisfying a group together.",
        order: [
          "fl-lists-attachment-value",
          "fl-lists-attachment-debtor-rights",
          "fl-lists-attachment-agreement-formality",
        ],
      },
      explanation: "All three groups are required under the general rule, subject to § 679.2031(3)–(10). The third group has alternatives, not five cumulative requirements. Attachment occurs when the interest becomes enforceable unless expressly postponed. Signing can be electronic. Filing a financing statement is not a general attachment requirement.",
      answers: [
        {
          id: "ucc9-attachment-agreement-or-possession",
          listId: "fl-lists-attachment-agreement-formality",
          indicator: "1",
          answer: "One statutory security-agreement formality: signed description OR a qualifying possession, delivery, control, or chattel-paper route",
          acceptedAnswers: [
            "security agreement formalities", "security agreement formality",
            "security agreement",
            "signed security agreement or possession or delivery or control",
            "signed agreement or possession or delivery or control",
            "authenticated security agreement", "signed security agreement",
            "Authenticated security agreement or creditor possession of the collateral",
            "authenticated security agreement or possession",
            "security agreement or possession", "agreement or possession",
          ],
          explanation: "Alternatives: debtor-signed agreement describing collateral (and land for timber to be cut); qualifying secured-party possession of collateral other than a certificated security; delivery of a registered certificated security; statutory control of eligible collateral; or possession AND control of chattel paper. The latter four require the debtor's security agreement. Eligible control collateral includes controllable accounts, controllable electronic records, controllable payment intangibles, deposit accounts, electronic documents, electronic money, investment property, and letter-of-credit rights.",
        },
        {
          id: "ucc9-attachment-value",
          listId: "fl-lists-attachment-value",
          indicator: "2",
          answer: "Value has been given",
          acceptedAnswers: [
            "value", "value given", "for value", "creditor gives value",
            "value has been provided", "extension of credit",
          ],
        },
        {
          id: "ucc9-attachment-debtor-rights",
          listId: "fl-lists-attachment-debtor-rights",
          indicator: "3",
          answer: "Debtor has rights in the collateral or power to transfer rights to a secured party",
          acceptedAnswers: [
            "debtor rights in collateral", "debtor has rights in the collateral",
            "debtor has rights or power to transfer",
            "rights in collateral or power to transfer",
            "rights or power to transfer rights in collateral",
          ],
        },
      ],
    },
    {
      id: "future-collateral",
      title: "Future Collateral",
      answers: [
        answer("ucc9-after-acquired-property", "After-acquired property clause", [
          "after acquired property clause",
          "after acquired property",
        ], "Reaches collateral acquired later"),
      ],
    },
  ],
};

const perfectionQuestion = {
  id: "ucc-9-methods-of-perfection",
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Perfection",
  prompt: "Recall three methods of perfection, three issues in a typical Florida UCC-1 filing, and two examples of automatic perfection.",
  sourceUrl: "https://www.flsenate.gov/Laws/Statutes/2026/679.509",
  sourceLabel: "Fla. Stat. § 679.509(1)–(2) — 2026",
  courseSources: [
    bruceSource("14–16, 18–21, 23–24"),
    "UCC9 Secured Transaction Slides.pdf — PDF p. 12, Financing Statement (UCC1).",
    "Filing office, contents and collateral — Fla. Stat. §§ 679.5011, 679.5021 and 679.5041.",
    "Perfection, consumer goods and proceeds — Fla. Stat. §§ 679.3101, 679.3091(1) and 679.3151(3)–(4).",
  ],
  columns: [
    {
      id: "perfection-methods",
      title: "Methods",
      answers: [
        answer("ucc9-perfection-possession", "Possession", [
          "creditor possession",
        ], "Pawn-shop model"),
        answer("ucc9-perfection-filing", "File a financing statement (UCC-1)", [
          "filing a financing statement",
          "file financing statement",
          "UCC1",
          "UCC-1",
        ], "Public filing"),
        answer("ucc9-perfection-automatic", "Automatic perfection", [
          "automatically perfected",
        ], "No filing or possession"),
      ],
    },
    {
      id: "ucc1-requirements",
      title: "Financing Statement (UCC-1)",
      answers: [
        {
          id: "ucc9-ucc1-debtor-signature",
          indicator: "Who generally authorizes filing?",
          answer: "The debtor authorizes filing, often through the security agreement",
          acceptedAnswers: [
            "debtor", "the debtor", "debtor authorization", "debtor authorizes filing",
            "debtor must authorize filing", "debtor authorizes the filing",
            "debtor authorization in a signed record", "debtor signs the security agreement",
          ],
          explanation: "The debtor can authorize filing in a signed record. Signing or becoming bound by a security agreement authorizes filing for the covered collateral and proceeds. The debtor need not sign the UCC-1 itself. Section 679.509(1)(b) separately covers certain agricultural liens.",
        },
        answer("ucc9-ucc1-description", "Indicate the collateral, which may include all assets or all personal property", [
          "indicate the collateral", "indicate collateral", "collateral indication",
          "adequately describe the collateral",
          "adequate description of collateral",
          "describe collateral",
          "collateral description",
        ], "Description"),
        answer("ucc9-ucc1-florida-registry", "Florida Secured Transaction Registry", [
          "File with the Florida Secured Transaction Registry",
          "File with the Florida Registry of Secured Transactions",
          "Florida Registry of Secured Transactions",
          "FL Registry of Secured Transactions",
          "Florida secured transactions registry",
        ], "Ordinary filing office"),
      ],
    },
    {
      id: "automatic-perfection",
      title: "Automatic Perfection",
      answers: [
        {
          id: "ucc9-auto-cash-proceeds",
          indicator: "Proceeds that stay perfected under § 679.3151(4)(b)",
          answer: "Identifiable cash proceeds",
          acceptedAnswers: ["identifiable cash proceeds of perfected collateral"],
          explanation: "If the original security interest was perfected, the interest in identifiable proceeds starts out perfected. Identifiable cash proceeds stay perfected beyond day 20. Section 679.3151(4)(a) and (c) provide other ways to continue perfection.",
        },
        answer("ucc9-auto-pmsi-consumer", "PMSI in consumer goods", [
          "purchase money security interest in consumer goods",
          "consumer goods PMSI",
        ], "Upon attachment, subject to § 679.3111(2)"),
      ],
    },
  ],
};

const financingStatementQuestion = {
  id: "ucc-9-financing-statement-contents",
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Financing Statement Contents",
  prompt: "What three items must an ordinary financing statement contain? Special filings involving real property may require more.",
  sourceUrl: "https://www.flsenate.gov/Laws/Statutes/2026/679.5021",
  sourceLabel: "Fla. Stat. § 679.5021(1)(a)–(c), subject to (2) — 2026",
  courseSources: [
    bruceSource("15–17"),
    "UCC9 Secured Transaction Slides.pdf — PDF p. 12, Financing Statement (UCC1).",
    "Official reference: Fla. Stat. § 679.5021(1)–(2), 2026 Florida Statutes. Verified October 24, 2026.",
  ],
  columns: [
    {
      id: "financing-statement-contents",
      title: "General UCC-1 Contents",
      list: {
        id: "fl-lists-financing-statement-contents",
        title: "Financing Statement: Three General Contents",
        prompt: "Recall the three general content requirements under Florida section 679.5021(1), in any order. Special real-property-related filings may require additional information.",
      },
      explanation: "These three general contents are cumulative. Section 679.5021(2) adds requirements for as-extracted collateral, timber to be cut, and fixture filings, subject to its exception. Filing authorization and the proper filing office are separate issues. The slide's debtor-signature wording is not one of the three statutory contents in subsection (1).",
      answers: [
        {
          id: "ucc9-ucc1-debtor-name",
          listId: "fl-lists-financing-statement-contents-debtor-name",
          indicator: "What identifies the person whose property secures the obligation?",
          answer: "Name of the debtor",
          acceptedAnswers: [
            "debtor name", "debtors name", "name of debtor", "debtor identification",
          ],
        },
        {
          id: "ucc9-ucc1-secured-party-name",
          listId: "fl-lists-financing-statement-contents-secured-party-name",
          indicator: "Whose name identifies the other side of the transaction? Who can be named instead?",
          answer: "Name of the secured party or its representative",
          acceptedAnswers: [
            "secured party name", "secured partys name", "name of secured party",
            "name of the secured party", "name of the secured party or representative",
            "secured creditor name", "name of secured party or representative",
            "secured party or representative name",
            "representative of secured party name",
          ],
        },
        {
          id: "ucc9-ucc1-collateral-indication",
          listId: "fl-lists-financing-statement-contents-collateral-indication",
          indicator: "What must the filing say about the property?",
          answer: "Indication of the collateral covered",
          acceptedAnswers: [
            "collateral indication", "indicate collateral", "collateral description",
            "description of collateral", "collateral covered",
            "indication of collateral",
          ],
        },
      ],
    },
  ],
};

const pmsiQuestion = {
  id: "ucc-9-pmsi-creation-and-perfection",
  contentVersion: 1,
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Purchase-Money Security Interests",
  prompt: "Identify two ways to finance a purchase. Distinguish automatic perfection from the deadlines for priority over an earlier inventory or equipment lender.",
  ...sources("13–14, 20, 33–34", "679.324", "§§ 679.1031, 679.3091, 679.3111, 679.324",
    "A late filing can perfect an interest even after special priority is lost. A conflicting filer covered by § 679.324(3) must receive signed notice describing the inventory and the existing or expected PMSI within five years before the debtor receives possession."),
  columns: [
    {
      id: "pmsi-arises",
      title: "How a PMSI Arises",
      answers: [
        answer(
          "ucc9-pmsi-seller-credit",
          "Seller provides the collateral on credit and retains a security interest",
          [
            "seller finances the collateral and retains a security interest",
            "seller credit",
            "seller financing", "seller PMSI", "credit sale",
            "seller financed PMSI",
          ],
          "A dealer takes an interest in the goods to secure the unpaid price. Name the financing route.",
        ),
        answer(
          "ucc9-pmsi-purchase-funds",
          "An enabling loan actually used to acquire the goods and secured by them",
          [
            "creditor funds the purchase",
            "purchase money loan",
            "enabling loan", "lender PMSI", "purchase money lender",
            "lender advances purchase funds",
          ],
          "A bank funds a purchase and takes an interest in those very goods. Name the loan.",
        ),
      ],
    },
    {
      id: "pmsi-perfection",
      title: "Perfection and Special Priority",
      answers: [
        answer("ucc9-pmsi-consumer-goods", "Automatically perfected upon attachment", [
          "automatic perfection upon attachment",
          "automatically perfected",
          "automatic", "automatic perfection", "upon attachment",
        ], "How is a PMSI in ordinary household furniture perfected? Assume no title statute."),
        answer("ucc9-pmsi-equipment", "Perfect when the debtor receives possession or within 20 days afterward", [
          "file within 20 days",
          "20 day grace period",
          "20 days after debtor receives equipment",
          "20", "twenty", "20 days", "twenty days", "within 20 days", "perfect within 20 days",
        ], "For special priority in ordinary equipment, how long after the debtor receives possession can the lender still perfect?"),
        answer(
          "ucc9-pmsi-inventory",
          "No grace period. Perfect by the time the debtor takes possession and get signed notice to required holders beforehand.",
          [
            "notify and file before debtor receives inventory",
            "no grace period",
            "none", "0", "0 days", "zero days", "no", "by the time the debtor takes possession", "before delivery",
          ],
          "For special priority in inventory, what grace period follows the debtor's receipt of the goods?",
        ),
      ],
    },
  ],
};

const priorityQuestion = {
  id: "ucc-9-priority-hierarchy",
  contentVersion: 1,
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Which Priority Rule Applies?",
  prompt: "Identify each pair of claimants before choosing a rule. Use ordinary priority rules for the lender comparisons.",
  ...sources("25–28, 30–34", "679.322", "§§ 679.3171, 679.320, 679.322, 679.324",
    "Priority depends on the competing claims, the timing and any special protection. A lien creditor can lose even before perfection if a financing statement and a qualifying attachment formality are already in place."),
  columns: [
    {
      id: "priority-order",
      title: "Special Rules and Ordinary Conflicts",
      answers: [
        answer("ucc9-priority-buyers", "Buyer in ordinary course of business", [
          "BIOC", "ordinary course buyer", "buyer in ordinary course", "buyer in the ordinary course of business",
        ], "Which retail buyer status can defeat an interest created by the buyer's own seller?"),
        answer("ucc9-priority-pmsi", "Purchase-money security interest", [
          "PMSI", "qualifying PMSI", "perfected PMSI",
        ], "Which acquisition-financing interest can beat an earlier filing if the special statutory conditions are met?"),
        answer("ucc9-priority-perfected", "First to file or perfect", [
          "first to file or perfect rule", "first to file or first to perfect", "earlier filing or perfection",
        ], "Both lenders are perfected. Which timing rule applies if there is no gap in filing or perfection?"),
        answer("ucc9-priority-mixed", "Perfected interest", [
          "perfected", "perfected security interest", "perfected lender", "perfected secured party",
        ], "One lender perfected and the other only attached. Which interest wins?"),
        answer("ucc9-priority-unperfected", "First to attach", [
          "first attachment", "first attached", "earlier attachment", "attachment",
        ], "Both security interests are unperfected. Which wins?"),
      ],
    },
  ],
};

const defaultRemediesQuestion = {
  id: "ucc-9-default-remedies",
  contentVersion: 1,
  type: "sporcle-grid",
  reviewLevel: "core",
  clueLayout: "above",
  answerLayout: "stacked",
  title: "UCC 9: Rights Upon Default",
  prompt: "Apply the principal remedies after default on a secured loan. Assume a compliant disposition, no consignor and no applicable notice exception.",
  ...sources("38–43", "679.615", "§§ 679.4061, 679.607, 679.609–679.611, 679.615, 679.617, 679.626",
    "Cash pays reasonable expenses, the obligation being enforced, then qualifying junior claims. The debtor gets the surplus. A senior lien generally survives a junior creditor's sale. Deficiency liability rests on the obligor and can be limited by noncompliance."),
  columns: [
    {
      id: "default-remedies",
      title: "Creditor Rights and Remedies",
      answers: [
        answer("ucc9-default-repossess", "Repossession by self-help without breach of the peace", [
          "self help repossession without breach of peace",
          "repossess unless breach of peace",
          "without breach of the peace", "no breach of the peace", "no breach of peace", "breach of the peace",
        ], "What limit governs self-help repossession?"),
        answer("ucc9-default-sale", "Commercially reasonable public or private sale with required notice", [
          "commercially reasonable sale",
          "commercially reasonable", "commercial reasonableness",
          "sale must be commercially reasonable",
        ], "What standard applies to every aspect of the sale, in addition to required notice?"),
        answer("ucc9-default-account-debtors", "Collect directly from account debtors after notice", [
          "collect from account debtors",
          "notify account debtors to pay secured creditor",
          "direct payment from account debtor",
          "direct collection", "collect directly", "direct payment",
        ], "How can a lender collect pledged invoices after giving effective payment directions to the customers?"),
        answer("ucc9-default-distribution", "The foreclosing creditor's secured debt", [
          "foreclosing creditor", "foreclosing lender", "foreclosing secured party", "foreclosing creditor's debt",
          "its own", "its own debt", "selling lender", "foreclosing lender's debt", "secured debt", "debt being enforced", "the debt being enforced", "the selling creditor",
        ], "After reasonable expenses, whose debt does the selling lender pay with cash proceeds?"),
        answer("ucc9-default-deficiency", "The obligor", [
          "obligor", "borrower", "the borrower", "primary obligor",
        ], "If the owner pledged collateral for someone else's debt without promising payment, who generally owes the deficiency?"),
      ],
    },
  ],
};

export const securedTransactionsQuestions = [
  analysisOrderQuestion,
  ...scopeDrills,
  collateralTypesQuestion,
  ...classificationDrills,
  attachmentQuestion,
  ...attachmentDrills,
  perfectionQuestion,
  financingStatementQuestion,
  ...perfectionDrills,
  pmsiQuestion,
  ...purchaseMoneyDrills,
  priorityQuestion,
  ...priorityDrills,
  ...leaseAndConsignmentDrills,
  defaultRemediesQuestion,
  ...defaultDrills,
];

export const securedTransactionsLevels = Object.freeze(Object.fromEntries(
  securedTransactionsQuestions.map(({ id, reviewLevel }) => [id, reviewLevel]),
));
