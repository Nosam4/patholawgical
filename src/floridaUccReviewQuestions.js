// Original review prompts in workshop order. Keep these IDs independent of the
// UCC 3 and UCC 9 banks, even when a rule appears in more than one subject.
function column(id, title, rows, explanation) {
  return {
    id,
    title,
    explanation,
    answers: rows.map(([key, indicator, answer, ...acceptedAnswers]) => ({
      id: `fl-ucc-review-${id}-${key}`,
      indicator,
      answer,
      acceptedAnswers,
    })),
  };
}

function drill({ id, title, reviewLevel, pages, prompt, columns, section, references, note }) {
  return {
    id: `fl-ucc-review-${id}`,
    title,
    reviewLevel,
    type: "sporcle-grid",
    clueLayout: "above",
    answerLayout: "stacked",
    answerMatching: "active",
    prompt,
    columns,
    sourceUrl: `https://www.flsenate.gov/Laws/Statutes/2026/${section}`,
    sourceLabel: `Fla. Stat. § ${section} (2026)`,
    courseSources: [
      `FL.Sandon.FLReview_UCC3and9.pdf — PDF ${pages.includes("–") ? "pp." : "p."} ${pages}.`,
      `Florida Statutes (2026) ${references}.`,
      note,
    ],
  };
}

