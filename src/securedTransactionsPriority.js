import { column, drill } from "./securedTransactionsDrills.js";

export const priorityDrills = [
  drill("competing-lenders", "Competing Lenders and Proceeds", "standard", "25–28",
    "North files on day 1 with permission, then attaches on day 9. South attaches and files on day 4. Both cover the same press. Assume no PMSI, lapse or other special priority rule.", [
      column("press-priority", "Who Wins the Press?", [
        ["perfection", "On what day does North become perfected?", "Day 9", "9", "nine", "day nine",
          { explanation: "The filing is already in place, but perfection awaits attachment." }],
        ["winner", "Once both are perfected, which lender wins?", "North", "North Bank", "first filer",
          { explanation: "North can use its day 1 filing even though South perfected first. The earlier date holds while filing or perfection continues without a gap." }],
        ["one", "Change one fact. North never files or otherwise perfects. Who wins?", "South", "South Bank", "perfected lender"],
        ["neither", "If neither perfects, what event determines which security interest wins?", "First attachment", "attachment", "first to attach", "earlier attachment",
          { explanation: "South attached on day 4, ahead of North on day 9." }],
      ]),
      column("press-proceeds", "After the Press Is Sold", [
        ["date", "Return to the original facts. Both interests stay perfected in identifiable proceeds. Which day generally fixes North’s priority in those proceeds?", "Day 1", "1", "one", "day one"],
        ["account", "The proceeds enter a deposit account. North lacks control. What gives the account bank’s own security interest priority over North’s?", "Control", "control of the account", "control of the deposit account",
          { explanation: "The bank maintaining the account has control. A secured party that becomes the bank’s customer for the account can outrank even that bank." }],
      ]),
    ], "679.322", "§§ 679.1041, 679.3081, 679.3151, 679.322, 679.327, 679.5021",
    "Special proceeds rules can displace ordinary filing priority. Under § 679.322(3), specified priority rights can follow perfected proceeds that are cash or the same type as the original collateral. Later generations also require qualifying intervening proceeds."),

  drill("lien-creditors", "Judicial and Possessory Liens", "standard", "25–28, 33",
    "Compare a judgment creditor, a lender and a repair shop. Treat each example separately.", [
      column("judicial-priority", "Judgment and Levy", [
        ["status", "A supplier with only a contract claim acquires a lien by levying on a lathe. What is its new Article 9 status?", "Lien creditor", "judicial lien creditor", "judgment lien creditor"],
        ["early", "The levy precedes both filing and perfection of a bank’s ordinary nonpurchase-money interest. Who wins?", "Lien creditor", "supplier", "the supplier", "judgment creditor", "judicial lien creditor"],
        ["filed", "Bank files and the owner signs a security agreement covering the lathe. A levy follows. Bank first gives value a week later. Who wins on attachment?", "Bank", "the bank", "lender", "secured party",
          { explanation: "A covering filing plus a § 679.2031(2)(c) formality can protect priority before perfection. Filing alone would leave the levy ahead." }],
        ["pmsi", "A seller’s PMSI attaches at delivery. A levy follows before filing. How many days after delivery does the seller have to file for priority over that levy?", "20 days", "20", "twenty", "twenty days", "within 20 days"],
      ]),
      column("repair-priority", "Repair Shop", [
        ["possession", "A statutory lien secures ordinary-course repairs. Its effectiveness must depend on what relationship to the goods for § 679.333 to apply?", "Possession", "possession of the goods", "retaining possession", "continued possession"],
        ["shop", "The shop holds that lien and the creating statute is silent on priority. Who beats the bank’s earlier perfected interest?", "Repair shop", "shop", "the shop", "mechanic", "repairer", "possessory lienholder", "possessory lien",
          { explanation: "The statute creating the lien may expressly change this result." }],
      ]),
    ], "679.3171", "§§ 679.1021(1)(ccc), 679.2031(2)(c), 679.3171(1), (5), 679.333",
    "For an intervening lien creditor, § 679.3171(5) ties the PMSI exception to timely filing. The separate equipment priority rule in § 679.324(1) turns on timely perfection."),

  drill("future-advance-priority", "Priority of Future Advances", "comprehensive", "29–30, 32",
    "Bank perfected by filing first. Its security agreement covers future advances on the goods. Decide priority for the extra loan only.", [
      column("advances-creditors", "Later Creditors", [
        ["rival", "Another ordinary lender later perfects. Bank knows this when it lends more. Who has priority?", "Bank", "the bank", "first filer", "first lender"],
        ["days", "A judgment lien intervenes instead. For how many days after lien creditor status arises can Bank make optional advances with knowledge and still stay ahead?", "45 days", "45", "forty five", "forty five days"],
        ["late", "Bank knows of the lien and voluntarily advances 60 days after it arose. Who wins?", "Lien creditor", "judgment creditor", "judicial lien creditor", "judgment lien creditor"],
        ["commitment", "Bank knows of the lien on day 60, but lends under a commitment made without that knowledge. Who wins?", "Bank", "the bank", "secured party", "lender",
          { explanation: "Bank also stays ahead if it makes the advance itself without knowledge of the lien." }],
      ]),
      column("advances-buyer", "Buyer Initially Takes Subject", [
        ["knowledge", "Bank learns of the sale on day 3. Does the buyer take free of an optional advance made on day 8?", "Yes", "free", "takes free", "buyer takes free"],
        ["time", "Bank never learns of the sale. How many days after purchase must pass before later optional advances cease to bind the buyer?", "45 days", "45", "forty five", "forty five days"],
        ["exception", "Does the buyer take free of a day 60 advance required by a commitment Bank made on day 10 without knowing of the sale?", "No", "subject to", "takes subject to", "buyer takes subject to",
          { explanation: "The commitment must predate both knowledge of the purchase and expiration of the 45-day period." }],
      ]),
    ], "679.323", "§§ 679.2041, 679.322, 679.323(1)–(5)",
    "For buyers, use advances made after the earlier of actual knowledge or 45 days after purchase. For lien creditors, the special subordination rule applies to advances more than 45 days after lien creditor status arises. Check each commitment exception separately."),

  drill("ordinary-course-buyers", "Buyers in Ordinary Course", "core", "30–32",
    "A music store grants Bank a perfected interest in its stock. A shopper pays for a guitar and takes it home in a routine sale. Assume Bank has given no separate release.", [
      column("retail-buyer", "Qualifying for Protection", [
        ["status", "What buyer status can protect the shopper from the store’s lender?", "Buyer in ordinary course of business", "buyer in the ordinary course of business", "ordinary course buyer", "buyer in ordinary course", "buyer in the ordinary course", "BIOC", "BIOCB"],
        ["standard", "Besides using a customary sales channel, what standard of honesty and fair dealing must the shopper meet?", "Good faith", "in good faith"],
        ["seller", "Which type of seller is expressly excluded even if it regularly sells guitars?", "Pawnbroker", "pawn broker", "pawn shop", "pawnshop"],
      ]),
      column("retail-knowledge", "What the Shopper Knows", [
        ["existence", "The shopper qualifies and knows only that Bank has a security interest. Free or subject to it?", "Takes free", "free", "free of", "takes free of the security interest"],
        ["violation", "Instead, the shopper knows this sale violates Bank’s rights. Free or subject to it?", "Takes subject to it", "subject", "subject to", "takes subject", "takes subject to", "subject to it", "subject to the security interest"],
        ["creator", "Whose grant of the security interest does the ordinary-course rule cut off?", "The buyer’s seller", "seller", "the seller", "buyer’s seller", "immediate seller", "store", "music store",
          { explanation: "A security interest created by a previous owner can survive this rule. The seller must ordinarily sell goods of this kind." }],
      ]),
    ], "679.320", "§§ 671.201(9), 679.3151(1), 679.320(1), (5)",
    "The buyer must take possession or have an Article 2 right to recover the goods. Bulk transfers, security transfers and satisfaction of money debts do not qualify. Separate limits apply to farm products bought from a farmer and goods held by the secured party."),

  drill("consumer-resales", "Consumer Resales and Unperfected Interests", "core", "31–33",
    "A family resells its home treadmill to a neighbor. The store’s PMSI perfected automatically. Assume no release by the store.", [
      column("consumer-resale", "Garage Sale Rule", [
        ["use", "The seller used the treadmill at home. What primary purpose must the neighbor also have?", "Personal, family or household use", "personal use", "family use", "household use", "consumer use", "personal family or household", "personal family or household purposes", "personal family household use", "home use"],
        ["value", "What must the neighbor give to qualify, even if the price is low?", "Value", "for value", "give value"],
        ["knowledge", "Knowledge of what defeats the neighbor’s protection even without knowledge of a violation?", "The security interest", "security interest", "the lien", "lien", "PMSI", "existence of the security interest", "the store’s security interest"],
        ["filing", "What could the store file before the purchase to defeat this exception?", "Financing statement covering the goods", "financing statement", "UCC-1", "UCC1", "file a financing statement", "financing statement covering the treadmill"],
        ["result", "The neighbor pays cash for a home gym, knows nothing of the PMSI and buys before any filing. Free or subject to it?", "Takes free", "free", "free of", "takes free of the PMSI",
          { explanation: "Both sides need a primarily personal, family or household purpose. For the seller, use or purchase for that purpose suffices." }],
      ]),
      column("unperfected-sale", "Sales of Business Goods", [
        ["delivery", "Outside both buyer exceptions, a buyer pays for a machine without knowing of a non-PMSI. What else must the buyer receive before perfection and without that knowledge?", "Delivery", "delivery of the goods", "delivery of the machine", "possession"],
        ["timing", "Payment comes first, then the lender perfects, then the machine arrives. Does this purchaser take free under the unperfected-interest rule?", "No", "subject", "subject to", "takes subject to",
          { explanation: "Payment alone does not establish the buyer’s defense. The buyer must also receive delivery before perfection." }],
        ["article-two", "A seller reserves an Article 2 shipping interest. What must the debtor obtain before the seller loses special priority over an interest the debtor created?", "Possession of the goods", "possession", "possession of goods", "physical possession",
          { explanation: "Section 679.1101 protects specified Article 2 and 2A security interests until the debtor takes possession." }],
      ]),
    ], "679.320", "§§ 672.505, 679.1101, 679.3091(1), 679.3151, 679.3171(2), (5), 679.320(2), (5)",
    "A secured party’s possession under § 679.3131 limits the consumer exception. For the separate delivery rule, the buyer cannot itself be a secured party. A timely PMSI filing can also affect intervening buyers under § 679.3171(5)."),

  drill("paper-and-money-priority", "Instruments, Chattel Paper and Money", "comprehensive", "26, 32–33",
    "Identify what protects a purchaser of payment rights or a recipient of funds against a competing secured party.", [
      column("note-purchase", "Purchase of a Paper Note", [
        ["possession", "A lender perfected only by filing. A purchaser gives value in good faith without knowing of any violation. What must the purchaser take to obtain § 679.330(4) priority?", "Possession", "possession of the note", "possession of the instrument", "physical possession"],
        ["notice", "Does a UCC-1 by itself give a prospective holder in due course notice of a claim to the note?", "No", "no notice"],
        ["assignment", "A notation on the note identifies another secured party as assignee. What does the law impute to the purchaser about a violation of that party’s rights?", "Knowledge", "knowledge of the violation", "knowledge of violation", "knowledge that the purchase violates rights"],
      ]),
      column("chattel-purchase", "Chattel Paper as Inventory Proceeds", [
        ["value", "A financier buys in good faith in its ordinary business. What kind of value does § 679.330(1) require?", "New value", "give new value", "fresh value"],
        ["paper", "How must it hold every authoritative paper copy?", "Possession", "physical possession", "take possession"],
        ["electronic", "What must it obtain over every authoritative electronic copy?", "Control", "obtain control",
          { explanation: "When the competing claim rests solely on inventory proceeds, the authoritative copies must also lack an assignment to another identified assignee." }],
      ]),
      column("funds-transfer", "Money and Funds", [
        ["collusion", "A payee receives cash or a transfer from a deposit account. What conduct with the debtor to violate the lender’s rights defeats take-free protection?", "Collusion", "collusion with the debtor", "colluding", "colluding with the debtor"],
        ["electronic", "For electronic money, what must a transferee obtain without collusion?", "Control", "control of the electronic money", "control of the money"],
      ]),
    ], "679.330", "§§ 679.3181, 679.330–679.332",
    "For a competing chattel-paper claim beyond mere inventory proceeds, apply § 679.330(2), including the knowledge-of-violation test. A seller of accounts or chattel paper can be treated as retaining rights against creditors and later purchasers for value while the first buyer is unperfected."),

  drill("pmsi-conflicts", "Competing PMSIs and Proceeds", "standard", "33–34",
    "Apply purchase-money priority against earlier lenders. Assume effective filings and no special deposit-account priority unless stated.", [
      column("pmsi-competition", "Equipment", [
        ["timely", "Bank covers after-acquired equipment. A seller perfects its PMSI 12 days after the shop receives a new saw. Who wins the saw?", "Seller", "the seller", "PMSI holder", "purchase money seller"],
        ["late", "Bank has continuously held first filing priority. The seller waits 30 days to perfect. Who wins now?", "Bank", "the bank", "first filer",
          { explanation: "The seller can perfect late. Missing the 20-day window costs the seller special priority." }],
        ["tie", "A price-financing seller and an enabling lender both qualify for PMSI priority in the same saw. Who wins?", "Seller", "the seller", "seller PMSI", "seller’s PMSI", "price financing seller"],
        ["proceeds", "If the seller wins the saw, what must its interest in identifiable proceeds be to carry that priority forward?", "Perfected", "perfection", "a perfected security interest"],
      ]),
      column("pmsi-notices", "Inventory and Livestock", [
        ["inventory", "A prior filer on the same type of inventory must receive signed PMSI notice within what period before the debtor gets possession?", "5 years", "5", "five", "five years", "within 5 years"],
        ["livestock", "What prior receipt window applies instead to livestock that are farm products?", "6 months", "6", "six", "six months", "within 6 months",
          { explanation: "Perfect by the time the debtor receives possession. When required, signed notice must describe the collateral and state that the sender has or expects a PMSI." }],
        ["cash", "For priority in identifiable cash proceeds of inventory, what is the latest event by which the debtor must receive the cash?", "Delivery of the inventory to the buyer", "delivery", "at delivery", "delivery to the buyer", "delivery to buyer", "on or before delivery", "delivery of inventory"],
      ]),
    ], "679.324", "§§ 679.322, 679.324, 679.327, 679.330",
    "Measure notice from receipt by the conflicting holder. Section 679.324(3) and (5) identify which earlier filings trigger notice. Section 679.330 can separately protect priority in chattel paper or instruments received for inventory and in proceeds of the paper."),

  drill("fixture-priority", "Fixture Priority in Florida and the Model UCC", "comprehensive", "35",
    "A business installs a financed cooling unit that becomes a fixture. Distinguish Florida’s priority rule from the model rule in the handout.", [
      column("florida-fixtures", "Florida Real Property Interests", [
        ["filing", "What special filing can protect the equipment lender against a subsequent mortgage on the land?", "Fixture filing", "a fixture filing", "fixture financing statement"],
        ["timing", "Florida compares the mortgage date with perfection by fixture filing and affixation. Which of those two events sets the cutoff, earlier or later?", "Later", "the later", "later of the two", "whichever occurs later"],
        ["earlier", "An earlier mortgagee neither consents nor disclaims. Does a Florida fixture PMSI filing ten days after installation defeat that mortgage?", "No", "mortgage wins", "mortgagee", "mortgagee wins",
          { explanation: "Florida protects the earlier real property interest here. A fixture filing alone cannot overcome it." }],
      ]),
      column("model-fixtures", "Model UCC § 9-334", [
        ["days", "The debtor owns the land of record. Against an earlier ordinary mortgage, how many days after affixation does the model rule allow for a PMSI fixture filing?", "20 days", "20", "twenty", "twenty days", "within 20 days"],
        ["trigger", "If the debtor lacks a recorded interest, what relationship to the land also satisfies the model rule?", "Possession", "possession of the land", "possession of the real property", "in possession"],
        ["construction", "What type of mortgage generally beats that timely PMSI when recorded before affixation and the unit becomes a fixture before construction ends?", "Construction mortgage", "a construction mortgage", "construction loan mortgage",
          { explanation: "Model § 9-334(h) preserves the exceptions in subsections (e) and (f). The mortgage record must indicate its construction purpose." }],
      ]),
    ], "679.334", "§§ 679.3171(6), 679.334(1)–(5), 679.5011",
    "The 20-day fixture PMSI rule and construction mortgage comparison come from model UCC § 9-334(d), (h) at https://www.law.cornell.edu/ucc/9/9-334. Florida uses § 679.334(3)–(4) for this example. Subsection (5) separately addresses qualifying manufactured homes."),

  drill("inventory-dispute", "Mixed Review of an Inventory Dispute", "comprehensive", "2–5, 13–14, 25–28, 33–34",
    "On June 1, Bank lends a shop working capital, takes a signed grant covering present and future inventory and properly files. On June 5, Supply delivers lamps for resale on credit. The shop signs a contract identifying the lamps and reserving title to Supply until paid. Supply first files correctly June 12, without notifying Bank. A consultant also has an unpaid bill.", [
      column("inventory-claims", "Identify the Property and Claimants", [
        ["scope", "What does Supply's title reservation create once it delivers the lamps?", "Security interest", "a security interest", "PMSI", "purchase money security interest"],
        ["goods", "How does the shop classify the lamps?", "Inventory"],
        ["outsider", "What kind of creditor is the consultant with no collateral or lien?", "Unsecured creditor", "unsecured", "general creditor", "general unsecured creditor"],
      ]),
      column("inventory-dates", "Date the Interests and Resolve Priority", [
        ["bank", "When do Bank's interest in these lamps and its perfection first arise?", "June 5", "June 5th", "5", "5th", "6/5",
          { explanation: "The shop obtained rights on delivery. Bank's existing grant and financing statement cover the new inventory." }],
        ["supply", "On what date does Supply first perfect its interest?", "June 12", "June 12th", "12", "12th", "6/12"],
        ["exception", "Does the ordinary equipment PMSI grace period protect Supply against Bank?", "No"],
        ["winner", "Who has priority in the unsold lamps?", "Bank", "the bank", "first filer",
          { explanation: "Supply missed both the inventory perfection deadline and the required advance notice. Under the ordinary rule, Bank's June 1 filing controls." }],
      ]),
    ], "679.324", "§§ 671.201(40), 679.1021, 679.1031, 679.2031, 679.2041, 679.3081, 679.322, 679.324",
    "This example follows the handout's six steps. Check Article 9 coverage, classify the property, identify claimants, date attachment and perfection for each, choose a priority rule and apply it."),
];
