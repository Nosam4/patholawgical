import { column, drill } from "./securedTransactionsDrills.js";

export const scopeDrills = [
  drill("parties-and-scope", "Who Owes and Who Owns?", "core", "1–4",
    "Nia borrows from Lake Bank. Her uncle pledges his own camera to secure the loan without promising to pay. Name each Article 9 role.", [
      column("loan-roles", "One Loan, Three People", [
        ["bank", "Lake Bank holds the interest in the camera.", "Secured party", "secured creditor"],
        ["borrower", "Nia alone owes the loan payments.", "Obligor", "primary obligor"],
        ["owner", "Her uncle owns the pledged property.", "Debtor", "third party debtor", "accommodation debtor",
          { explanation: "The owner who pledges property can be a debtor even when someone else alone owes the debt." }],
      ]),
      column("loan-terms", "What the Bank Receives", [
        ["property", "What do we call the camera in this transaction?", "Collateral"],
        ["interest", "The bank's property right securing payment or performance", "Security interest", "SI"],
        ["agreement", "The agreement that grants this right", "Security agreement"],
        ["title", "Suppose a seller delivers goods on credit but reserves title until paid. What does the seller retain under the UCC?", "Security interest", "a security interest", "SI", "PMSI", "purchase money security interest"],
      ]),
    ], "679.1021", "§§ 671.201(40), 672.401, 679.1021, 679.1091",
    "Article 9 generally covers a contractual security interest in personal property or fixtures, whatever label the parties choose. A borrower pledging her own property usually fills both debtor and obligor roles."),

  drill("scope-boundaries", "Which Transactions Count?", "standard", "2–4, 6–7",
    "Test Article 9 coverage even where no one calls the deal a secured loan. Assume no special exclusion unless stated.", [
      column("scope-boundaries", "Inside or Outside Article 9?", [
        ["land", "Does Article 9 ordinarily govern the creation of a mortgage solely on land?", "No", "outside"],
        ["fixtures", "What goods are so connected to real estate that real property law recognizes an interest in them?", "Fixtures"],
        ["farm", "A statute gives a farm supplier a qualifying nonpossessory lien on the customer's crops. What kind of lien is this?", "Agricultural lien", "ag lien"],
        ["sale", "Does Article 9 generally cover outright sales of accounts, chattel paper, payment intangibles and promissory notes?", "Yes", "inside"],
        ["buyer", "In a covered sale of accounts, which party has the secured party's role?", "Buyer", "purchaser", "buyer of accounts", "assignee"],
        ["seller", "Which party has the debtor's role in that sale?", "Seller", "seller of accounts", "assignor"],
        ["collection", "Does an assignment of those accounts solely for collection fall within the general sales rule?", "No", "outside",
          { explanation: "An assignment for collection only and a sale as part of selling the business that generated the receivables are excluded." }],
      ]),
    ], "679.1091", "§§ 671.201(40), 679.1021, 679.1091",
    "A statutory agricultural lien and a consensual security interest in farm products can both fall within Article 9. They arise in different ways."),
];

