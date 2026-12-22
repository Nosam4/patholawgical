import { column, drill } from "./securedTransactionsDrills.js";

export const defaultDrills = [
  drill("repossession", "Default and Repossession", "standard", "38–39",
    "A print shop lets its equipment insurance lapse. Identify when its lender can act and how it can recover the presses.", [
      column("default-trigger", "Enforcing the Loan", [
        ["terms", "Which collateral contract should the lender check for an insurance covenant and events of default?", "Security agreement", "the security agreement", "security contract",
          { explanation: "Read the loan terms and applicable contract law. A lapse triggers default if those terms make it one and any applicable cure period has run." }],
        ["enforceable", "What makes the security interest enforceable against the shop even if the lender never filed?", "Attachment", "it attached", "the security interest attached"],
        ["rights", "The lender may seek a judgment on the debt while pursuing the collateral. What term describes these remedies?", "Cumulative", "cumulative remedies", "cumulative rights"],
      ]),
      column("default-possession", "Recovering Equipment", [
        ["court", "Name the court action to recover possession of the presses.", "Replevin", "action for replevin", "writ of replevin", "replevin action", "an action for replevin"],
        ["peace", "What restriction on self-help would forcing a way past the shop owner violate?", "No breach of the peace", "breach of the peace", "breach of peace", "without breach of the peace", "no breach of peace", "cannot breach the peace"],
        ["disable", "If lawful access is available, what may the lender do to a heavy press on site instead of moving it?", "Render it unusable", "render unusable", "unusable", "disable", "disable it", "disable the press", "render the equipment unusable",
          { explanation: "The lender may also conduct a commercially reasonable disposition on the premises. The peace requirement still applies to self-help." }],
      ]),
    ], "679.609", "§§ 679.2031, 679.601–679.603, 679.609–679.610",
    "Seeking a judgment does not require giving up rights in the collateral. The creditor can pursue both remedies but can collect the debt only once. See Beach Community Bank v. Disposal Services, LLC (Fla. 1st DCA 2016)."),

  drill("disposition", "Commercially Reasonable Disposition", "standard", "39–40",
    "Assess the sale of repossessed equipment and decide when the secured party may buy it.", [
      column("disposition-standard", "Evaluating the Sale", [
        ["scope", "What standard applies to the method, timing, place and other terms of the sale?", "Commercial reasonableness", "commercially reasonable", "commercially reasonable manner"],
        ["price", "A rival later offers more. Does that fact alone establish a violation?", "No", "no it does not", "no price alone is insufficient",
          { explanation: "A better price at a different time or through another method alone does not decide whether the lender met the standard." }],
        ["dealers", "Outside a recognized market, whose reasonable commercial practices provide a statutory safe harbor?", "Dealers in that type of property", "dealers", "equipment dealers", "dealers in that type of collateral", "dealers in similar goods",
          { explanation: "A sale in the usual way on a recognized market or at its current price also qualifies. Other methods can be reasonable on the facts." }],
      ]),
      column("disposition-purchase", "When the Lender Bids", [
        ["auction", "Which type of sale lets the lender bid on a custom press even without market quotations?", "Public disposition", "public", "public sale", "public auction"],
        ["market", "One route to buying privately is that goods of this kind customarily sell on what kind of market?", "Recognized market", "a recognized market"],
        ["quotes", "Alternatively, what widely distributed pricing information permits a private purchase?", "Standard price quotations", "standard price quotes", "widely distributed standard price quotations", "widely distributed standard price quotes", "standard quotations"],
      ]),
    ], "679.610", "§§ 679.610, 679.627",
    "A lender can also lease or license the collateral. The private purchase exceptions depend on the kind of property. Setting a fixed asking price alone does not qualify."),

  drill("disposition-notice", "Notice Before Disposition", "standard", "40–41",
    "Check a lender’s signed notice of sale. Apply Florida law except where a clue asks for the model UCC rule.", [
      column("notice-recipients", "Recipients and Timing", [
        ["guarantor", "Along with the debtor, what category of obligor must ordinarily receive notice, as illustrated by a guarantor?", "Secondary obligor", "secondary", "any secondary obligor"],
        ["goods", "Which category of household collateral exempts the lender from the additional notice list for qualifying lienholders and claimants?", "Consumer goods", "consumer good",
          { explanation: "For other collateral, check timely signed claims and the interests qualifying under § 679.611(3)(c), including certain filing and title records measured ten days before the notification date." }],
        ["exception", "Fresh fish about to spoil fall within which exception to notice?", "Perishable collateral", "perishable", "perishables", "perishable goods",
          { explanation: "Notice is also excused for collateral likely to lose value rapidly or of a kind customarily sold on a recognized market." }],
        ["time", "Florida safe harbor for a notice sent after default. How many days before the earliest stated disposition time suffice?", "10 days", "10", "ten", "ten days", "at least 10 days", "at least ten days",
          { explanation: "A shorter interval raises a factual question about reasonable timing. The debtor or secondary obligor can waive notice by an agreement made and signed after default." }],
        ["model", "Which transactions does model UCC § 9-612(b) exclude from this timing safe harbor?", "Consumer transactions", "consumer", "consumer deals",
          { explanation: "Florida § 679.612(2) extends the safe harbor to consumer transactions as well." }],
      ]),
      column("notice-content", "Sale Details", [
        ["public", "A public sale notice identifies the parties, collateral and method. What two details let a bidder attend?", "Time and place", "time and location", "when and where", "date time and place", "date time and location",
          { explanation: "For a private sale, state the time after which the lender may sell." }],
        ["debt", "The notice states any charge for obtaining what statement of unpaid debt?", "An accounting", "accounting", "accounting of unpaid indebtedness", "an accounting of the unpaid indebtedness"],
        ["shortfall", "In a consumer-goods transaction, the notice must describe any liability for what shortfall?", "Deficiency", "a deficiency", "deficiency liability"],
        ["contact", "What contact detail must let the recipient obtain the redemption amount in a consumer-goods transaction?", "Telephone number", "phone", "phone number", "telephone", "a telephone number",
          { explanation: "The notice must also give a phone number or mailing address for further information about the disposition and debt." }],
      ]),
    ], "679.612", "§§ 679.611–679.614, 679.624",
    "Compare model UCC § 9-612(b) with Florida § 679.612(2). The timing safe harbor and the extra notice recipients turn on different criteria."),

  drill("disposition-proceeds", "Who Gets the Sale Proceeds?", "core", "41",
    "Bank sells a machine for $12,000 in a compliant cash sale and reasonably spends $500 on recovery and sale. Apex ranks first, Bank second and Cedar third. All hold ordinary loan security interests. Cedar meets all requirements for payment.", [
      column("sale-order", "Apply the Cash", [
        ["costs", "What must Bank reimburse itself for before applying cash to the loans?", "Reasonable expenses", "expenses", "costs", "reasonable costs", "sale expenses", "repossession and sale expenses", "reasonable sale expenses", "reasonable expenses of sale", "recovery and sale expenses"],
        ["foreclosing", "Which lender receives the first payment toward a loan?", "Bank", "the bank", "foreclosing secured party", "foreclosing creditor", "foreclosing lender"],
        ["junior", "What must Bank receive from Cedar before distribution is complete?", "Signed demand for proceeds", "signed demand", "a signed demand", "signed demand for payment", "a signed demand for proceeds", "authenticated demand",
          { explanation: "If Bank asks, Cedar must also give reasonable proof of its interest and agree to indemnify Bank on reasonable terms." }],
        ["amount", "Bank is owed $8,000 and Cedar $2,000. How many dollars remain after the required payments?", "$1,500", "1500", "1500 dollars", "1,500 dollars", "one thousand five hundred", "fifteen hundred",
          { explanation: "Subtract $500 in expenses, $8,000 for Bank and $2,000 for Cedar from the $12,000 sale price." }],
      ]),
      column("sale-balance", "After the Sale", [
        ["surplus", "Which statutory party gets the surplus as owner of the machine?", "Debtor", "the debtor"],
        ["senior", "Whose lien still encumbers the machine in the buyer’s hands?", "Apex", "Apex's", "Apex's lien", "senior creditor", "senior lender", "senior secured party",
          { explanation: "Bank’s disposition discharges its interest and Cedar’s junior interest. The buyer takes subject to Apex’s senior interest." }],
        ["deficiency", "If proceeds instead fall short and a different person promised to pay, which statutory party generally owes the deficiency?", "Obligor", "the obligor", "primary obligor", "borrower", "the borrower"],
      ]),
    ], "679.615", "§§ 679.615, 679.617",
    "The example assumes good faith, no knowledge that receipt infringes a senior party’s rights, no consignor, and an unrelated buyer. The lender conducting the sale pays its own secured debt before qualifying junior claims."),

  drill("strict-foreclosure", "Acceptance of Collateral", "standard", "41–42",
    "The lender proposes to keep collateral in satisfaction of debt. Distinguish the debtor’s consent from objections by other parties.", [
      column("acceptance-consent", "Consent After Default", [
        ["term", "What is the customary name for this alternative to selling collateral?", "Strict foreclosure", "strict foreclosure of collateral"],
        ["consumer", "In a consumer transaction, how much of the obligation must acceptance satisfy?", "Full obligation", "all", "full", "in full", "full satisfaction", "entire debt", "the entire debt", "100 percent", "100",
          { explanation: "For consumer goods the debtor must also be out of possession when consenting, and any mandatory disposition requirement must be satisfied or validly waived." }],
        ["partial", "In a business loan, what form must the debtor’s agreement to partial satisfaction take after default?", "Signed record", "a signed record", "authenticated record", "signed agreement", "signed writing", "record signed after default", "signed record after default",
          { explanation: "Silence cannot supply consent to partial satisfaction. A proposal for partial satisfaction also goes to any secondary obligor." }],
      ]),
      column("acceptance-objections", "Full Satisfaction by Silence", [
        ["model", "Model UCC § 9-620(c). How many days from sending a qualifying proposal for the debtor’s objection to reach the lender?", "20 days", "20", "twenty", "twenty days", "within 20 days", "within twenty days"],
        ["florida", "Florida § 679.620(3). What period applies to that same debtor objection?", "30 days", "30", "thirty", "thirty days", "within 30 days", "within thirty days",
          { explanation: "In a consumer transaction, the Florida proposal must warn that silence during this period will count as acceptance." }],
        ["junior", "A Florida lender sends the proposal to a qualifying junior creditor under § 679.621. How long from sending for that creditor’s signed objection to arrive?", "20 days", "20", "twenty", "twenty days", "within 20 days", "within twenty days",
          { explanation: "A timely objection from an eligible party prevents acceptance even when the debtor consents." }],
      ]),
    ], "679.620", "§§ 679.620–679.622",
    "The handout uses model UCC § 9-620(c). Under both rules, silence can supply consent only to a post-default proposal for full satisfaction that is unconditional or conditioned solely on preserving or maintaining collateral outside the lender’s possession."),

  drill("mandatory-disposition-redemption", "Mandatory Disposition and Redemption", "standard", "42",
    "Apply the consumer-goods disposition rule and decide whether someone can still reclaim collateral.", [
      column("mandatory-disposition", "Repossessed Consumer Goods", [
        ["threshold", "What percentage paid triggers compulsory disposition absent waiver?", "60%", "60 percent", "sixty percent", "sixty", "at least 60 percent", "at least 60%"],
        ["pmsi", "For a purchase-money interest, apply that percentage to which price?", "Cash price", "the cash price", "cash purchase price", "cash"],
        ["other", "For a non-purchase-money interest, which part of the secured obligation supplies the base?", "Principal amount", "principal", "the principal", "principal amount of the obligation"],
        ["deadline", "Without a waiver or extension, how soon after taking possession must the lender dispose of the goods?", "90 days", "90", "ninety", "ninety days", "within 90 days", "within ninety days",
          { explanation: "The debtor can waive compulsory disposition by an agreement made and signed after default. Extending the period requires such an agreement by the debtor and all secondary obligors." }],
      ]),
      column("redemption", "Reclaiming Collateral", [
        ["tender", "Besides allowable expenses and fees, what must the redeeming party tender on an accelerated loan?", "Entire secured debt", "full debt", "entire debt", "full amount", "full balance", "the entire secured debt", "full secured debt", "all secured obligations", "all obligations secured by the collateral",
          { explanation: "The debtor, a secondary obligor, another secured party or a lienholder may redeem. Tender must cover all secured obligations plus reasonable expenses and any applicable permitted attorney’s fees." }],
        ["contract", "A lender signs a binding sale contract but has yet to deliver the goods. Is redemption still timely?", "No", "too late", "no it is too late",
          { explanation: "Redemption ends upon collection, disposition, a contract for disposition or effective acceptance in satisfaction of debt, whichever comes first." }],
        ["waiver", "Outside consumer-goods transactions, when may a debtor first enter and sign an agreement waiving redemption?", "After default", "post default", "after a default", "only after default",
          { explanation: "Florida §§ 679.602 and 679.624 do not authorize a debtor or secondary obligor to waive redemption in a consumer-goods transaction, even after default." }],
      ]),
    ], "679.623", "§§ 679.602, 679.615, 679.620, 679.623–679.624",
    "The statutory payment base depends on purchase-money status. Redemption can end before the actual sale."),

  drill("special-enforcement", "Removal and Collection Rights", "comprehensive", "42–43",
    "Determine what the secured party may remove or collect after default and who bears the resulting costs.", [
      column("removal-rights", "Fixtures and Accessions", [
        ["rank", "What must a fixture lender have over every real property owner and encumbrancer to remove the fixture under Article 9?", "Priority", "first priority", "priority over all", "superior priority",
          { explanation: "Florida also requires reasonable notice of intended removal to those entitled to reimbursement. For an accession, check priority against everyone with an interest in the whole." }],
        ["damage", "Removing a fixture cracks a nondebtor landlord’s wall. What cost must the lender promptly reimburse?", "Repair of physical damage", "physical damage", "repair", "repair costs", "cost of repair", "cost to repair the wall", "physical injury", "cost of repairing physical damage"],
        ["value", "Must the lender also reimburse the decline in value caused solely by the fixture’s absence?", "No", "no diminution in value", "no loss in value"],
      ]),
      column("account-collection", "A Pledged Invoice", [
        ["payee", "A vendor assigns its business invoice to a bank. The customer receives effective signed notice directing payment. Whom should it pay?", "Bank", "the bank", "assignee", "the assignee", "secured party", "the secured party"],
        ["proof", "What must the bank furnish within a reasonable time if the customer asks it to verify the transfer?", "Reasonable proof of assignment", "proof", "proof of assignment", "reasonable proof", "proof of the assignment",
          { explanation: "Without timely proof on request, the customer generally can still discharge the invoice by paying the vendor." }],
        ["defense", "Absent an enforceable waiver, may the customer assert the vendor’s breach of that same contract against the bank?", "Yes", "yes it can",
          { explanation: "Defenses from the same transaction generally remain available. Other claims and defenses generally must accrue before the customer receives signed notice of assignment." }],
        ["sale", "If the bank instead bought the accounts outright, which ordinary loan rules on excess collections and shortfalls fall away?", "Surplus and deficiency", "surplus and deficiency rules", "deficiency and surplus", "surplus or deficiency", "deficiency and surplus rules",
          { explanation: "The same statutory exception applies to outright sales of chattel paper, payment intangibles and promissory notes." }],
      ]),
    ], "679.607", "§§ 679.335, 679.4041, 679.4061, 679.604, 679.607–679.608",
    "A lender may exercise collection rights earlier by agreement. Effective notice must identify the assigned payment rights and direct payment to the assignee."),

  drill("enforcement-violations", "Improper Enforcement and Deficiencies", "comprehensive", "43",
    "Apply Florida remedies when a lender mishandles collateral. Assume a sale to an unrelated third party.", [
      column("enforcement-relief", "Relief for Misconduct", [
        ["halt", "What equitable order can stop a threatened sale that violates Article 9?", "Injunction", "an injunction", "injunctive relief", "restraining order"],
        ["loss", "What damages can compensate a proven loss caused by the violation, such as higher financing costs?", "Actual damages", "actual", "compensatory damages", "compensatory",
          { explanation: "Section 679.625 limits overlapping recovery when a deficiency has already been reduced or eliminated for the same enforcement failure." }],
        ["minimum", "What type of collateral triggers the special Part VI minimum recovery for an eligible debtor or secondary obligor?", "Consumer goods", "consumer good"],
        ["tort", "A lender seizes the wrong machine and wrongfully deprives its owner of possession. What tort might apply?", "Conversion", "tort of conversion",
          { explanation: "The claimant needs a right to possession. A procedural defect alone does not establish conversion. See Westlake Flooring Co. v. Miami Motorsports, LLC (Fla. 4th DCA 2025)." }],
      ]),
      column("deficiency-challenge", "When the Debtor Challenges a Sale", [
        ["burden", "The debtor disputes compliance in a deficiency action. Who must now establish compliance?", "Secured party", "the secured party", "secured creditor", "creditor", "the creditor", "lender", "the lender"],
        ["presumption", "Without proof of compliance, what rule initially treats a proper sale as sufficient to cover the debt and allowable costs?", "Rebuttable presumption", "rebuttable presumption rule", "rebuttable presumption of no deficiency",
          { explanation: "The lender can prove a lower amount. Florida applies this rule to consumer transactions too. Model UCC § 9-626(b) leaves the consumer rule to courts." }],
        ["cap", "Debt and allowable costs total $9,000. Actual proceeds were $5,000. The lender proves a proper sale would have brought $7,000. What is the maximum deficiency in dollars?", "$2,000", "2000", "2000 dollars", "2,000 dollars", "two thousand", "two thousand dollars",
          { explanation: "Credit the greater of actual proceeds and proven proceeds from a complying sale. The $7,000 credit leaves $2,000." }],
      ]),
    ], "679.626", "§§ 679.625–679.628",
    "Florida § 679.626 covers consumer and nonconsumer deficiency disputes. The handout’s discussion of varying consumer outcomes concerns other jurisdictions under model UCC § 9-626."),
];
