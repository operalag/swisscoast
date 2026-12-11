import type { LearningModule } from "@/data/learningModules";

export const swissDltFramework: LearningModule = {
  "id": "swiss-dlt-framework",
  "title": "The Swiss DLT Framework",
  "subtitle": "Securities, custody, market rules and digital identity",
  "description": "Understand the Swiss DLT framework and the questions it raises for issuance, custody, trading, data protection and public-sector onboarding.",
  "icon": "scale",
  "audience": "Public authorities, infrastructure operators, bank treasury and compliance leaders",
  "outcomes": [
    "Explain the DLT Act and ledger-based securities requirements",
    "Distinguish custody protection from issuer and infrastructure risk",
    "Identify offering, AML, data-protection and e-ID dependencies"
  ],
  "chapters": [
    {
      "id": "swiss-dlt-framework-1",
      "title": "The DLT Act at a glance",
      "duration": "12 min",
      "content": `**An amending Act, not a separate legal universe**

Parliament adopted the Federal Act on the Adaptation of Federal Law to Developments in Distributed Ledger Technology on 25 September 2020. It is commonly called the DLT Act. It amended ten existing federal Acts rather than replacing securities, banking and insolvency law with a standalone code. For a committee, the practical consequence is to analyse the proposed activity under the relevant amended statute, not to ask whether a project is simply covered by a general blockchain permission.

The first entry-into-force date was 1 February 2021, including the provisions enabling ledger-based securities. The remaining provisions and the associated blanket ordinance entered into force on 1 August 2021. The Federal Council’s announcements distinguish the introduction of the securities form from the later trading-facility and bankruptcy provisions. Do not treat either date as an approval of an individual issuer or service provider.

**Which laws changed**

The enacted amending text identifies these ten statutes:

• Code of Obligations.
• Federal Act on Debt Enforcement and Bankruptcy.
• Federal Act on Private International Law.
• Financial Services Act.
• National Bank Act.
• Banking Act.
• Financial Institutions Act.
• Anti-Money Laundering Act.
• Federal Intermediated Securities Act.
• Financial Market Infrastructure Act.

The list matters because different parts of a transaction engage different legal questions. The Code of Obligations supplies the ledger-based securities mechanism. Debt enforcement and bankruptcy provisions address surrender of qualifying assets and access to data. Financial market infrastructure provisions create the DLT trading-facility category. Offering and intermediary obligations remain separate subjects under their respective statutes.

**Use an activity map**

For an initial review, recommend a four-part map: creation of the right, distribution to investors, custody and settlement, and any secondary trading. Ask the responsible adviser to identify the applicable provisions, the regulated actor and the evidence required for each part. Add the public body’s own competence and approval analysis as a separate workstream rather than assuming that federal financial-market legislation answers it.

The distinction also prevents misleading procurement questions. A supplier might provide technology without performing every regulated function in the lifecycle. Ask which entity performs each activity and on what legal basis, instead of treating a platform name as a complete operating model. Require unresolved classifications to remain visible in the decision paper. This module is an executive orientation and does not provide legal advice or replace transaction-specific review.

**For your next committee meeting**

• Which amended statute governs each activity in our proposed structure?
• Which legal questions concern the instrument, and which concern the service provider?
• What public-sector approvals require a separate assessment?`,
      "flashCards": [
        {
          "front": "DLT Act",
          "back": "The federal amending Act adopted on 25 September 2020, adapting ten existing federal Acts."
        },
        {
          "front": "1 February 2021",
          "back": "The first commencement date, including the provisions enabling ledger-based securities."
        },
        {
          "front": "1 August 2021",
          "back": "The remaining DLT provisions and the associated blanket ordinance entered into force."
        },
        {
          "front": "Activity map",
          "back": "A recommended allocation of legal review across creation, distribution, custody, settlement and trading."
        },
        {
          "front": "Technology versus activity",
          "back": "Legal analysis follows the instrument and activity, not merely the choice of ledger technology."
        }
      ],
      "quiz": [
        {
          "question": "What is the best first legal question for a proposed platform?",
          "options": [
            "Which activities and rights are involved?",
            "Does its name include DLT?",
            "Can it replace all intermediaries?",
            "Was its technology available in 2021?"
          ],
          "correctIndex": 0,
          "explanation": "The amended statutes apply to particular rights, activities and actors."
        },
        {
          "question": "What did the DLT Act do?",
          "options": [
            "Create a universal supplier approval",
            "Replace all banking law",
            "Remove offering rules",
            "Amend existing federal statutes"
          ],
          "correctIndex": 3,
          "explanation": "It is an amending Act, not a replacement financial legal system."
        },
        {
          "question": "A provider cites the Act’s commencement as evidence of its licence. What is missing?",
          "options": [
            "A more recent logo",
            "Evidence of the authorisation relevant to its actual activity",
            "A ledger screenshot",
            "A smaller transaction"
          ],
          "correctIndex": 1,
          "explanation": "Commencement of legislation is not authorisation of a particular provider."
        },
        {
          "question": "How should public-body approvals be treated?",
          "options": [
            "Assume federal securities law supplies them",
            "Delegate them to investors",
            "Assess them separately under applicable public-sector rules",
            "Ignore them for a pilot"
          ],
          "correctIndex": 2,
          "explanation": "Instrument recognition and public-body competence are distinct questions."
        }
      ]
    },
    {
      "id": "swiss-dlt-framework-2",
      "title": "Ledger-based securities: Articles 973d–973i",
      "duration": "12 min",
      "content": `**Agreement and ledger must work together**

Under Article 973d of the Code of Obligations, a ledger-based security is a right that the parties agree to register in a qualifying securities ledger and to exercise and transfer only through that ledger. The registration agreement is therefore part of the legal mechanism, not merely technical documentation. A digital entry alone does not establish that the statutory requirements are met.

The ledger must give creditors, but not the obligor, power of disposal through technological processes. Its integrity must be protected against unauthorised modification by appropriate technical and organisational measures. The statute gives joint administration by several independent participants as an example; it does not prescribe that example as the only possible design.

The content of the rights, the ledger’s functioning and the registration agreement must be recorded in the ledger or linked accompanying data. Creditors must be able to inspect relevant information and entries and verify the integrity of the contents relating to them without third-party intervention. The obligor must ensure appropriate organisation and operation in accordance with the registration agreement at all times.

**Transfer and reliance**

Article 973f makes transfer subject to the registration agreement. Article 973e protects an acquirer who obtains the security from the creditor shown in the ledger even if that seller lacked authority to dispose, unless the acquirer acted in bad faith or with gross negligence. This is a qualified good-faith acquisition rule, not a general guarantee that every transfer is valid or every investor loss is recoverable.

Article 973e also addresses performance to the registered creditor and the objections available to the obligor. For executive review, ask advisers to explain how the payment process identifies the relevant creditor and updates the ledger. Avoid replacing the statutory qualifications with an unqualified claim that the register is always conclusive.

**Collateral, loss and disclosure**

Article 973g permits collateral without transferring the security where the collateral is visible in the ledger and only the collateral recipient can dispose in default. Article 973h allows judicial cancellation where original power of disposal and its loss are credibly demonstrated. Article 973i requires information on the right, ledger operation and protective measures, with liability for deficient information subject to the statutory due-diligence defence; agreements limiting or excluding that liability are void.

Recommend a documented review connecting each requirement to contractual wording, technical evidence and an accountable owner. Test the ability to inspect linked documents and retain their relevant versions. Treat unresolved inconsistencies between the agreement and implementation as a reason to withhold launch approval.

**For your next committee meeting**

• Can holders verify their relevant entries without relying on discretionary operator assistance?
• Do transfer, collateral and recovery procedures match the registration agreement?
• Who maintains the disclosures required by Article 973i?`,
      "flashCards": [
        {
          "front": "Article 973d",
          "back": "Defines ledger-based securities and the agreement, ledger and organisational requirements."
        },
        {
          "front": "Article 973e",
          "back": "Addresses performance, qualified good-faith acquisition and the obligor’s available objections."
        },
        {
          "front": "Article 973f",
          "back": "Makes transfer subject to the registration agreement and contains further rules on dispositions."
        },
        {
          "front": "Article 973h",
          "back": "Allows judicial cancellation on credible evidence of original power of disposal and its loss."
        },
        {
          "front": "Article 973i",
          "back": "Requires information on rights, ledger operation and protection; statutory liability cannot be contractually excluded."
        }
      ],
      "quiz": [
        {
          "question": "A ledger lets only the obligor dispose of investor rights. What is the concern?",
          "options": [
            "Its name is too technical",
            "Its unit size is too large",
            "It conflicts with the creditor-disposal requirement",
            "It necessarily creates a bank deposit"
          ],
          "correctIndex": 2,
          "explanation": "Article 973d requires technological power of disposal for creditors, not the obligor."
        },
        {
          "question": "Which description of good-faith acquisition is accurate?",
          "options": [
            "Protection is qualified by bad faith or gross negligence",
            "Every acquisition is protected",
            "Only the issuer can acquire",
            "Protection guarantees repayment"
          ],
          "correctIndex": 0,
          "explanation": "Article 973e protects reliance subject to the stated qualifications, not issuer performance."
        },
        {
          "question": "What should govern the transfer procedure?",
          "options": [
            "Only the software developer’s preference",
            "Only the trading screen",
            "Only a payment notification",
            "The registration agreement and applicable law"
          ],
          "correctIndex": 3,
          "explanation": "Article 973f makes the registration agreement central to transfer."
        },
        {
          "question": "A supplier proposes excluding all Article 973i liability. What should the committee recognise?",
          "options": [
            "Such exclusions are mandatory",
            "Agreements limiting or excluding that statutory liability are void",
            "Liability disappears on a public ledger",
            "Only retail holders receive information"
          ],
          "correctIndex": 1,
          "explanation": "Article 973i expressly prevents contractual limitation or exclusion of the liability it establishes."
        }
      ]
    },
    {
      "id": "swiss-dlt-framework-3",
      "title": "Insolvency protection, custody and infrastructure rights",
      "duration": "12 min",
      "content": `**Separate custody failure from issuer failure**

Insolvency protection must be analysed against the failure being considered. A right to recover assets from a failed custodian is not a guarantee that the issuer will honour its payment obligations. For executive review, draw separate scenarios for custodian failure, issuer default and loss of access. Ask for the contractual and statutory basis of each proposed remedy rather than accepting a general assurance of bankruptcy protection.

Article 242a of the Debt Enforcement and Bankruptcy Act concerns surrender of crypto-based assets over which the bankrupt has power of disposal and which a third party claims. The claim is justified where the bankrupt undertook to hold them ready for that third party at all times and they are individually allocated, or allocated to a community with the claimant’s share clearly identifiable. An omnibus arrangement is therefore not automatically excluded, but clear allocation matters.

The bankruptcy administration decides the claim. If it rejects the claim, the claimant is given twenty days to bring proceedings; failure to do so forfeits the claim. The requesting party bears surrender costs and may be required to advance them. Recovery should not be presented as costless or instantaneous.

**Assets and data have different provisions**

Article 242b concerns access to, or release of, data under the estate’s power of disposal where a third party proves a legal or contractual entitlement. It is not a second version of asset segregation. Recommend retaining rights documentation, allocation records and usable exports before failure, while ensuring the entitlement to necessary data is documented.

For banks, Article 16 number 1bis of the Banking Act addresses qualifying crypto-based custody assets, including the undertaking to keep them available and the allocation conditions. Article 37d governs segregation of custody assets. FINMA Guidance 01/2026 explains custody risks and supervisory treatment, including issues where custody is delegated abroad. Require review of the actual custody chain and applicable foreign protection rather than assuming Swiss rules follow the assets everywhere.

**What a fraction represents**

In an infrastructure financing, define fractional participation by reference to the claim or company interest actually issued. Dividing a repayment claim into smaller units does not, by that step alone, give holders ownership of corresponding physical sections of a water installation. Nor does custody segregation convert an unsecured issuer claim into security over infrastructure.

Use a rights diagram showing the physical asset owner, issuer, custodian and holders. Ask advisers to distinguish the claim’s rank, any collateral and any corporate participation. Avoid using the word ownership without identifying its object and legal basis.

**For your next committee meeting**

• Can the custodian prove each holder’s allocation in a failure scenario?
• Which recovery rights concern assets and which concern data?
• What precisely is fractionalised, and what remains owned by the infrastructure operator?`,
      "flashCards": [
        {
          "front": "Article 242a",
          "back": "Surrender of qualifying crypto-based assets, subject to availability and identifiable allocation conditions."
        },
        {
          "front": "Article 242b",
          "back": "Access to or release of data based on a proven legal or contractual entitlement."
        },
        {
          "front": "Omnibus allocation",
          "back": "Community custody can qualify where the claimant’s share is clearly identifiable and other conditions are met."
        },
        {
          "front": "Bank custody assets",
          "back": "Banking Act Article 16 no. 1bis defines qualifying crypto-based custody assets; Article 37d addresses segregation."
        },
        {
          "front": "Fractional claim",
          "back": "A smaller unit of an enforceable claim, not automatically a proprietary share in physical infrastructure."
        }
      ],
      "quiz": [
        {
          "question": "A custodian offers omnibus holding. What is the key assessment?",
          "options": [
            "Reject it solely because it is pooled",
            "Check availability and clear attribution of each holder’s share",
            "Assume no records are needed",
            "Treat it as deposit insurance"
          ],
          "correctIndex": 1,
          "explanation": "Article 242a permits community allocation where the claimant’s share is clear and the other conditions hold."
        },
        {
          "question": "What does custody segregation not establish?",
          "options": [
            "A statutory recovery route",
            "The relevance of allocation evidence",
            "A distinction from data access",
            "That the issuer can repay its debt"
          ],
          "correctIndex": 3,
          "explanation": "Custodian protection does not cure issuer default."
        },
        {
          "question": "A holder buys one small unit of a project loan. What follows without additional rights?",
          "options": [
            "A fraction of the defined claim, not physical ownership of the works",
            "Ownership of a matching pipe section",
            "A concession to operate the system",
            "A guarantee by the custodian"
          ],
          "correctIndex": 0,
          "explanation": "The legal object being divided is the claim."
        },
        {
          "question": "Which provision concerns access to data in the estate’s control?",
          "options": [
            "Article 973g only",
            "The prospectus exemption alone",
            "Article 242b",
            "Only the project budget"
          ],
          "correctIndex": 2,
          "explanation": "Article 242b requires a demonstrated legal or contractual entitlement to the data."
        }
      ]
    },
    {
      "id": "swiss-dlt-framework-4",
      "title": "Trading venues, offering rules and anti-money-laundering",
      "duration": "12 min",
      "content": `**Three distinct regulatory questions**

Separate the venue’s authorisation, the offer’s disclosure requirements and the intermediary’s anti-money-laundering obligations. Evidence addressing one does not resolve the others. A committee paper should identify who operates the venue, who makes the offer and who performs the relevant intermediary activities, with a specific legal assessment for each role.

The Financial Market Infrastructure Act provides the DLT trading-facility category in Articles 73a onwards. FINMA announced on 18 March 2025 that it had licensed BX Digital as the first DLT trading facility. The announcement describes a small DLT trading facility aimed at supervised participants, usually banks, and states that BX Digital does not offer custody. It also describes settlement through a public blockchain connected to the Swiss Interbank Clearing payment system. This is a verified grant, not a claim that every digital-securities venue holds that category of licence.

**Assess the offer, not the label**

Article 35 of the Financial Services Act establishes the prospectus duty for public securities offers in Switzerland and applications for admission to trading; it also applies specified provisions by analogy to admission of DLT securities to a DLT trading facility. Article 36 provides principal offer exemptions:

• Offers solely to professional clients.
• Offers addressed to fewer than 500 investors.
• Offers to investors acquiring at least CHF 100,000 of securities.
• A minimum denomination of CHF 100,000 per unit.
• A total offer value not exceeding CHF 8 million over twelve months.

Article 37 also exempts certain securities, including those issued by, or carrying an unlimited and irrevocable guarantee from, the Confederation or cantons. Do not extend that wording automatically to every municipality or municipally owned company. Article 38 addresses admission exemptions. Document the particular provision relied on and check its conditions against the actual distribution and admission plan.

**Identity and transaction controls remain**

FINMA Guidance 02/2019 on payments on the blockchain applies a technology-neutral approach. It describes customer identification, beneficial-owner identification, risk-based monitoring and suspicious-activity reporting obligations for service providers within scope. A publicly visible address does not itself establish the identity of its controller or beneficial owner.

Recommend an allocation of onboarding, screening, monitoring, reporting and record responsibilities before distribution. Confirm which entities fall within the Anti-Money Laundering Act and the applicable supervisory arrangement. A prospectus exemption should not be presented as an exemption from those separate obligations. Obtain updated transaction-specific advice before relying on any exemption or service-provider authorisation.

**For your next committee meeting**

• What exact licence covers the proposed venue’s actual services?
• Which prospectus provision applies to our offer and any admission?
• Who identifies investors and beneficial owners and handles suspicious activity?`,
      "flashCards": [
        {
          "front": "DLT trading facility",
          "back": "A FinMIA financial market infrastructure category for DLT securities, governed by Articles 73a onwards."
        },
        {
          "front": "Verified licence grant",
          "back": "FINMA announced BX Digital’s first DLT trading-facility licence on 18 March 2025; the announced service does not include custody."
        },
        {
          "front": "Prospectus duty",
          "back": "FinSA Article 35 governs public securities offers and trading admission, with statutory exemptions."
        },
        {
          "front": "Offer exemptions",
          "back": "FinSA Article 36 includes professional-only, fewer-than-500 and specified CHF threshold exemptions."
        },
        {
          "front": "AMLA touchpoints",
          "back": "For entities within scope: identification, beneficial-owner checks, risk-based monitoring and suspicious-activity reporting."
        }
      ],
      "quiz": [
        {
          "question": "An offer is prospectus-exempt. What follows for AML review?",
          "options": [
            "No identification is needed",
            "Only the ledger operator matters",
            "All investors become professional",
            "AMLA applicability still requires separate assessment"
          ],
          "correctIndex": 3,
          "explanation": "Disclosure exemptions and intermediary AML obligations are separate legal questions."
        },
        {
          "question": "A municipal company cites the cantonal issuer exemption. What should be checked?",
          "options": [
            "Whether the statutory issuer or guarantee conditions actually apply",
            "Whether its logo resembles the canton’s",
            "Whether it uses a public ledger",
            "Whether it has fewer directors"
          ],
          "correctIndex": 0,
          "explanation": "Public ownership alone should not be substituted for Article 37’s wording."
        },
        {
          "question": "What does the verified BX Digital announcement support?",
          "options": [
            "A custody service for every investor",
            "A universal licence for all digital venues",
            "A specific DLT trading-facility licence, with stated service limits",
            "Exemption from all offering rules"
          ],
          "correctIndex": 2,
          "explanation": "The announcement concerns a particular licensed entity and describes its service scope."
        },
        {
          "question": "A transfer comes from a visible ledger address. What is still needed where AML duties apply?",
          "options": [
            "Only confirmation that the address exists",
            "Appropriate customer and beneficial-owner identification",
            "No further information",
            "A larger minimum investment"
          ],
          "correctIndex": 1,
          "explanation": "Address visibility is not the same as verified identity and beneficial ownership."
        }
      ]
    },
    {
      "id": "swiss-dlt-framework-5",
      "title": "Data protection, identity and public-sector compliance",
      "duration": "12 min",
      "content": `**Start with the competent data-protection regime**

The revised Federal Act on Data Protection entered into force on 1 September 2023. The Federal Data Protection and Information Commissioner supervises private parties and federal bodies; municipal and cantonal authorities fall under the relevant cantonal or municipal supervisory authorities. A programme involving a municipality, a private operator and a bank should therefore map applicable responsibilities rather than assume that one federal assessment covers every participant.

Recommend a data inventory before choosing which information to place in a ledger. Identify the purpose, responsible body, recipients, access controls, retention approach and correction process for every field. Keep investor identity evidence separate from transaction references wherever the legal and operating design permits. Treat any claim that a reference is anonymous as requiring a documented assessment, not as an automatic consequence of removing a name.

**Design for correction and restricted disclosure**

If a ledger is designed to resist alteration, ask how the programme will manage inaccurate personal information, access requests and retention limits without relying on deletion of historical entries. As a design recommendation, minimise personal information in shared records and assess whether controlled off-ledger storage can meet the purpose. Do not assume that hashing or encryption alone resolves every data-protection question.

Have the responsible advisers assess the proposed architecture under the applicable law before recording live personal information. Ask the operator to demonstrate who can see identity documents, who can link a transaction reference to an individual and what happens when access should cease. These are recommended review questions, not a legal conclusion that one storage pattern is compliant.

**The state e-ID: position at 11 December 2026**

Parliament adopted the Federal Act on Electronic Identity and Other Electronic Credentials on 20 December 2024. The official programme describes swiyu as the associated trust infrastructure and wallet environment. The June 2026 update distinguished the public-beta test environment from future operational infrastructure and postponed e-ID introduction for additional security work.

The Federal Council’s 4 December 2026 update places introduction of the e-ID trust infrastructure in 2027. It states that issuing e-IDs will begin once the necessary security measures are in place. Accordingly, do not describe the state e-ID as already launched for production use in December 2026 or promise a fixed issuance date. A test credential or available wallet is not evidence that state e-ID issuance has begun.

Plan identity integration as a dependency with a fallback. Ask intermediaries to confirm how any future credential would support, rather than automatically replace, their identification and beneficial-owner obligations. Preserve an alternative onboarding process while official availability and acceptance conditions remain unresolved.

**For your next committee meeting**

• Which authority supervises each participant’s data processing?
• What personal information can we avoid placing in shared ledger records?
• Can onboarding proceed lawfully if state e-ID issuance is not yet available?`,
      "flashCards": [
        {
          "front": "Revised FADP",
          "back": "The revised Federal Act on Data Protection entered into force on 1 September 2023."
        },
        {
          "front": "Public-sector supervision",
          "back": "Cantonal and municipal authorities’ data processing falls under the relevant cantonal or municipal supervisory authorities."
        },
        {
          "front": "e-ID legal basis",
          "back": "The Federal Act on Electronic Identity and Other Electronic Credentials was adopted on 20 December 2024."
        },
        {
          "front": "swiyu",
          "back": "The state programme’s trust infrastructure and wallet environment; a test credential is not proof of production e-ID issuance."
        },
        {
          "front": "December 2026 status",
          "back": "The 4 December update schedules trust infrastructure introduction for 2027; e-ID issuance awaits necessary security measures."
        }
      ],
      "quiz": [
        {
          "question": "A municipality and private bank share a programme. What is the right approach?",
          "options": [
            "Assume only municipal rules apply",
            "Map the applicable regime and responsibilities for each participant",
            "Assume federal supervision covers both identically",
            "Let the supplier choose the law"
          ],
          "correctIndex": 1,
          "explanation": "Federal and cantonal or municipal supervisory responsibilities must be distinguished."
        },
        {
          "question": "What should be said about state e-ID availability in December 2026?",
          "options": [
            "It is available to every issuer",
            "It replaces all bank identification",
            "A fixed issue date is guaranteed",
            "Issuance remains dependent on security measures; infrastructure introduction is planned for 2027"
          ],
          "correctIndex": 3,
          "explanation": "This reflects the official 4 December 2026 update rather than an earlier launch expectation."
        },
        {
          "question": "Which is the strongest response to immutable-ledger privacy concerns?",
          "options": [
            "Minimise shared personal data and assess correction and retention arrangements",
            "Assume removing names proves anonymity",
            "Publish identity documents for transparency",
            "Rely only on the ledger’s brand"
          ],
          "correctIndex": 0,
          "explanation": "The data design and rights-handling arrangements require explicit assessment."
        },
        {
          "question": "A swiyu test credential works in a demonstration. What can the team conclude?",
          "options": [
            "State e-ID issuance is complete",
            "AMLA duties no longer apply",
            "The tested integration worked, not that production e-ID is available",
            "All public bodies must accept it"
          ],
          "correctIndex": 2,
          "explanation": "A successful test does not establish production issuance or universal acceptance."
        }
      ]
    }
  ]
};