export const classificationDrills = [
  drill("payment-rights", "Four Rights to Payment", "core", "4, 6–7",
    "A music store pledges its rights to collect money. Classify each asset as precisely as possible.", [
      column("payment-rights", "What Secures the Store's Loan?", [
        ["account", "An unpaid invoice for tuning a piano, with no note or lien", "Account", "account receivable", "accounts receivable"],
        ["paper", "A sale contract records both the installment debt and a security interest in the piano sold", "Chattel paper"],
        ["instrument", "A customer's unsecured negotiable promissory note, classified under Article 9", "Instrument", "negotiable instrument"],
        ["intangible", "A right to repayment of an ordinary unsecured cash loan with no note or other instrument", "Payment intangible",
          { explanation: "An ordinary cash loan falls outside the account definition. A payment intangible is a general intangible whose principal obligation is monetary." }],
        ["payer", "Article 9 name for the tuning customer who owes the invoice", "Account debtor"],
        ["lease", "A recorded right to rent under a written lease principally for the use of a specific piano", "Chattel paper"],
      ]),
    ], "679.1021", "§ 679.1021(1)",
    "For chattel paper, look for a recorded payment right tied to specific goods through a qualifying security interest or lease. A negotiable note's maker is excluded from the account-debtor definition."),

  drill("other-collateral", "Bank Accounts, Documents and Intangibles", "standard", "7–8",
    "Classify each asset of a commercial borrower. Use the Article 9 category for the asset itself.", [
      column("other-collateral", "What Does the Borrower Hold?", [
        ["deposit", "A business checking balance at a bank", "Deposit account", "bank deposit account"],
        ["document", "A warehouse receipt qualifying as a document of title for stored goods", "Document", "document of title"],
        ["bailee", "What do we call the warehouse operator holding the goods for delivery under the receipt?", "Bailee"],
        ["investment", "A portfolio of corporate shares and bonds", "Investment property"],
        ["tort", "An LLC's tort claim for damage to its delivery van", "Commercial tort claim"],
        ["credit", "A beneficiary's right to payment under a letter of credit, distinct from the right to demand payment", "Letter-of-credit right", "LOC right"],
        ["general", "Residual category covering a trademark or standalone software", "General intangible"],
      ]),
    ], "679.1021", "§§ 677.102, 679.1021, 679.1091(4)",
    "For an individual, a commercial tort claim must arise in the person's business or profession and exclude personal injury or death damages. A bank balance is distinct from a trade account."),
];

