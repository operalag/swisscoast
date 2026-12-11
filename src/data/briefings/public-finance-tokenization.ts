import type { LearningModule } from "@/data/learningModules";

export const publicFinanceTokenization: LearningModule = {
  "id": "public-finance-tokenization",
  "title": "Tokenization for Public Finance",
  "subtitle": "Rights, governance and the route from pilot to programme",
  "description": "Assess public-sector tokenization through rights, Swiss bond precedents, lifecycle controls and accountable programme decisions.",
  "icon": "landmark",
  "audience": "Municipal finance directors, utility leaders, treasury teams and finance committees",
  "outcomes": [
    "Distinguish a tokenized right from the asset it finances",
    "Assess candidate public-finance uses and relevant Swiss precedents",
    "Specify lifecycle controls, approval questions and exit arrangements"
  ],
  "chapters": [
    {
      "id": "public-finance-tokenization-1",
      "title": "What tokenization is — and what it is not",
      "duration": "12 min",
      "content": `**Start with the enforceable right**

Tokenization should be understood as recording a defined right in a digital register, not as turning a physical object into software. For Swiss ledger-based securities, Article 973d of the Code of Obligations requires an agreement under which the right is registered in a qualifying securities ledger and can be exercised and transferred only through that ledger. A token without that legal connection is not automatically a ledger-based security.

Separate three questions in every proposal: what is the underlying economic asset, what right does the investor receive, and which register governs that right? A water installation may support a financing arrangement, while the investor receives a repayment claim against its issuer. The claim and the installation are different things. Do not describe a financing token as ownership of the installation unless the legal structure actually establishes that ownership.

**What changes in the register**

Article 973c provides for simple uncertificated securities recorded in a register. Article 973d adds a different legal mechanism: the qualifying ledger is the agreed channel for exercising and transferring the right. Merely copying an existing bond register into a distributed database does not establish that mechanism. The registration agreement, ledger design and issue documentation must work together.

For shares, Article 622 permits articles of association to provide for ledger-based securities. This does not make every digital shareholder list a securities ledger. Treat the company’s share-register arrangements and the chosen securities form as separate matters requiring coordinated documentation, rather than assuming that a technology decision settles both.

**What does not change**

A recorded repayment claim remains a claim against an obligor. The ledger does not itself supply the money needed to honour it. Nor does a statutory securities form amount to approval of an issuer’s business plan. Keep the assessment of the underlying obligation separate from the assessment of record integrity.

For committee purposes, request a one-page rights map. It should name the obligor, the holder’s entitlement, the governing documents, the authoritative ledger and the recovery route if access is lost. Article 973h provides a judicial cancellation mechanism where original power of disposal and its loss can be credibly demonstrated; this is not the same as a routine password reset. This briefing supports internal scrutiny and is not legal advice.

**For your next committee meeting**

• What precisely would a holder be entitled to demand, and from whom?
• Which legal document makes the ledger authoritative rather than merely informative?
• What evidence would we retain to support recovery of a lost entitlement?`,
      "flashCards": [
        {
          "front": "Tokenization",
          "back": "Recording a defined right in a digital register; the legal connection determines what the entry represents."
        },
        {
          "front": "Right versus asset",
          "back": "A repayment claim against an issuer is distinct from the physical infrastructure financed."
        },
        {
          "front": "Registration agreement",
          "back": "The agreement under which a right is registered and exercised and transferred only through the qualifying ledger."
        },
        {
          "front": "Registerwertrecht",
          "back": "A ledger-based security satisfying Article 973d of the Code of Obligations."
        },
        {
          "front": "Lost access",
          "back": "Article 973h allows judicial cancellation on credible evidence of original power of disposal and its loss."
        }
      ],
      "quiz": [
        {
          "question": "A proposal calls a financing token a fraction of a reservoir. What should the committee request?",
          "options": [
            "A visual representation of the reservoir",
            "A larger number of tokens",
            "The documents defining the holder’s enforceable right",
            "A shorter settlement period"
          ],
          "correctIndex": 2,
          "explanation": "The legal entitlement, not the label, determines whether the holder has a claim or another right."
        },
        {
          "question": "A conventional register is copied onto a distributed ledger. What follows?",
          "options": [
            "The statutory securities requirements still need to be established",
            "All entries become ledger-based securities",
            "The issuer’s debt disappears",
            "The underlying asset transfers automatically"
          ],
          "correctIndex": 0,
          "explanation": "A technical copy does not itself establish the Article 973d agreement and ledger requirements."
        },
        {
          "question": "What does a reliable ledger establish by itself?",
          "options": [
            "The issuer’s solvency",
            "Approval of the investment plan",
            "A liquid secondary market",
            "A record, not the issuer’s ability to pay"
          ],
          "correctIndex": 3,
          "explanation": "Integrity of records and performance of the underlying obligation are separate assessments."
        },
        {
          "question": "Which recovery plan is most credible?",
          "options": [
            "Assume all losses are reversible",
            "Retain entitlement evidence and document legal recovery procedures",
            "Rely solely on the token’s name",
            "Leave recovery to the next issuer"
          ],
          "correctIndex": 1,
          "explanation": "Recovery requires evidence and an applicable procedure; Article 973h is not a routine password reset."
        }
      ]
    },
    {
      "id": "public-finance-tokenization-2",
      "title": "What public bodies and utilities can tokenize",
      "duration": "12 min",
      "content": `**A menu for assessment, not an authorisation**

Start with the right to be financed or administered, then test whether the proposed representation is legally available. The following categories are candidates for assessment, not a declaration that every public body can issue or transfer them. Keep borrowing, corporate participation, administrative permissions and benefit administration in separate workstreams. Their purposes and approval questions should not be collapsed into a single tokenization decision.

Municipal and cantonal bonds are the clearest verified Swiss public-sector precedents in this briefing. The Swiss National Bank reported on 8 April 2024 that bond issues by the cantons of Basel-Stadt and Zurich and the cities of Lugano and St Gallen had been successfully settled using wholesale central bank digital currency in its Helvetia III pilot. These examples establish actual digital bond activity and settlement, not universal access to the pilot or evidence that every structure is suitable.

**Match the instrument to the public purpose**

• Municipal and cantonal bonds: assess a defined repayment obligation, its financing purpose and the proposed investor base.
• Participation in municipal utility companies: examine whether the proposal concerns shares or another participation instrument. Article 622 of the Code of Obligations allows articles of association to provide for ledger-based shares; public ownership constraints need their own review.
• Energy and water project finance: specify whether investors would hold a project-company participation, a loan claim or another entitlement. Do not present project exposure as direct ownership of pipes or generating equipment.
• Concessions and usage rights: establish the competent authority, the scope of the permission and whether transfer is permitted before considering a register-based representation.
• Earmarked subsidies and vouchers: begin with eligibility, permitted expenditure, redemption and reconciliation. Do not assume that a voucher is an investment security simply because it uses a ledger.

**Use precedents narrowly**

The SNB examples concern bonds. They should not be cited as validation of a concession transfer, a subsidy scheme or a utility equity issue. A committee paper should identify exactly which element of a precedent is relevant: the instrument, the settlement arrangement or the institutional operating process.

Prepare a shortlist comparing each candidate with a conventional alternative. Ask the sponsor to state the intended administrative improvement without assuming a financial saving. Require separate confirmation of authority, investor rights and operational feasibility. Reject descriptions that imply that placing an entry in a register can supply a missing permission. This is a recommended screening discipline, not an opinion on any particular transaction’s legality.

**For your next committee meeting**

• Which proposed right is genuinely transferable, and who will confirm that assessment?
• Does our cited precedent concern the same instrument or only a similar technology?`,
      "flashCards": [
        {
          "front": "Verified public bond precedents",
          "back": "The SNB reported wholesale digital-franc settlement of bonds from Basel-Stadt, Zurich, Lugano and St Gallen in April 2024."
        },
        {
          "front": "Utility participation",
          "back": "An interest in a utility company, whose exact rights depend on the instrument and governing documents."
        },
        {
          "front": "Project finance token",
          "back": "A representation of specified project-related rights, not automatically ownership of physical works."
        },
        {
          "front": "Concession screening",
          "back": "Confirm authority, scope and transferability before choosing a digital representation."
        },
        {
          "front": "Voucher screening",
          "back": "Define eligibility, permitted use, redemption and reconciliation before selecting the register."
        }
      ],
      "quiz": [
        {
          "question": "Which conclusion is supported by the SNB precedents?",
          "options": [
            "Every municipality can access wholesale digital francs",
            "All concessions can be transferred digitally",
            "Digital bonds remove approval requirements",
            "Named cities and cantons have issued bonds settled in the pilot"
          ],
          "correctIndex": 3,
          "explanation": "The evidence concerns specified bond settlements, not general permissions or access."
        },
        {
          "question": "A utility wants to offer participation. What comes first?",
          "options": [
            "Selecting a token image",
            "Defining the participation rights and ownership constraints",
            "Promising resale access",
            "Choosing the smallest unit size"
          ],
          "correctIndex": 1,
          "explanation": "The legal interest and public ownership constraints should guide the structure."
        },
        {
          "question": "Which is the soundest treatment of a subsidy voucher?",
          "options": [
            "Define eligibility and redemption before classifying it",
            "Treat it automatically as a bond",
            "Describe it as utility equity",
            "Assume unrestricted transferability"
          ],
          "correctIndex": 0,
          "explanation": "The programme’s rights and operating rules must be understood before classification."
        },
        {
          "question": "A project cites a city bond to justify tokenizing a concession. What is missing?",
          "options": [
            "A second city example",
            "An identical ledger design",
            "An assessment of the concession’s own legal transferability",
            "A larger issue size"
          ],
          "correctIndex": 2,
          "explanation": "A bond precedent does not determine the rules applicable to an administrative permission."
        }
      ]
    },
    {
      "id": "public-finance-tokenization-3",
      "title": "The lifecycle: from structuring to redemption",
      "duration": "12 min",
      "content": `**Design the full obligation**

Treat issuance as the beginning of a servicing responsibility, not the completion of a technology project. The recommended lifecycle below combines legal checkpoints with operational design questions. The Code of Obligations makes the registration agreement central to transfer and requires the obligor to ensure that the securities ledger operates according to that agreement. Build the operating plan around those obligations rather than around a demonstration of token creation.

1. Origination and structuring. Define the funding purpose, issuer, right, term, payment obligations and approval route. Compare the structure with a conventional issue using the same assumptions about investors and servicing.
2. Issuance and compliance rules. Set the issue terms and registration agreement together. Determine the prospectus position under the Financial Services Act and document any exemption. Encode only rules whose legal meaning and exception process have been agreed.
3. Custody and investor identification. Allocate responsibility for holding arrangements, investor records and access recovery. FINMA’s guidance on blockchain payments emphasises customer and beneficial-owner identification for financial intermediaries within its scope; a ledger address is not a substitute for that work.
4. Settlement in Swiss francs. Identify the actual payment asset, settlement participants and conditions for delivery. Specify what happens if either leg fails before completion.
5. Servicing. Plan coupons, dividends where applicable, contractual fees, notices and reconciliation. Establish who validates the entitlement record for each event and how corrections are authorised.
6. Redemption. Fund the final obligation, reconcile payments and update the register so that discharged rights are not presented as outstanding. Retain the evidence needed to explain the completed transaction.

**Distinguish currency from payment arrangements**

A Swiss-franc denomination does not identify the settlement asset. The SNB distinguishes central bank money from commercial bank money. Its Helvetia III account describes selected banks using wholesale digital central bank money on SIX Digital Exchange. Separately, FINMA’s BX Digital announcement describes securities settlement linked to the Swiss Interbank Clearing payment system. Neither example justifies assuming that every investor directly holds central bank money.

**Test exceptions before launch**

Run a rehearsal covering an incorrect investor record, an unavailable custodian and a failed payment. Require named decision owners and retained evidence for each response. Separate an instruction being submitted from the point at which the agreed transfer and payment conditions are satisfied. Ask the project team to show the same transaction in the ledger, custody records and finance records before approving live operation.

**For your next committee meeting**

• Who owns each lifecycle event and each exception after the implementation team leaves?
• What exactly settles the cash leg, and when do we regard both legs as complete?
• Can we demonstrate reconciliation and final redemption before issuing?`,
      "flashCards": [
        {
          "front": "Origination",
          "back": "Define the issuer, funding purpose, rights, terms and approval route before technical implementation."
        },
        {
          "front": "Cash leg",
          "back": "The payment side of a securities transaction; CHF denomination alone does not identify the settlement asset."
        },
        {
          "front": "Servicing",
          "back": "Administration of payments, notices, entitlement records and reconciliation throughout the instrument’s life."
        },
        {
          "front": "Investor identification",
          "back": "For intermediaries within scope, customer and beneficial-owner checks cannot be replaced by a ledger address."
        },
        {
          "front": "Redemption",
          "back": "Discharge of the final obligation, with payment reconciliation and corresponding register updates."
        }
      ],
      "quiz": [
        {
          "question": "A bond is denominated in CHF. What still needs to be established?",
          "options": [
            "The existence of a currency",
            "Whether it has a title",
            "The settlement asset and access arrangements",
            "Whether all holders are banks"
          ],
          "correctIndex": 2,
          "explanation": "Denomination and the payment arrangements are different matters."
        },
        {
          "question": "Who should own servicing after launch?",
          "options": [
            "A named operating function with documented responsibilities",
            "Only the temporary implementation team",
            "No one if payments are programmed",
            "Every investor jointly"
          ],
          "correctIndex": 0,
          "explanation": "The lifecycle needs continuing accountability and exception handling."
        },
        {
          "question": "A ledger transfer succeeds but the expected payment fails. What is the priority?",
          "options": [
            "Ignore the payment record",
            "Declare the entire lifecycle complete",
            "Delete all records",
            "Apply the agreed failure procedure and reconcile both legs"
          ],
          "correctIndex": 3,
          "explanation": "The treatment must follow the agreed settlement conditions and preserve evidence."
        },
        {
          "question": "Which plan best supports redemption?",
          "options": [
            "Remove the token before checking payment",
            "Fund and reconcile the final payment and update the ledger",
            "Leave the right outstanding indefinitely",
            "Treat a payment instruction as proof of receipt"
          ],
          "correctIndex": 1,
          "explanation": "Redemption requires coordinated financial discharge and accurate register treatment."
        }
      ]
    },
    {
      "id": "public-finance-tokenization-4",
      "title": "Governance, budget law and risk for public bodies",
      "duration": "12 min",
      "content": `**Authority before infrastructure**

Do not infer a public body’s borrowing authority from federal recognition of ledger-based securities. The federal DLT provisions establish instruments and market rules; the local approval analysis needs its own evidence. As a worked jurisdictional reference, the Canton of Bern’s municipal finance guidance treats financial competences, credit types, budgets, internal control and cantonal supervision as distinct subjects. It should not be applied as a substitute for another canton’s law or a municipality’s organisational rules.

Commission a written competence map before procurement or issuance. Ask local counsel and the finance administration to identify who may approve the underlying expenditure, who may approve or execute borrowing, and which decisions are reserved to the council, assembly or electorate. Request the applicable delegation and thresholds, rather than assuming that approval of a project also authorises every financing arrangement.

**Identify supervision and procurement separately**

The paper should state whether cantonal supervisory approval, notification or another procedure is required for this transaction, citing the applicable local provisions. Do not describe such approval as a uniform requirement for all Swiss municipal borrowing. Where the answer is no, retain the reasoned assessment rather than leaving the issue unaddressed.

For technology and operating services, ask procurement specialists to determine the applicable procurement regime, coverage, contract valuation and procedure. The 2019 Intercantonal Agreement on Public Procurement identifies transparency, equal treatment and effective competition among its purposes. Its applicability must be checked for the authority and contract concerned. Avoid specifications that make a preferred supplier the starting assumption instead of stating the operational requirement.

**Maintain a risk register with owners**

• Legal risk: require confirmation of authority, instrument validity, enforceability and the relationship between issue terms and register rules.
• Operational risk: assign responsibility for access controls, key handling, reconciliation, incident response and continuity testing.
• Financial risk: challenge repayment capacity and cash availability separately from the reliability of the register.
• Dependency risk: require evidence of data access, service substitution and the ability to complete servicing after supplier failure.

These are recommended governance controls, not assertions that a particular configuration satisfies the law. FINMA’s first DLT trading-facility announcement specifically discusses business continuity and technical checks; use that as a prompt for proportionate scrutiny, not as certification of another system.

The finance committee should receive a decision paper with unresolved issues, named owners and stop conditions. Record who accepts residual risk and within which delegated authority. A successful demonstration should not be treated as evidence that budget, procurement and legal questions have been resolved.

**For your next committee meeting**

• Which exact decisions authorise expenditure and borrowing, and who takes each one?
• What supervisory and procurement assessments remain open?
• Who can stop issuance if a mandatory condition is not met?`,
      "flashCards": [
        {
          "front": "Competence map",
          "back": "A transaction-specific record of the bodies authorised to approve expenditure, borrowing and execution."
        },
        {
          "front": "Supervisory review",
          "back": "Check the applicable canton and transaction; do not assume one national approval rule for municipal borrowing."
        },
        {
          "front": "Procurement assessment",
          "back": "Determine coverage, valuation and procedure under the regime applicable to the authority and contract."
        },
        {
          "front": "Residual risk",
          "back": "Risk remaining after controls; recommended governance assigns an authorised owner to accept or reject it."
        },
        {
          "front": "Stop condition",
          "back": "A documented condition whose failure prevents the project from progressing to the next decision gate."
        }
      ],
      "quiz": [
        {
          "question": "The project expenditure is approved. What should finance do next?",
          "options": [
            "Assume any borrowing method is authorised",
            "Confirm the separate borrowing and execution competences",
            "Ask the supplier to approve borrowing",
            "Treat the ledger as the authorisation"
          ],
          "correctIndex": 1,
          "explanation": "Expenditure approval and financing competences should be verified separately."
        },
        {
          "question": "Which statement about cantonal supervision is appropriate?",
          "options": [
            "It never applies to digital bonds",
            "It is identical in every canton",
            "A supplier licence replaces it",
            "The applicable transaction-specific requirements must be checked"
          ],
          "correctIndex": 3,
          "explanation": "The briefing does not posit a uniform Swiss municipal approval regime."
        },
        {
          "question": "What is the best procurement starting point?",
          "options": [
            "Operational requirements and the applicable procurement rules",
            "A mandatory preferred supplier",
            "An assumption that pilots are exempt",
            "The token’s branding"
          ],
          "correctIndex": 0,
          "explanation": "Coverage and procedure should be assessed before designing supplier-specific requirements."
        },
        {
          "question": "A demonstration succeeds while the legal approval is outstanding. What is sound judgement?",
          "options": [
            "Launch because the technology works",
            "Transfer responsibility to investors",
            "Maintain the approval gate and resolve the outstanding issue",
            "Remove the issue from the paper"
          ],
          "correctIndex": 2,
          "explanation": "Technical performance does not resolve authority or legal validity."
        }
      ]
    },
    {
      "id": "public-finance-tokenization-5",
      "title": "From pilot to programme",
      "duration": "12 min",
      "content": `**Choose a bounded decision**

Select a first use case whose rights, approvals and operating responsibilities can be explained without relying on technical terminology. Prefer a scope in which the team can rehearse the entire lifecycle, including failure and exit. This is a programme-design recommendation, not a claim that small issues have lighter legal requirements. The Financial Services Act’s offering exemptions have specific conditions; a project label such as pilot does not establish one.

Begin with a conventional baseline. Ask what problem remains if the ledger is removed from the proposal: duplicate reconciliation, unclear handovers or fragmented reporting, for example. Treat these as hypotheses to test, not verified deficiencies in the current service. If the team cannot identify a measurable improvement, retain the conventional alternative as a genuine option.

**Agree success and stopping criteria**

• Define the right and confirm the approval route before committing to a live issue.
• Measure the complete operating cost, including legal preparation, custody, servicing, incident response and exit preparation.
• Test whether records reconcile across the ledger, investor administration and finance function.
• Demonstrate access recovery, supplier substitution and final redemption under agreed conditions.
• Set thresholds for stopping or redesigning the programme when evidence is incomplete or performance is unacceptable.

Use targets approved internally before the pilot begins. Report observed results against the same targets, including exceptions and manual interventions. Do not substitute transaction counts or successful token creation for evidence that a public financing obligation can be serviced reliably.

**Establish a durable operating model**

Assign one accountable public sponsor and separate operating responsibilities for issuance, register administration, custody coordination, payment processing and oversight. The Code of Obligations places responsibility on the obligor for the ledger’s organisation and operation under the registration agreement. An outsourcing contract should therefore be scrutinised as part of the obligation’s continuing delivery, not merely as a software purchase.

Require usable exports of rights documentation, entitlement evidence and transaction history. Specify assistance, costs and responsibilities for migration or orderly closure. Article 242b of the Debt Enforcement and Bankruptcy Act provides a route to access or release of data where a legal or contractual entitlement is demonstrated; do not treat that remedy as an immediate continuity service. Prepare the contractual and operational exit while the supplier is available.

**Report without promotion**

Recommend a council report distinguishing authorised scope, actual results, unresolved risks and the next decision sought. For public reporting, explain the rights and safeguards without disclosing individual investor information. Label estimates as estimates and avoid claims of savings or resilience that the pilot has not demonstrated.

**For your next committee meeting**

• What evidence would justify proceeding, redesigning or stopping?
• Could another operator service the obligation using the records we can export?
• What will we disclose to the council and the public about exceptions and cost?`,
      "flashCards": [
        {
          "front": "Bounded pilot",
          "back": "A limited test with defined rights, approvals, responsibilities, success criteria and stopping conditions."
        },
        {
          "front": "Conventional baseline",
          "back": "The non-tokenized alternative used to compare cost, control and operating performance."
        },
        {
          "front": "Vendor independence",
          "back": "A recommended ability to retain usable evidence and substitute services without losing control of obligations."
        },
        {
          "front": "Data access in bankruptcy",
          "back": "Article 242b concerns access or release based on a demonstrated legal or contractual entitlement, not instant continuity."
        },
        {
          "front": "Programme gate",
          "back": "A documented decision to proceed, redesign or stop based on evidence against pre-agreed criteria."
        }
      ],
      "quiz": [
        {
          "question": "Which result best supports moving beyond a pilot?",
          "options": [
            "Many tokens were created",
            "The supplier produced a presentation",
            "The pilot received attention",
            "Lifecycle controls and pre-agreed outcomes were demonstrated"
          ],
          "correctIndex": 3,
          "explanation": "Programme decisions should rest on operating evidence, not visibility or transaction counts alone."
        },
        {
          "question": "When should exit arrangements be designed?",
          "options": [
            "Only after supplier failure",
            "Before live operation while documentation and assistance are available",
            "After the final investor complaint",
            "Only if the pilot becomes a programme"
          ],
          "correctIndex": 1,
          "explanation": "Exit preparation should be part of the initial operating design."
        },
        {
          "question": "Which cost comparison is most useful?",
          "options": [
            "Whole-lifecycle cost against a conventional baseline",
            "Issuance software alone",
            "Only costs paid on launch day",
            "The supplier’s projected saving without assumptions"
          ],
          "correctIndex": 0,
          "explanation": "Legal, servicing, custody and exit costs belong in the comparison."
        },
        {
          "question": "A pilot falls short of a pre-agreed control target. What should the report do?",
          "options": [
            "Change the target silently",
            "Omit the result",
            "Disclose the shortfall and recommend a reasoned next decision",
            "Replace the target with token counts"
          ],
          "correctIndex": 2,
          "explanation": "Transparent reporting preserves the usefulness of the original decision criteria."
        }
      ]
    }
  ]
};