export const floridaUccReviewQuestions = [
  drill({
    id: "negotiability", title: "Article 3 — Is the Note Negotiable?",
    reviewLevel: "core", pages: "1",
    prompt: "Check the six features of an ordinary promissory note when issued.",
    columns: [
      column("note", "Promise and Payment", [
        ["signer", "Who signs the writing as the person promising to pay?", "Maker", "the maker", "maker of the note"],
        ["condition", "“I’ll pay only if my house sells” fails because the promise must be ____.", "Unconditional", "unconditional promise"],
        ["amount", "Even if interest varies, the principal must be a ____ amount of money.", "Fixed", "certain", "fixed amount", "sum certain"],
      ]),
      column("terms", "Payee, Timing and Extra Duties", [
        ["payee", "The note generally must be payable to order or to whom?", "Bearer", "the bearer", "to bearer"],
        ["time", "If payment is not due on demand, it must be due at a ____.", "Definite time", "a definite time", "fixed time", "definite date"],
        ["extra", "A promise to paint the payee’s house adds an unauthorized ____ beyond paying money.", "Undertaking", "additional undertaking", "extra undertaking", "promise", "obligation"],
      ]),
    ],
    section: "673.1041", references: "§§ 673.1031(1), 673.1041(1)–(6), 673.1061, 673.1081",
    note: "For a draft, look for a signed order from the drawer. A qualifying check can omit order or bearer language. Certain extra terms are permitted, including a promise to protect collateral.",
  }),

  drill({
    id: "parties", title: "Article 3 — Notes, Drafts and Checks",
    reviewLevel: "standard", pages: "1",
    prompt: "Jo buys tools from Pat. Compare Jo’s promise to pay Pat with Jo’s personal check drawn on Bay Bank.",
    columns: [
      column("roles", "Two Ways to Pay", [
        ["cash", "Negotiable instruments let Jo pay without carrying what form of money?", "Cash", "currency", "physical cash"],
        ["note", "Jo gives Pat a signed promise to pay. What type of instrument is it?", "Note", "promissory note", "a promissory note"],
        ["two", "How many original party roles does the simple promise involve?", "Two", "2", "two parties", "two party", "2 parties"],
        ["draft", "A check is a type of instrument that orders payment. What is that broader category?", "Draft", "a draft"],
      ]),
      column("check", "Name the Roles on the Check", [
        ["three", "How many distinct roles appear on Jo’s personal check?", "Three", "3", "three parties", "three party", "3 parties"],
        ["jo", "Jo signs the order. What is Jo’s role?", "Drawer", "the drawer"],
        ["bank", "Bay Bank receives the order. What is the bank’s role?", "Drawee", "the drawee"],
        ["pat", "The check names Pat as the person to receive payment. What is Pat’s role?", "Payee", "the payee"],
      ]),
    ],
    section: "673.1031", references: "§§ 673.1031(1), 673.1041(5)–(7), 673.1101",
    note: "An ordinary check orders a bank to pay on demand. A cashier’s check illustrates why counting roles can differ from counting people. The same bank can act as drawer and drawee.",
  }),

  drill({
    id: "negotiation", title: "Article 3 — Passing the Paper",
    reviewLevel: "core", pages: "1",
    prompt: "A payee hands a paper instrument to a buyer to give the buyer enforcement rights. Decide what makes the buyer a holder.",
    columns: [
      column("transfer", "From Payee to Buyer", [
        ["purpose", "What Article 3 event has occurred even if the buyer has yet to become a holder?", "Transfer", "a transfer", "transfer of the instrument"],
        ["holder", "What is the term for passing possession in a way that makes the recipient a holder?", "Negotiation", "negotiation of the instrument"],
        ["bearer", "For bearer paper, what physical step alone can the payee take to make the buyer a holder?", "Delivery", "delivery alone", "possession", "transfer possession", "transfer of possession", "transfer of possession alone"],
        ["order", "A note is payable to the payee’s order. In addition to handing it over, what must the payee supply?", "Indorsement", "endorsement", "the payee’s indorsement", "the payee’s endorsement", "indorsement and delivery", "endorsement and delivery"],
        ["blank", "The payee signs the back without naming anyone. To whom is the instrument now payable?", "Bearer", "to bearer", "the bearer", "bearer paper"],
      ], "A note can be order paper and a check can be bearer paper. Look at the payee language and any indorsements."),
    ],
    section: "673.2011", references: "§§ 673.2011, 673.2031, 673.2051",
    note: "For order paper, an ordinary transfer by the holder requires indorsement and delivery to complete negotiation. A transfer without the indorsement can still convey enforcement rights. Section 673.2011(2) makes an exception for negotiation by a remitter.",
  }),

  drill({
    id: "enforcement", title: "Article 3 — Enforcement and Defenses",
    reviewLevel: "core", pages: "1–2",
    prompt: "A buyer takes a regular-looking note. Identify the protected status the buyer seeks and the defenses that can still defeat payment.",
    columns: [
      column("holder", "Qualifying for Protection", [
        ["hdc", "What does HDC stand for?", "Holder in due course", "a holder in due course"],
        ["value", "A gift alone fails the requirement that the holder take the note for ____.", "Value", "for value"],
        ["faith", "What standard combines honesty with commercially reasonable fair dealing?", "Good faith", "in good faith"],
        ["notice", "What must the holder lack concerning defects such as an unauthorized signature or alteration?", "Notice", "notice of infirmities", "notice of defects", "notice of any infirmities", "notice of the defect"],
      ]),
      column("defenses", "What Can the Maker Raise?", [
        ["personal", "Lack of consideration is ordinarily what class of defense against a holder without HDC rights?", "Personal", "personal defense", "personal defenses"],
        ["real", "What class of defenses can the maker assert even against an HDC?", "Real", "real defense", "real defenses"],
        ["fraud", "Deceit leaves the signer unaware of the document’s character and without a reasonable chance to learn it. Name the fraud.", "Fraud in the factum", "fraud in factum", "fraud in the execution", "fraud on the instrument", "factum"],
        ["duress", "For duress, incapacity or illegality to defeat an HDC, other law must make the obligation void or merely voidable?", "Void", "void ab initio", "null", "nullify", "nullified"],
      ]),
    ],
    section: "673.3051", references: "§§ 673.1031(1)(d), 673.3011, 673.3021, 673.3051",
    note: "A holder and certain nonholders can enforce without HDC status. For HDC status, check both the paper’s appearance and the holder’s notice of infirmities, including overdue payment or competing claims. Other real defenses include qualifying infancy and discharge in insolvency proceedings.",
  }),

  drill({
    id: "accord", title: "Article 3 — Settling a Disputed Bill",
    reviewLevel: "comprehensive", pages: "1–2",
    prompt: "A customer disputes a repair bill and sends a smaller check to settle it. Apply the ordinary discharge rule, assuming no exception.",
    columns: [
      column("settlement", "What Makes the Check Effective?", [
        ["claim", "The amount must be unliquidated or subject to a ____ dispute.", "Bona fide", "genuine", "good faith", "bona fide dispute"],
        ["tender", "What standard must the customer meet in tendering the check?", "Good faith", "in good faith"],
        ["message", "Give the workshop’s three-word check notation conveying that the entire bill is settled.", "Paid in full", "payment in full", "full satisfaction", "in full satisfaction"],
        ["visibility", "How noticeable must that statement be on the check or in an accompanying writing?", "Conspicuous", "conspicuously", "conspicuous statement"],
        ["payment", "Beyond receiving the check, what must the repair shop obtain?", "Payment", "payment of the check", "payment of the instrument", "payment on the check"],
      ], "This is accord and satisfaction. The words can vary. An uncashed check sitting on the counter does not discharge the bill."),
    ],
    section: "673.3111", references: "§ 673.3111(1)–(4)",
    note: "Check for a designated address for disputed debts, timely tender of repayment within 90 days where available, and actual knowledge of the settlement condition before collection. Each can affect the outcome.",
  }),

  drill({
    id: "attachment", title: "Article 9 — Creating an Enforceable Interest",
    reviewLevel: "core", pages: "2",
    prompt: "A lender wants a claim against a bakery’s ovens. Identify the bargain and the steps that make the claim enforceable against the bakery.",
    columns: [
      column("bargain", "What the Parties Create", [
        ["agreement", "What does the UCC call the parties’ actual bargain, inferred from words or conduct?", "Agreement", "an agreement"],
        ["contract", "What does the UCC call the resulting legal obligation?", "Contract", "a contract"],
        ["interest", "What interest in personal property or fixtures secures payment or performance?", "Security interest", "a security interest", "SI"],
      ]),
      column("attach", "The Signed Document", [
        ["event", "Unless expressly postponed, what occurs when the interest becomes enforceable against the debtor?", "Attachment", "attaches", "the security interest attaches"],
        ["value", "What must be given, for example by advancing the loan?", "Value", "give value", "value given"],
        ["rights", "The debtor must have ____ in the ovens or the power to transfer those interests to the lender.", "Rights", "rights in the collateral", "rights in the ovens"],
        ["record", "What document does the debtor sign to grant the interest and describe the ovens?", "Security agreement", "a security agreement", "signed security agreement", "authenticated security agreement"],
      ]),
    ],
    section: "679.2031", references: "§§ 671.201(3), (13), (40), 679.2031(1)–(2)",
    note: "Florida’s statute now says the debtor signs the security agreement. Depending on the collateral, possession, delivery, control or a combination under the agreement can satisfy the formality instead.",
  }),

  drill({
    id: "collateral", title: "Article 9 — What Does the Lender Reach?",
    reviewLevel: "standard", pages: "2–3",
    prompt: "A bakery pledges inventory. Track the lender’s interest as the bakery buys flour, mixes dough and sells bread.",
    columns: [
      column("bakery", "Changing Inventory", [
        ["future", "What kind of property clause expressly covers inventory the bakery will acquire in the future?", "After-acquired property", "after acquired", "after acquired property clause", "after acquired collateral"],
        ["mix", "Flour loses its identity when physically combined with other ingredients. What does Article 9 call goods mixed this way?", "Commingled goods", "commingled", "commingling"],
        ["product", "Once the flour loses its separate identity, the interest attaches to the resulting ____ or mass.", "Product", "product or mass", "the resulting product or mass", "dough", "the dough"],
        ["proceeds", "The bakery sells the finished bread. The interest automatically attaches to what traceable returns from the sale?", "Identifiable proceeds", "the identifiable proceeds", "identifiable cash proceeds", "traceable proceeds"],
        ["perfect", "If the interest in the bread was perfected, what is the initial status of the interest in those returns?", "Perfected", "automatically perfected", "temporarily perfected"],
      ], "Mixing goods can shift the interest to the resulting mass. With sale proceeds, the key is whether the lender can identify what came from the collateral."),
    ],
    section: "679.3151", references: "§§ 679.2041, 679.3151, 679.336",
    note: "After-acquired clauses have limits for consumer goods and commercial tort claims. Perfection in proceeds generally lapses on day 21 unless a continuation rule applies, such as the rule for identifiable cash proceeds.",
  }),

  drill({
    id: "perfection", title: "Article 9 — Filing and Collateral Descriptions",
    reviewLevel: "core", pages: "2–3",
    prompt: "A lender has an attached interest in business equipment. Compare the public filing with the document the borrower signed.",
    columns: [
      column("filing", "The Public Record", [
        ["purpose", "What does a filing give later creditors about a possible claim on the property?", "Notice", "public notice", "notice of a security interest", "notice of the security interest"],
        ["debtor", "Whose name identifies the person who pledged the equipment?", "Debtor", "debtor’s", "the debtor", "debtor’s name", "name of the debtor"],
        ["creditor", "The filing must also name the ____ or its representative.", "Secured party", "the secured party", "secured party’s name", "lender"],
        ["assets", "What must the filing indicate in addition to those names?", "Collateral", "the collateral", "collateral covered", "indication of collateral", "description of collateral"],
      ]),
      column("scope", "Choose the Right Document or Method", [
        ["broad", "Which document can use “all assets” as its entire indication of covered property?", "Financing statement", "a financing statement", "UCC-1", "UCC1", "UCC-1 financing statement"],
        ["specific", "Which document must reasonably identify the property, for example as “all equipment”?", "Security agreement", "the security agreement", "signed security agreement"],
        ["step", "For this ordinary equipment loan, what status results once the interest attaches and the lender files properly?", "Perfection", "perfected", "a perfected security interest", "perfected security interest"],
        ["possession", "What method of perfection does a lender use when it physically holds the untitled equipment?", "Possession", "by possession", "taking possession", "physical possession"],
      ]),
    ],
    section: "679.5021", references: "§§ 679.1081, 679.3081, 679.3101, 679.3131, 679.3152, 679.5021, 679.5041",
    note: "A broad filing cannot expand the grant. Possession works for ordinary goods, instruments, negotiable tangible documents and tangible money. Special rules govern titled goods and chattel paper.",
  }),

  drill({
    id: "priority", title: "Article 9 — Which Creditor Wins?",
    reviewLevel: "core", pages: "2–3",
    prompt: "Rank competing interests in the same machine. Assume continuous filings or perfection and apply the general rules unless a purchase-money rule applies.",
    columns: [
      column("priority", "Ordinary Competition", [
        ["perfected", "Both interests are perfected. Priority dates from the earlier of which two events?", "First to file or perfect", "first to perfect or file", "filing or perfection", "perfection or filing", "filing and perfection", "perfection and filing", "filing or perfecting", "file or perfect", "first to file or perfect rule"],
        ["one", "A perfected security interest generally outranks a competing ____ security interest.", "Unperfected", "unperfected security interest", "unperfected interest"],
        ["neither", "Neither interest is perfected. The winner is the one that does what first?", "Attaches", "attach", "attachment", "first to attach", "attaches first", "first attachment"],
      ], "An earlier filing can set priority even if the other creditor perfected first. Preserve that date by avoiding a gap in both filing and perfection."),
      column("pmsi", "Financing the Purchase", [
        ["name", "The seller retains an interest in the machine for its unpaid price. Spell out PMSI.", "Purchase-money security interest", "a purchase money security interest"],
        ["seller", "The seller and an enabling lender both qualify for special PMSI priority. Whose claim to the machine wins?", "Seller", "the seller", "seller’s PMSI", "seller PMSI", "price seller", "seller’s price claim"],
        ["lenders", "Two enabling lenders qualify instead. Does the first one to perfect always win?", "No"],
      ], "A qualifying seller’s price claim takes priority over a qualifying enabling loan. Other conflicts between qualifying PMSIs go back to the general priority rules."),
    ],
    section: "679.322", references: "§§ 679.1031, 679.322(1), 679.324(1), (7)",
    note: "Perfection alone does not guarantee priority over everyone. The workshop’s filing and PMSI shortcuts omit earlier perfection, earlier effective filing and the special seller rule.",
  }),

  drill({
    id: "default", title: "Article 9 — Repossession and Sale",
    reviewLevel: "standard", pages: "3",
    prompt: "A shop misses a payment that triggers default under its loan. Separate the rules for recovering the equipment from the rules for selling it.",
    columns: [
      column("recovery", "Recovering the Equipment", [
        ["possession", "After default, the lender may take ____ of the equipment before deciding whether to sell it.", "Possession", "possession of the collateral", "possession of the equipment", "repossession"],
        ["notice", "Does § 679.609 itself require advance notice before peaceful self-help?", "No", "no notice", "no advance notice"],
        ["peace", "What must a lender avoid if it proceeds without a court order?", "Breach of the peace", "a breach of the peace", "breach of peace", "breaching the peace"],
        ["writ", "What Florida writ lets the lender seek judicial recovery of wrongfully detained equipment?", "Replevin", "writ of replevin", "a writ of replevin"],
      ]),
      column("sale", "Disposing of the Equipment", [
        ["methods", "Article 9 allows a lender to sell, lease, ____ or otherwise dispose of collateral.", "License", "licensing", "license it", "licence"],
        ["standard", "What must every aspect of a disposition be, including its time, place and method?", "Commercially reasonable", "commercial reasonableness", "commercial reasonability"],
        ["notice", "Absent an exception or waiver, the lender generally must send the debtor a reasonable signed ____ of disposition.", "Notification", "notice", "reasonable notice", "signed notification", "reasonable signed notification"],
      ]),
    ],
    section: "679.609", references: "§§ 78.01, 679.609–679.612, 679.624",
    note: "Check the agreement and any other applicable law before repossession. The later sale has its own notice rules. They generally cover the debtor, any secondary obligor and, for nonconsumer goods, certain other claimants.",
  }),

  drill({
    id: "remedies", title: "Article 9 — Keeping, Selling or Redeeming",
    reviewLevel: "standard", pages: "3–4",
    prompt: "Compare three possible outcomes after default. For the sale, assume an ordinary secured loan and a compliant disposition.",
    columns: [
      column("balance", "Acceptance or Sale", [
        ["consumer", "In a consumer transaction, acceptance of collateral can satisfy how much of the secured debt?", "Full satisfaction only", "full", "all", "all of it", "entire debt", "the entire debt", "full satisfaction", "in full", "100%"],
        ["consent", "Whose consent is required for acceptance?", "Debtor", "the debtor", "debtor’s", "debtor’s consent"],
        ["surplus", "After all required distributions, who generally gets the surplus from a sale?", "Debtor", "the debtor", "owner", "owner of the collateral"],
        ["deficiency", "If someone pledged property for another’s debt without promising payment, which party generally owes a deficiency?", "Obligor", "the obligor", "borrower", "the borrower", "primary obligor"],
      ], "A nonconsumer debtor can agree to partial satisfaction in a signed record after default. Acceptance also requires compliance with the proposal, objection and other statutory safeguards."),
      column("redeem", "Getting the Property Back", [
        ["right", "What right lets the debtor recover collateral by tendering the required amount?", "Redemption", "right of redemption", "right to redeem", "redeem"],
        ["amount", "Must the tender cover just missed installments or all secured obligations?", "All secured obligations", "all obligations", "all", "all obligations secured by the collateral", "full debt", "entire debt", "full payoff"],
        ["costs", "In addition to any allowable attorney’s fees, what costs must the tender cover?", "Reasonable expenses", "expenses", "reasonable costs", "reasonable expenses and attorney’s fees"],
        ["cutoff", "The lender contracts to sell the collateral, but the buyer has yet to pay. Is statutory redemption still available?", "No", "too late"],
      ], "Repossession alone leaves time to redeem. Collection, disposition, a contract for disposition or acceptance cuts off that right."),
    ],
    section: "679.623", references: "§§ 679.615(1), (4), 679.620–679.623",
    note: "A secondary obligor, another secured party or a lienholder can also redeem. Distinguish the owner of the collateral from the person responsible for paying the debt.",
  }),

  drill({
    id: "mixed", title: "Articles 3 & 9 — The Financed Espresso Machine",
    reviewLevel: "comprehensive", pages: "1–4",
    prompt: "A café buys a machine on credit. It gives the seller a negotiable note payable to the seller’s order and signs a separate agreement pledging the machine for its price. The seller later hands the note to a bank.",
    columns: [
      column("cafe-note", "Who Can Enforce the Note?", [
        ["signer", "What is the café’s role on the paper?", "Maker", "the maker"],
        ["missing", "The seller hands it over without signing anywhere. What is missing for negotiation to the bank?", "Indorsement", "endorsement", "seller’s indorsement", "seller’s endorsement"],
        ["holder", "Assume proper negotiation instead. Does a bank that takes with notice of an existing defense qualify on its own as an HDC?", "No"],
      ], "A transferee can receive enforcement rights without becoming a holder. Notice of a defense prevents the bank from qualifying on its own for HDC protection."),
      column("cafe-machine", "What Secures Payment?", [
        ["type", "At the sale, what special interest does the seller have in the machine for its unpaid price?", "PMSI", "purchase money security interest", "seller’s PMSI"],
        ["rank", "The seller perfects 10 days after delivery, before transferring the note. Who has priority in the machine, the seller or an earlier blanket lender?", "Seller", "the seller", "seller’s PMSI", "PMSI holder"],
        ["recover", "After a later default, a peaceful repossession occurs. Assuming no waiver or further action, what right can the café still exercise to recover the machine?", "Redemption", "redeem", "right of redemption", "right to redeem", "redeem the machine"],
      ], "For this equipment, perfection when the café takes possession or within 20 days afterward qualifies the seller for purchase-money priority."),
    ],
    section: "679.324", references: "§§ 673.1031, 673.2011, 673.2031, 673.3021, 679.1031, 679.324(1), 679.623",
    note: "This practice problem combines the workshop topics. Analyze the right to collect on the note separately from priority in the machine.",
  }),
];

export const floridaUccReviewLevels = Object.freeze(Object.fromEntries(
  floridaUccReviewQuestions.map(({ id, reviewLevel }) => [id, reviewLevel]),
));