export const attachmentDrills = [
  drill("attachment-timing", "When Does Attachment Occur?", "core", "8–11, 14, 17",
    "A shop signs a grant covering after-acquired presses on May 1. The bank first commits to extend credit on May 3. The shop first obtains rights in the press on May 8. No one postpones attachment.", [
      column("attachment-timing", "Follow the Dates", [
        ["value", "On which date does the bank give value, even if the shop has yet to draw on the credit?", "May 3", "May 3rd", "3", "3rd", "5/3"],
        ["attach", "On which date does the security interest attach?", "May 8", "May 8th", "8", "8th", "5/8"],
        ["early", "Would a proper financing statement filed April 30 by itself give the bank an enforceable interest that day?", "No"],
      ]),
      column("attachment-variants", "Change One Fact", [
        ["debt", "Would taking security for a preexisting debt also satisfy value?", "Yes"],
        ["thief", "Could a thief with bare possession and no transfer power grant an enforceable interest in the press?", "No"],
        ["title", "What kind of defective title can support a transfer of good title to a good-faith purchaser for value?", "Voidable title", "voidable"],
      ]),
    ], "679.2031", "§§ 671.211, 672.403, 679.2031, 679.2041, 679.3081, 679.5021(4)",
    "Absent express postponement, attachment occurs when the last requirement is satisfied. Filing can precede attachment. Perfection generally requires attachment plus the applicable perfection step."),

  drill("collateral-description", "Security Agreement or Financing Statement?", "standard", "9–11, 16–17",
    "Test the description in the document named. Assume a valid signature and all other requirements where needed.", [
      column("description", "What Must the Writing Identify?", [
        ["standard", "Complete the rule. A description must ____ the collateral, even without serial numbers.", "Reasonably identify", "reasonably identify the collateral", "reasonably identifies", "reasonably describe"],
        ["type", "Is “all inventory” ordinarily specific enough in a shop's security agreement?", "Yes"],
        ["generic", "Is “all assets” alone enough in the granting clause of that agreement?", "No"],
        ["notice", "Which public filing may use “all assets” as its collateral indication?", "Financing statement", "UCC 1", "UCC1", "UCC 1 financing statement"],
        ["tort", "Will “all commercial tort claims” alone describe an existing claim adequately in the agreement?", "No"],
        ["consumer", "In a consumer transaction, can the agreement describe a sofa only as “consumer goods”?", "No"],
        ["electronic", "Can a debtor sign a retrievable electronic record with a symbol adopted with present intent to authenticate it?", "Yes"],
      ]),
    ], "679.1081", "§§ 671.201(42), 679.1081, 679.2031, 679.5041",
    "The handout's authenticated record corresponds to a signed record in Florida. Section 679.1081(5) also limits type-only descriptions for certain investment assets in consumer transactions and specified Florida payment rights."),

  drill("pledge-and-care", "Possession and Care of a Pledge", "comprehensive", "10–11",
    "A photographer borrows money from a friend and hands over a lens. Assume value and rights in the lens.", [
      column("pledge", "Why Does the Friend Have the Lens?", [
        ["loan", "They orally agree that the friend will hold the lens as security. What substitutes for a signed description?", "Possession under the security agreement", "possession", "possession pursuant to a security agreement", "pledge"],
        ["favor", "If the friend merely borrowed the lens for a shoot, would that possession alone create a security interest?", "No"],
        ["care", "What standard governs the friend's custody and preservation of the pledged lens?", "Reasonable care"],
        ["identity", "The friend stores ten similar lenses. How must the pledged one be kept so it can be distinguished?", "Identifiable", "separately identifiable"],
        ["cost", "Who can be charged for reasonable storage and insurance expenses?", "Debtor", "the debtor", "photographer", "the photographer"],
        ["use", "Can the friend use this business lens as necessary to preserve its value?", "Yes"],
      ]),
    ], "679.2071", "§§ 679.2031(2), 679.2071, 679.3131",
    "Possession must be pursuant to the debtor's security agreement. Fungible collateral may be commingled. Section 679.2071(4) limits the duties for specified buyers and consignors."),

  drill("after-acquired-limits", "Future Property and Future Loans", "standard", "9, 11–12",
    "Decide what a security agreement can reach later. Assume a sufficient description and no proceeds unless stated.", [
      column("future-property", "Later Assets or Later Debt?", [
        ["inventory", "A shop pledges inventory “now owned or later acquired.” What must the shop first obtain in a new shipment, absent independent transfer power?", "Rights in the collateral", "rights", "rights in the goods", "rights in the shipment"],
        ["advances", "The same goods secure additional loans made next month. What are the later extensions of credit called?", "Future advances", "future advance"],
        ["days", "After the lender gives value, how long does the debtor ordinarily have to acquire rights in new consumer goods for the clause to reach them?", "10 days", "10", "ten days", "ten"],
        ["exception", "Which goods added as further security are excepted from that time limit because they retain their identity when joined to other goods?", "Accessions", "an accession"],
        ["tort", "Can a clause covering future property alone attach to a later commercial tort claim?", "No"],
        ["proceeds", "May identifiable proceeds still be covered even if the future-property clause cannot reach the asset directly?", "Yes"],
      ]),
    ], "679.2041", "§§ 679.2031, 679.2041, 679.3151, 679.336",
    "Use express language for revolving inventory or accounts in these problems. The handout discusses an inference some courts draw from turnover. Florida's statute separately addresses proceeds and commingled goods."),

  drill("accessions-commingled", "Accessions and Commingled Goods", "comprehensive", "11–12, 42",
    "Trace two lenders' collateral when components become part of something larger.", [
      column("accession", "A Motor Installed in a Machine", [
        ["identity", "The motor remains identifiable after installation. What does it become?", "Accession", "an accession"],
        ["continues", "Does an existing perfected interest in the motor stay perfected when it is installed?", "Yes"],
        ["title", "If the whole is instead a truck with a properly perfected certificate-of-title lien, which lien generally wins?", "The lien on the truck", "truck", "truck lien", "lien on the whole", "interest in the whole", "certificate of title lien", "title lien"],
      ]),
      column("commingled", "Two Batches of Resin", [
        ["mix", "The batches lose their individual identities when blended. What are the inputs now called?", "Commingled goods", "commingled"],
        ["result", "What does each input lender's interest now attach to?", "Resulting product or mass", "product", "mass", "product or mass", "the blend", "blend", "mixture"],
        ["ratio", "Two perfected inputs were worth $300 and $700 at mixing. What percentage of the equal-ranking interests belongs to the first lender?", "30%", "30 percent", "thirty", "thirty percent", "3/10",
          { explanation: "Compare input values at mixing. The first batch contributed $300 of the $1,000 total." }],
      ]),
    ], "679.336", "§§ 679.1021, 679.335, 679.336"),

  drill("tracing-proceeds", "Follow the Proceeds", "core", "12–13, 23–24",
    "A shop pledges its inventory. It sells a kayak on open credit, collects the invoice and spends that payment on a printer. Trace attachment separately from perfection.", [
      column("tracing", "From Kayak to Printer", [
        ["invoice", "What kind of right to payment arises on this unsecured sale with no note?", "Account", "account receivable", "accounts receivable"],
        ["connection", "What is that right to payment in relation to the original kayak?", "Proceeds", "noncash proceeds", "non cash proceeds"],
        ["clause", "Does the agreement need a separate proceeds clause for attachment to the identifiable invoice?", "No"],
        ["cash", "What category of proceeds includes the check the shop receives?", "Cash proceeds", "cash", "identifiable cash proceeds"],
        ["printer", "Can the interest attach to the printer if the purchase funds can be traced to this sale?", "Yes",
          { explanation: "Identifiable proceeds can generate further proceeds. Continued perfection in the printer requires a separate analysis." }],
        ["mix", "What process identifies the sale money after it is mixed with unrelated bank funds?", "Tracing", "trace", "equitable tracing"],
      ]),
    ], "679.3151", "§§ 679.1021, 679.2031, 679.3151",
    "Absent authorization to dispose free of the interest or a take-free rule, the interest generally continues in the original collateral as well."),
];

