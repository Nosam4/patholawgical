import { drill, column } from "./securedTransactionsDrills.js";

export const perfectionDrills = [
  drill("filing-location", "Where to File", "standard", "15–16",
    "Locate the debtor for an ordinary U.S. equipment filing. Then switch to a fixture filing for goods installed in a Florida building.", [
      column("filing-location", "Which State?", [
        ["individual", "A sole proprietor works in Georgia but has her principal residence in Florida. Where should the lender file?", "Florida", "FL", "principal residence", "state of principal residence",
          { explanation: "An individual’s principal residence controls even when the collateral is used in a business." }],
        ["company", "A Delaware corporation runs all its stores in Florida. Where should the lender file?", "Delaware", "DE", "state of incorporation", "state of organization"],
        ["office", "An unregistered general partnership operates in three states. Which office determines its location?", "Chief executive office", "chief executive office location", "CEO office",
          { explanation: "An ordinary unregistered organization with only one place of business uses that location." }],
      ]),
      column("fixture-filing", "Florida Real Property Records", [
        ["office", "Which local office receives the fixture filing for an ordinary manufacturer?", "Clerk of the circuit court", "circuit court clerk", "county clerk", "clerk of court", "clerk of circuit court"],
        ["land", "Besides identifying the fixtures, what property must the filing describe?", "Related real property", "real property", "the land", "land", "real estate"],
        ["owner", "The tenant has no interest of record in the land. Whose name must the filing add?", "A record owner", "record owner", "owner of record", "record owner of the real property"],
      ]),
    ], "679.5011", "§§ 679.3011, 679.3071, 679.5011, 679.5021",
    "An ordinary fixture filing must identify the collateral type and designate the real property records. The local office also handles timber to be cut and as-extracted collateral. A qualifying recorded mortgage may serve as the filing. An ordinary central UCC-1 covering fixtures has different priority consequences."),

  drill("filing-coverage", "What the Filing Covers", "standard", "14–17",
    "Compare an authorized UCC-1 with a signed security agreement. Assume ordinary business equipment, no proceeds and no other route to attachment or perfection.", [
      column("filing-coverage", "Two Documents, Two Jobs", [
        ["notice", "The UCC-1 alerts other lenders to a possible claim. What kind of filing is this?", "Notice filing", "notice"],
        ["timing", "A valid UCC-1 is already on file. Which event makes the interest perfected once the last enforceability requirement is met?", "Attachment", "when it attaches", "attaches", "upon attachment"],
        ["grant", "The UCC-1 covers all assets. The agreement grants an interest only in ovens. Does an interest attach to a mixer?", "No", "no attachment", "unattached", "does not attach",
          { explanation: "A broad filing can give notice beyond the actual grant. It cannot expand the grant." }],
        ["gap", "Reverse the mismatch. The interest attaches to all equipment, but the UCC-1 lists only ovens. How is the interest in the mixer classified?", "Unperfected", "attached but unperfected", "attached not perfected", "not perfected", "attached but not perfected"],
      ]),
      column("debtor-name", "Whose Name Goes on the UCC-1?", [
        ["corporation", "A corporation amended its name after formation. Which public record controls?", "Latest public organic record stating the name", "public organic record", "most recent public organic record", "latest public organic record", "articles of amendment"],
        ["individual", "An individual holds an unexpired Florida driver license. Which document supplies the required name?", "Florida driver license", "driver license", "driver's license", "Florida driver's license", "license", "unexpired Florida driver license", "unexpired driver's license"],
        ["trade", "Can a business use only its different trade name to satisfy the statutory name requirement?", "No", "no trade name alone", "insufficient"],
      ]),
    ], "679.5031", "§§ 679.1081, 679.2031, 679.3081, 679.5021, 679.5031, 679.5041",
    "Florida uses the most recent qualifying unexpired Florida license or state ID issued in its place. Without either, the individual name or surname and first personal name suffice. “All assets” can indicate collateral in a UCC-1 but is too broad by itself for the security agreement."),

  drill("filing-errors", "Filing Errors and Rejection", "comprehensive", "16–18",
    "Decide whether a mistake defeats an otherwise sufficient filing. Distinguish a lender’s error from an error by the filing office.", [
      column("name-errors", "Errors in the Record", [
        ["standard", "A minor error defeats a substantially compliant financing statement only if it makes the record what?", "Seriously misleading", "seriously misleading error"],
        ["search", "To excuse a debtor-name error, a search under the correct name must disclose the filing using what system?", "The filing office’s standard search logic", "standard search logic", "filing office standard search logic", "the standard search logic"],
        ["index", "The lender supplied the correct name. The office indexed it incorrectly. Is the filing still effective?", "Yes", "effective", "still effective", "remains effective"],
      ]),
      column("filing-office", "What the Office Does", [
        ["address", "An initial UCC-1 omits the debtor’s mailing address. What must the office do?", "Refuse the filing", "reject", "reject it", "refuse", "refuse to file", "reject the filing", "refuse to accept it"],
        ["accepted", "The office accepts it anyway. If only that address is missing, is the filing effective?", "Yes", "effective", "still effective"],
        ["rejected", "The lender properly submits the record and fee. The office rejects it on an unauthorized ground. What is the record’s usual status?", "Effective as filed", "effective", "filed", "treated as filed", "deemed filed"],
        ["reliance", "A purchaser gave value because the wrongfully rejected record was absent. What must the purchaser show to escape the filing?", "Reasonable reliance", "reasonable reliance on the absence of the record", "reasonable reliance on the absence of the filing"],
      ]),
    ], "679.5061", "§§ 679.5031, 679.5061, 679.516, 679.517, 679.520",
    "Finding a nearby spelling by scrolling is insufficient. In 1944 Beach Boulevard, LLC v. Live Oak Banking Co. (Fla. 2022), the registry returned the entire index. The court held that this system lacked standard search logic, so the safe harbor was unavailable. https://flcourts-media.flcourts.gov/content/download/846190/opinion/sc21-1717.pdf"),

  drill("filing-duration", "Continuation and Name Changes", "standard", "18, 21–22",
    "Track a filing covering present and future equipment. For the name change, assume the old name becomes seriously misleading and the UCC-1 has years left to run.", [
      column("filing-duration", "Keeping the Filing Effective", [
        ["term", "How long does an ordinary UCC-1 last from filing?", "Five years", "5 years", "5", "five"],
        ["renew", "Which statement extends the existing filing?", "Continuation statement", "continuation", "UCC-3 continuation"],
        ["window", "How many months immediately before lapse make up the filing window for that extension?", "Six months", "6 months", "six", "6", "last six months", "last 6 months"],
        ["end", "After payoff and the end of any commitment to advance more, which authorized filing ends the UCC-1’s effectiveness?", "Termination statement", "termination", "UCC-3 termination"],
      ]),
      column("name-change", "A New Corporate Name", [
        ["amend", "How long after the name becomes misleading does the lender have to amend for uninterrupted coverage of later acquisitions?", "Four months", "4 months", "4", "four", "within four months", "within 4 months"],
        ["early", "No amendment. In month six, is the press acquired two months after the name change still covered?", "Yes", "covered", "still covered", "perfected",
          { explanation: "The original filing continues to cover equipment acquired before the name change or within the statutory window." }],
        ["late", "No amendment. Does that filing cover a lathe acquired six months after the change?", "No", "not covered", "unperfected", "not perfected"],
      ]),
    ], "679.515", "§§ 679.5071, 679.513, 679.515",
    "A timely continuation adds five years from the scheduled lapse. Upon lapse, an interest relying solely on that filing becomes unperfected and is treated as never perfected against a purchaser for value. A name change alone has narrower effects."),

  drill("perfection-control", "Possession and Control", "standard", "18–19",
    "Choose a method for original collateral in a commercial loan. Then decide how the lender can control the borrower’s checking account.", [
      column("perfection-method", "Match the Collateral", [
        ["cash", "Which method is required for a bundle of banknotes?", "Possession", "physical possession", "take possession"],
        ["electronic", "Which method is required for electronic money?", "Control", "by control"],
        ["credit", "Which method is required for a stand-alone letter-of-credit right?", "Control", "by control"],
        ["account", "A lender files a UCC-1 listing a business checking account at another bank. The interest attaches but the lender never obtains control. What is its status?", "Unperfected", "not perfected", "attached but unperfected", "attached but not perfected"],
      ]),
      column("account-control", "Control of a Deposit Account", [
        ["bank", "Which bank has control by virtue of maintaining the account?", "Depositary bank", "depository bank", "account bank", "bank holding the account", "bank maintaining the account", "bank where the account is held"],
        ["agreement", "The bank, borrower and lender sign a record directing the bank to follow the lender’s instructions without further borrower consent. Name the arrangement.", "Deposit account control agreement", "control agreement", "DACA", "account control agreement"],
        ["customer", "What status can the lender acquire with the bank for this specific account to gain control directly?", "Customer", "the bank's customer", "bank customer", "customer of the bank"],
        ["access", "The borrower may still withdraw funds. Does this alone defeat the lender’s control?", "No", "control continues", "no it does not"],
      ]),
    ], "679.3121", "§§ 679.1041, 679.3081, 679.3121, 679.3131, 679.3141, 679.3152",
    "Florida also recognizes control through a third person other than the debtor who controls the account and acknowledges acting for the lender, including acknowledgment before obtaining control. Chattel paper may be perfected by filing or by possessing every authoritative tangible copy and controlling every authoritative electronic copy."),

  drill("title-and-automatic-perfection", "Vehicle Titles and Automatic Perfection", "standard", "14–15, 19–21",
    "Assume attachment. Choose the perfection method for the goods, then test whether each transfer of a payment right qualifies for automatic perfection under Article 9.", [
      column("title-perfection", "Dealer and Buyer", [
        ["consumer", "A store finances a television for household use and takes a PMSI in it. What perfection rule applies?", "Automatic perfection", "automatic", "upon attachment", "automatically perfected", "automatic upon attachment", "perfected on attachment"],
        ["car", "A lender finances a family car already titled in Florida. Which system governs ordinary perfection of its PMSI?", "Certificate of title law", "certificate of title", "title statute", "title law", "lien notation", "note lien on title", "notation on title", "certificate of title statute",
          { explanation: "Use the vehicle title system. For priority against a lien creditor, § 319.27(3)(b) looks to filing the lien notice with the department, county tax collector or an agent, subject to its 15-day relation-back rule." }],
        ["dealer", "A licensed car dealer grants a lien on its own cars held for sale. How can the lender perfect while leaving the cars on the lot?", "File a financing statement", "filing", "financing statement", "UCC-1", "UCC1", "file UCC-1", "file a UCC-1", "UCC filing", "filing a financing statement"],
        ["federal", "A federal recording statute displaces ordinary UCC filing for another asset. Will a UCC-1 alone perfect that interest?", "No",
          { explanation: "Follow the applicable federal recording requirements. Section 679.3111 also recognizes certain separate state filing systems." }],
      ]),
      column("automatic-sales", "Automatic Upon Attachment?", [
        ["note", "Outright sale of a promissory note", "Yes", "automatic", "automatically perfected"],
        ["payment", "Outright sale of a payment intangible", "Yes", "automatic", "automatically perfected"],
        ["assignment", "A business pledges just one ordinary account, representing 90% of its receivables. Is the small-assignment exception available?", "No", "no automatic perfection", "not automatic",
          { explanation: "The exception applies when assignments to the same assignee together transfer no significant share of the outstanding accounts or payment intangibles. Even one account can be significant." }],
      ]),
    ], "679.3091", "§§ 319.27, 679.3091, 679.3101, 679.3111",
    "The dealer exception here concerns a security interest created by the dealer in its inventory. A buyer’s later purchase on credit presents a separate perfection question. The sale rules for payment intangibles and notes do not automatically extend to a loan secured by those assets."),

  drill("temporary-perfection", "Moves and Temporary Releases", "comprehensive", "22–23",
    "Assume no earlier lapse or other means of perfection. Apply the interstate rules to ordinary equipment perfected by filing, then the temporary rules for collateral held by the lender.", [
      column("interstate-filing", "What Crossed the State Line?", [
        ["goods", "The borrower moves a machine to another state but stays put and keeps ownership. Must the lender refile solely for that move?", "No", "no refiling", "no refiling needed"],
        ["debtor", "The individual debtor changes principal residence to another state. How long does the lender have to perfect there?", "Four months", "4 months", "four", "4"],
        ["transfer", "The machine is transferred subject to the lien to a person in another state who thereby becomes a debtor. What is the window for that machine?", "One year", "1 year", "12 months", "twelve months", "a year"],
        ["missed", "The lender misses the deadline. How is its interest treated against a purchaser for value?", "Never perfected", "never to have been perfected", "deemed never perfected", "deemed never to have been perfected"],
      ]),
      column("temporary-release", "Returning Collateral to the Debtor", [
        ["watch", "A lender perfected only by possessing a watch. It lends the watch back for a wedding. When does perfection end?", "Immediately", "upon return", "when returned", "on return", "when possession ends", "upon loss of possession"],
        ["instrument", "The lender returns a pledged paper note for collection. How long can perfection continue without filing?", "Twenty days", "20 days", "20", "twenty"],
        ["recover", "Besides filing, what can the lender do with the note before that window closes to preserve continuous perfection?", "Regain possession", "retake possession", "repossession", "repossess", "take possession", "recover possession", "take it back"],
      ]),
    ], "679.3161", "§§ 679.3011, 679.3121, 679.3131, 679.3161",
    "The interstate deadline can shrink if the old filing expires sooner. The move rule can also protect covered property to which the interest attaches within four months of relocation. Temporary release depends on the collateral and purpose, such as returning an instrument for collection or releasing a negotiable document for sale."),

  drill("proceeds-perfection", "Keeping Proceeds Perfected", "standard", "23–25",
    "A lender perfected by filing only against inventory. Follow the shop’s sale proceeds, assuming they remain identifiable and the original filing stays effective.", [
      column("proceeds-window", "The Initial Period", [
        ["start", "Does the interest in proceeds start out perfected even if the filing omits the word “proceeds”?", "Yes", "perfected", "automatically perfected"],
        ["duration", "How long from attachment to the proceeds does initial perfection last without another basis?", "Twenty days", "20 days", "20", "twenty"],
        ["cash", "The shop keeps sale receipts in a separate checking account. Which category keeps them perfected beyond that period?", "Identifiable cash proceeds", "cash proceeds", "traceable cash proceeds"],
      ]),
      column("same-office", "Credit Sale or Cash Purchase?", [
        ["accounts", "A credit sale directly produces an account. Both assets can be perfected by filing in the same place. Which rule continues perfection?", "Same-office rule", "same office", "same filing office rule", "same filing office"],
        ["break", "The shop instead sells for cash and buys a business printer. What intervening form of proceeds prevents use of that rule?", "Cash proceeds", "cash", "intervening cash proceeds"],
        ["amend", "What can the lender file within the initial period for the printer to add equipment to its UCC-1?", "Financing statement amendment", "amendment", "UCC-3 amendment", "amend the financing statement", "amend the UCC-1", "amendment covering equipment"],
        ["priority", "On a direct credit sale with uninterrupted perfection, which filing date ordinarily counts for priority in the account?", "Original inventory filing date", "original filing date", "original filing", "inventory filing date", "date of original filing", "original collateral filing date"],
      ]),
    ], "679.3151", "§§ 679.3151, 679.322, 679.512",
    "Without a continuation basis, perfection ends on day 21 after attachment to those proceeds. The same-office rule requires a filing covering the original collateral, proceeds fileable in that office and no acquisition with cash proceeds. The inventory filing does not cover unrelated accounts. Special priority rules can change the result."),
];