export const purchaseMoneyDrills = [
  drill("purchase-money-extent", "How Much Is Purchase Money?", "standard", "13–14",
    "A studio finances a kiln and grants its lender a security interest in it. Determine how much of the debt qualifies for purchase-money treatment.", [
      column("purchase-nexus", "Connecting the Loan to the Kiln", [
        ["use", "The studio spends the entire loan on rent and buys the kiln from savings. Does the lender have a PMSI in the kiln?", "No", "no PMSI"],
        ["partial", "Instead, the studio spends $6,000 of an $8,000 advance to buy the kiln and the rest on unrelated rent. How many dollars of the advance qualify?", "$6,000", "6000", "6000 dollars", "six thousand", "six thousand dollars"],
        ["other", "The kiln also secures a later unrelated operating loan. What rule lets the original purchase-money portion retain its status?", "Dual-status rule", "dual status", "dual status doctrine"],
        ["burden", "In Florida, who must establish the extent of the PMSI?", "Secured party", "the secured party", "lender", "the lender", "creditor", "PMSI claimant"],
      ]),
      column("purchase-software", "Software and Consumer Goods", [
        ["software", "The kiln lender also finances separate control software in an integrated transaction. What must the software principally be acquired for?", "Use in the kiln", "use in the goods", "use with the kiln", "use with the goods", "to operate the kiln", "use in the equipment",
          { explanation: "The software must also secure a purchase-money obligation for the related goods in which this party holds or held a PMSI." }],
        ["model", "Which transactions does model UCC § 9-103 leave to courts on dual status?", "Consumer-goods transactions", "consumer goods", "consumer goods transaction"],
        ["florida", "Does Florida § 679.1031(6) contain that same carveout?", "No",
          { explanation: "Florida preserves purchase-money status to the qualifying extent even when the collateral also secures other debt." }],
      ]),
    ], "679.1031", "§ 679.1031(1)–(7)",
    "Compare the handout's model UCC § 9-103(f)–(h) with Florida's rule. The model provision is at https://www.law.cornell.edu/ucc/9/9-103."),
];

export const leaseAndConsignmentDrills = [
  drill("lease-or-security", "True Lease or Secured Sale?", "standard", "3, 35–36",
    "A café rents a commercial oven. Decide whether the apparent lease creates a security interest under Florida's bright-line test.", [
      column("lease-test", "Payment Obligation and Residual Value", [
        ["termination", "What right to end its payment obligation early must the café lack?", "Right to terminate", "termination", "terminate", "right to cancel", "early termination", "right of termination", "right to terminate early"],
        ["life", "Assume that first condition is met. What must the lease term equal or exceed to satisfy the duration test?", "Remaining economic life", "remaining economic life of the goods", "remaining economic life of the oven", "economic life"],
        ["obligation", "Instead of requiring renewal for the rest of the oven's economic life, the contract could require the café to become what at the end of the term?", "Owner", "the owner", "owner of the oven"],
        ["option", "An option to buy or renew through that life qualifies if the extra cost is zero or what?", "Nominal", "nominal consideration", "nominal additional consideration"],
      ]),
      column("lease-application", "Apply the Test", [
        ["deal", "Payments cannot be cut short. A $1 buyout costs far less than returning the valuable oven. True lease or secured transaction?", "Secured transaction", "security interest", "disguised secured sale", "secured sale", "disguised security interest"],
        ["lessor", "What Article 9 role does the purported lessor now occupy?", "Secured party", "secured creditor"],
        ["market", "Does a fair-market-value purchase option alone compel that result?", "No",
          { explanation: "If the bright-line test fails, evaluate the full facts, including the value the lessor expects to recover. A true lease itself creates no security interest." }],
      ]),
    ], "671.201", "§§ 671.201(40), 679.1091, 679.5051",
    "Measure economic life and predictable costs when the parties make the deal. A protective filing by a lessor does not by itself determine the transaction's character."),

  drill("consignments", "Consignment or Store Inventory?", "standard", "13, 37–38",
    "A maker delivers watches worth $4,000 to a watch dealer to sell for a commission. The dealer trades under its own name. The arrangement secures no debt.", [
      column("consignment-test", "Which Deliveries Qualify?", [
        ["threshold", "What is the minimum aggregate dollar value of each delivery at the time it is made?", "$1,000", "1000", "1000 dollars", "one thousand", "one thousand dollars"],
        ["goods", "Which category of goods is excluded based on use immediately before delivery?", "Consumer goods"],
        ["auction", "Which type of intermediary selling to bidders is expressly excluded?", "Auctioneer", "an auctioneer"],
        ["knowledge", "Which group must lack general knowledge that the dealer is substantially engaged in selling other people's goods?", "Dealer's creditors", "creditors", "the dealer's creditors", "consignee's creditors", "merchant's creditors"],
      ]),
      column("consignment-parties", "Protection Against the Dealer's Creditors", [
        ["owner", "Assuming coverage, what is the maker called as the party delivering the watches?", "Consignor", "the consignor"],
        ["merchant", "Who is generally treated as having the maker's rights and title while it holds the watches, as against its own creditors?", "Consignee", "dealer", "the dealer", "watch dealer", "merchant", "the consignee"],
        ["priority", "What type of purchase-money interest does Article 9 give the maker?", "PMSI in inventory", "inventory", "inventory PMSI", "purchase money security interest in inventory"],
        ["notice", "Besides timely perfection, what must an earlier conflicting inventory filer ordinarily receive before delivery?", "Signed PMSI notice", "notice", "PMSI notice", "signed notice", "signed notification", "authenticated notification", "notice of the PMSI",
          { explanation: "The maker must perfect by the time the dealer receives the watches. Covered filers must receive the signed notice describing the inventory and the expected or existing PMSI within the preceding five years." }],
      ]),
    ], "679.319", "§§ 679.1021(1)(u), 679.1031(4), 679.1091, 679.319, 679.324",
    "Check each delivery separately. For the statutory consignment definition, the dealer must deal in goods of that kind under a name different from the consignor's. A transaction that secures an obligation may instead qualify under the ordinary security-interest rules."),
];
