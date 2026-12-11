import type { LearningModule } from "@/data/learningModules";

export const hederaForInstitutions: LearningModule = {
  id: "hedera-for-institutions",
  title: "Hedera for Institutions",
  subtitle: "Network assurance, governance and issuer controls",
  description: "A decision framework for assessing Hedera infrastructure: consensus, costs, accountability, native issuer services and defensible sustainability reporting.",
  icon: "network",
  audience: "Municipal executives, infrastructure operators, treasury, risk and compliance leaders",
  outcomes: ["Assess what consensus and finality do and do not assure.", "Build a defensible operating budget and governance review.", "Specify issuer controls and evidence requirements.", "Challenge sustainability claims against their measurement boundaries."],
  chapters: [{
    id: "hedera-for-institutions-1",
    title: "The network in plain language",
    duration: "12 min",
    content: `**A shared record, not a substitute for public authority**

Hedera is a public distributed ledger using hashgraph consensus. For an institution, the relevant proposition is a shared ordering of transactions across independently operated computers, rather than a database controlled by one application supplier. Public access does not mean that every participant may operate a consensus node: the Council describes the current node model as permissioned.

Hashgraph combines a record of communication between nodes with a consensus algorithm. Nodes exchange information through gossip. The resulting history lets them calculate votes without transmitting a separate voting message for every decision. Consensus establishes an agreed transaction order and timestamps; application services then apply their rules to that order. This distinction matters when separating network assurance from the correctness of a municipal workflow.

**What asynchronous Byzantine fault tolerance means**

Hedera documents hashgraph as asynchronously Byzantine fault tolerant, or aBFT. The stated assumptions include more than two thirds of participating consensus weight following the protocol and repeatedly transmitted messages eventually getting through. Within those assumptions, dishonest participants cannot make honest participants settle on conflicting histories. Once consensus is reached, it cannot subsequently be changed by a small malicious group.

Asynchronous means the security argument does not depend on a fixed upper limit for message delivery. It does not mean messages arrive instantly, nor that service can continue normally through an indefinite communications failure. Separate agreement on history from timely availability. A procurement specification should therefore request incident procedures, recovery objectives and independent monitoring rather than treating an algorithmic property as an uptime commitment.

**The institutional assurance boundary**

Consensus establishes agreement about submitted information. It does not establish that a volunteer attended an event, a sensor was calibrated, an officer held lawful authority or an asset legally belongs to an issuer. Those questions need evidence and controls outside consensus. Equally, a valid signature should not be treated as proof that the person controlling the key was entitled to approve the underlying expenditure.

For design purposes, separate three layers: the ledger's ordering and execution rules; the application’s permissions and evidence; and the institution’s legal mandate and financial accountability. Require an owner and an assurance method for each. Prefer a conventional database where shared verification adds no material benefit. Where a public ledger is justified, specify which records must be independently verifiable and which information should remain outside the public record.

**For your next committee meeting**

• Which disagreement between institutions would a shared transaction history resolve?
• What evidence remains necessary even after a transaction reaches consensus?
• Who owns continuity arrangements when the application or network is unavailable?`,
    flashCards: [{
      front: "Public ledger",
      back: "A shared ledger accessible for public use; public use does not imply unrestricted participation as a consensus-node operator."
    }, {
      front: "Hashgraph",
      back: "A communication-history data structure and consensus algorithm using gossip and virtual voting."
    }, {
      front: "aBFT",
      back: "Agreement despite Byzantine behaviour under stated honesty and eventual-delivery assumptions; not a promise of uninterrupted service."
    }, {
      front: "Consensus boundary",
      back: "Consensus agrees submitted transactions and their order; it does not verify the truth or legal authority of underlying events."
    }, {
      front: "Permissioned node set",
      back: "Consensus-node operation is restricted to authorised operators rather than open to any participant."
    }],
    quiz: [{
      question: "A ledger confirms that a conservation report was submitted. What has this established?",
      options: ["That the ecological outcome is independently verified", "That the report complies with every applicable law", "That the submitted record entered the agreed history", "That the officer had budget authority"],
      correctIndex: 2,
      explanation: "Consensus establishes the shared record. Evidence quality, lawful authority and ecological outcomes require separate assessment."
    }, {
      question: "How should an executive interpret asynchronous fault tolerance?",
      options: ["As security without a fixed delivery-time assumption, subject to eventual communication", "As a guarantee that every transaction completes immediately", "As the removal of all networking dependencies", "As permission for any organisation to operate a consensus node"],
      correctIndex: 0,
      explanation: "Asynchronous security does not impose a fixed message-delivery bound. It is not an unlimited availability guarantee."
    }, {
      question: "Which proposal best respects the assurance boundary?",
      options: ["Replace attendance checks with transaction timestamps", "Treat possession of a signing key as legal authority", "Remove operational monitoring because consensus is secure", "Combine ledger evidence with attendance controls and delegated approvals"],
      correctIndex: 3,
      explanation: "The network record complements, rather than replaces, operational evidence and institutional authority."
    }, {
      question: "When is a conventional database the stronger starting point?",
      options: ["Whenever the policy has an environmental objective", "When no material need for shared independent verification is identified", "Whenever transactions are digitally signed", "When multiple staff need access"],
      correctIndex: 1,
      explanation: "The architecture should solve a demonstrated assurance problem. A public ledger is not an objective in itself."
    }]
  }, {
    id: "hedera-for-institutions-2",
    title: "Finality and cost predictability",
    duration: "12 min",
    content: `**Finality is an operational property**

Hedera documents consensus finality within seconds: once consensus is reached, the agreed history is not subject to competing-chain reorganisation. This is deterministic finality, distinct from probabilistic finality, where confidence increases as further confirmations accumulate. Do not generalise this comparison to every other ledger: different systems use different finality mechanisms.

For a treasury team, the useful question is when an application can treat a transaction as definitively executed. A submission acknowledgement alone is insufficient. Require the system to inspect the consensus result and distinguish successful execution from failure. Network finality also differs from completion of a bank payment, legal discharge of an obligation or the correction of a mistaken instruction. Define those milestones separately in operating procedures.

**Dollar-denominated fees, paid in HBAR**

The official fee schedule expresses prices in US dollars and charges them in HBAR using the network exchange rate. Its published base estimates include USD 0.0001 for CryptoTransfer, USD 0.001 for TokenTransfer, USD 0.0008 for ConsensusSubmitMessage and USD 1.00 for TokenCreate without custom fees. These are service-specific starting points, not a universal transaction price.

The documentation describes a base-fee-plus-extras model. Additional signatures, data and other transaction characteristics can increase charges. Smart-contract execution adds gas-related costs. High-volume entity creation can use variable-rate pricing. The schedule expressly warns that fees may change. Accordingly, fixed dollar denomination improves modelling but does not constitute a contractual price freeze over a multi-year public budget.

**Build a complete cost envelope**

Request a transaction inventory covering issuance, transfers, audit messages, administrative actions and exceptional handling. Model each with its applicable assumptions. Separate network charges from integration, hosting, support, custody, assurance and exit costs. For a Swiss-franc budget, include dollar-to-franc exposure as well as policy changes and volume uncertainty. Revalidate estimates against representative transactions before authorising production expenditure.

HBAR exposure remains because fees are paid in HBAR and fee-paying accounts must remain funded. A prudent operating design can use limited working balances, controlled replenishment and transaction fee ceilings. Alternatively, an operator may contract with a provider to manage fee funding. These are treasury and service-design options, not assurances supplied by consensus. Specify ownership of balances, replenishment triggers, access controls and responsibility for failed submissions.

Do not assume that a fixed denomination removes every source of financial variability. Ask finance to approve the assumptions, not merely the headline unit fee, and ask operations to demonstrate the consequences of an exhausted fee account.

**For your next committee meeting**

• Which finality milestone authorises fulfilment or accounting recognition?
• What assumptions drive the full multi-year cost envelope?
• Who replenishes fee balances and absorbs residual exchange-rate exposure?`,
    flashCards: [{
      front: "Deterministic finality",
      back: "Once consensus is reached, the agreed transaction history does not rely on accumulating probabilistic confirmations."
    }, {
      front: "Published base fee",
      back: "A starting estimate for a defined operation; transaction characteristics and applicable extras can increase the actual charge."
    }, {
      front: "USD denomination",
      back: "Hedera quotes network fees in US dollars and converts them into HBAR for payment."
    }, {
      front: "Residual HBAR exposure",
      back: "Fee-paying balances still require HBAR funding and controlled replenishment, even though fees are dollar-denominated."
    }, {
      front: "Budget envelope",
      back: "A forecast combining usage, network fees, exchange rates, operations, assurance and contingency rather than unit fees alone."
    }],
    quiz: [{
      question: "A supplier calls dollar-denominated fees a five-year price guarantee. What is the correct response?",
      options: ["Accept because denomination prevents repricing", "Ask only for a larger HBAR balance", "Ignore service-specific extras", "Require assumptions and change provisions because the schedule can change"],
      correctIndex: 3,
      explanation: "Dollar denomination supports modelling, but the official schedule expressly permits changes and service-specific extras."
    }, {
      question: "Which event is the strongest basis for application fulfilment?",
      options: ["Receipt of an unsigned request", "A successful consensus execution result under the agreed procedure", "Display of a pending transaction", "Purchase of fee currency"],
      correctIndex: 1,
      explanation: "A submission acknowledgement is not proof of successful execution. Fulfilment should follow the defined successful-consensus milestone."
    }, {
      question: "What remains relevant to a Swiss-franc budget?",
      options: ["Usage, schedule changes, dollar-franc conversion and fee-account funding", "Only the published CryptoTransfer base fee", "Only the number of registered users", "No exchange-rate assumptions because fees are fixed"],
      correctIndex: 0,
      explanation: "Dollar pricing does not remove currency conversion, usage uncertainty or working-balance management."
    }, {
      question: "Which fee-control design is most defensible?",
      options: ["Unlimited balances to avoid interruptions", "No fee ceilings because unit prices are small", "Limited balances, replenishment controls and failure monitoring", "A promise that fee funding will never fail"],
      correctIndex: 2,
      explanation: "Controlled balances and replenishment reduce exposure while supporting continuity. The institution still needs explicit failure handling."
    }]
  }, {
    id: "hedera-for-institutions-3",
    title: "Governance and accountability",
    duration: "12 min",
    content: `**Separate the governing institutions**

The Hedera Council sets network direction, including technology, pricing and security decisions. Its official website describes membership spanning corporations, universities and other organisations across industries and geographies. The current site reports 34 organisations across 13 industries. Its membership history also records 2026 additions including FedEx, McLaren Racing, Accenture and Apex Group. Treat the published count as the Council's report, not an independently reconciled register of voting seats.

Current composition is better assessed through the live member roster and governing agreement than through a historical announcement alone. Relevant institutional categories include technology, financial services, telecommunications, energy, logistics and higher education. A review should distinguish Council members from Strategic and Community Partners: the Council states that only members run network nodes, approve technology updates and have voting rights.

**Terms, votes and evidence**

The Council describes members as serving up to two consecutive three-year terms. Members have equal voting rights, and the LLC Agreement governs membership and decision procedures. Committees provide specialised oversight; the website says committee membership is selected through annual elections. Governance discussions and decisions are documented in published meeting minutes.

For a board paper, do not reduce these arrangements to a claim that every decision is unanimous or that all matters use the same threshold. Review the agreement for the relevant decision type and inspect minutes for evidence of practice. Identify who can change fees, approve software updates and respond to incidents. Equal voting rights are a governance characteristic, not a substitute for assessing concentration, conflicts or institutional continuity.

**Swiss association and open-source stewardship**

The Hashgraph Association describes itself as a Swiss non-profit supporting adoption through funding, education and venture programmes. Its Swiss location does not make it the network regulator or confer Swiss regulatory approval on applications. Distinguish ecosystem support from network governance and from the public authority's own accountability.

The Council states that the Hedera codebase is open source and managed as Project Hiero under Linux Foundation Decentralized Trust. Open-source stewardship concerns software development and participation. Decisions about operating the public network remain a separate governance question. Open code should therefore be evaluated alongside release management, supported versions and the institution's ability to maintain or replace integrations.

**The practical limitation**

Consensus nodes currently operate on a permissioned model. Public access and open-source software do not make node admission unrestricted. A defensible assessment should acknowledge that limitation, review dependence on the authorised operators and specify application portability, data export and service continuity arrangements before commitment.

**For your next committee meeting**

• Which decisions affect our costs, continuity and control environment?
• Have we reviewed current members, voting rules and recent minutes?
• Can we export evidence and replace suppliers without losing accountability?`,
    flashCards: [{
      front: "Hedera Council",
      back: "The network governing body responsible for strategic matters including technology, pricing and security."
    }, {
      front: "Member versus partner",
      back: "Council members have voting and node-operation roles; Strategic and Community Partners are distinct participation categories."
    }, {
      front: "Term limits",
      back: "The Council describes member service as up to two consecutive three-year terms."
    }, {
      front: "Project Hiero",
      back: "The open-source project managing the Hedera codebase under Linux Foundation Decentralized Trust."
    }, {
      front: "The Hashgraph Association",
      back: "A Swiss non-profit supporting Hedera adoption through funding, education and venture programmes; not a regulatory approval body."
    }],
    quiz: [{
      question: "A proposal says a Swiss ecosystem association guarantees regulatory acceptability. What should the committee conclude?",
      options: ["Swiss location makes all applications authorised", "Association support replaces municipal legal advice", "Ecosystem support is distinct from regulatory approval", "The association operates every consensus node"],
      correctIndex: 2,
      explanation: "The association’s adoption role must not be confused with regulation or the municipality’s own legal duties."
    }, {
      question: "Which evidence best tests how a relevant governance decision is made?",
      options: ["The governing agreement and published meeting minutes", "A general decentralisation slogan", "The application supplier’s logo collection", "A single membership announcement"],
      correctIndex: 0,
      explanation: "The agreement supplies decision rules and minutes provide evidence of governance practice."
    }, {
      question: "Why is open-source stewardship insufficient to establish unrestricted network participation?",
      options: ["Open source prevents software inspection", "All partners automatically gain voting rights", "Software licences determine municipal powers", "Code participation and consensus-node admission are separate matters"],
      correctIndex: 3,
      explanation: "Open code does not remove the currently permissioned node model."
    }, {
      question: "How should the reported Council size be used?",
      options: ["As an immutable capacity commitment", "As an attributed snapshot checked against the live roster", "As proof of unanimous voting", "As evidence that partners are voting members"],
      correctIndex: 1,
      explanation: "Membership changes and participation categories differ. Attribute the count and check current governing records."
    }]
  }, {
    id: "hedera-for-institutions-4",
    title: "Native services for regulated issuers",
    duration: "12 min",
    content: `**Start with the rights and control model**

Hedera Token Service, or HTS, supports native fungible and non-fungible tokens without requiring a bespoke token smart contract. Its configurable keys provide technical controls that can support an issuer's operating model. They do not determine the legal classification of the instrument, perform customer due diligence or supply authority to exercise an intervention.

A KYC key authorises granting or revoking an account's KYC status for the token. A freeze key controls an account's ability to transact that token; a pause key stops token operations more broadly. A wipe key permits removal of token holdings from an account under the service rules. A supply key controls minting and burning. An admin key supports permitted changes to token configuration. Treat each as a separately justified power with named custodians, approval thresholds and evidence requirements.

Key configuration is consequential. Hedera's creation documentation warns that omitted key types cannot simply be added later. Accordingly, do not promise recovery, freezing or additional issuance until the actual token configuration has been inspected. A service capability available in HTS may be absent from a particular issued token.

**Fees and audit evidence**

HTS supports custom fees, applied under configured transfer rules. These should be distinguished from network transaction fees. For an institution, specify who receives them, how they are disclosed and how exceptions are handled. Test the resulting financial flows rather than assuming a nominal transfer amount equals every party's final balance change.

Hedera Consensus Service, or HCS, supplies ordered messages with consensus timestamps, sequence numbers and a running hash. It can anchor an audit trail that links decisions to supporting evidence retained elsewhere. The official audit-trail example is explicitly a conceptual test-network demonstration, not a production blueprint. Treat it as an architectural illustration requiring independent implementation assurance.

**Contracts, approvals and tooling**

Hedera supports EVM smart contracts for programmable workflows and integration with native services. More programmability should trigger more attention to testing, access control and code assurance, not less. Scheduled transactions let required signatures be collected on the network; execution can occur after sufficient signatures or, when configured, at expiry. Expiry and execution conditions remain important operational constraints.

Official documentation also describes Asset Tokenization Studio as open-source tooling for issuing and managing digital securities. A toolkit is a starting point for requirements analysis, not a legal opinion, production accreditation or assurance that a Swiss municipal instrument fits a foreign regulatory template. Before selection, require a service-by-service design showing which controls are native, which depend on contracts and which remain institutional procedures.

**For your next committee meeting**

• Which intervention powers are necessary, lawful and actually configured?
• Who may sign, and what evidence supports each exceptional action?
• Which demonstrations still require production engineering and independent assurance?`,
    flashCards: [{
      front: "KYC key",
      back: "A token key authorising grants or revocations of account KYC status; it does not itself perform identity checks."
    }, {
      front: "Freeze versus pause",
      back: "Freeze restricts an account for a token; pause stops token operations more broadly under service rules."
    }, {
      front: "Wipe and supply keys",
      back: "Wipe permits removal of account holdings; supply authorises minting and burning under the token configuration."
    }, {
      front: "HCS audit trail",
      back: "Ordered messages with timestamps, sequence numbers and a running hash, linked to evidence and institutional decisions."
    }, {
      front: "Scheduled transaction",
      back: "A transaction collecting required signatures on-network, with execution and expiry conditions specified by its configuration."
    }],
    quiz: [{
      question: "An issuer omitted a freeze key at creation. What is the sound conclusion?",
      options: ["Every HTS token can still be frozen by the supplier", "The actual configuration must govern promises; omitted key types cannot simply be added", "A court order automatically changes the token configuration", "The KYC key necessarily supplies every intervention power"],
      correctIndex: 1,
      explanation: "Available platform capabilities are not automatically configured powers. The creation documentation makes key choices consequential."
    }, {
      question: "Which use of a KYC key is correctly described?",
      options: ["It verifies passport authenticity", "It grants a banking licence", "It proves source of funds", "It authorises token KYC status changes following the issuer’s separate process"],
      correctIndex: 3,
      explanation: "The key controls a technical status. Identity and due-diligence processes remain separate responsibilities."
    }, {
      question: "Why review custom fees separately from network charges?",
      options: ["They create configured transfer-related financial flows to specified recipients", "They always eliminate network charges", "They are mandatory for every token", "They remove the need for merchant disclosures"],
      correctIndex: 0,
      explanation: "Custom fees follow the token’s configured rules and are distinct from paying the network for execution."
    }, {
      question: "How should an official test-network audit example be used?",
      options: ["As evidence of production certification", "As a substitute for evidence retention", "As an architectural illustration requiring production controls and assurance", "As proof that all underlying statements are true"],
      correctIndex: 2,
      explanation: "The example explicitly identifies itself as conceptual. A tamper-evident trail does not establish the truth of its inputs."
    }]
  }, {
    id: "hedera-for-institutions-5",
    title: "Sustainability and ESG reporting",
    duration: "12 min",
    content: `**Use dated figures with explicit boundaries**

Energy efficiency is relevant to infrastructure selection, but an executive paper should not substitute a promotional comparison for a measurement method. Hedera's August 2021 publication reported average energy consumption of 0.00017 kWh per transaction, calculated using the throughput and infrastructure assumptions described there. That is a dated published estimate, not a guaranteed consumption level for each subsequent transaction.

Hedera's July 2026 EcoRegistry case-study page publishes 0.000003 kWh per transaction. Published figures therefore differ. These two publisher-reported values should not be merged into a trend or presented as a single current measurement without reconciling their methodology, period and system boundary. The 2026 case-study number alone does not establish the underlying measurement year or provide an independently reproduced result.

For procurement, request the measurement period, included infrastructure, electricity assumptions and throughput denominator. Distinguish total network consumption from average consumption per transaction and from the incremental consumption associated with additional activity. A lower average can reflect a different denominator as well as changed infrastructure. Avoid comparisons with other systems unless their boundaries and reporting periods are genuinely comparable.

**Carbon claims require separate evidence**

Hedera's 2021 publication describes a commitment to carbon-negative network operations through quarterly offset purchases based on third-party assessments. Its sustainability page continues to describe that approach. Attribute this as a published claim and commitment. Do not turn it into an unqualified statement that today's network, the application or the issuing institution has no emissions.

For institutional reporting, request the relevant emissions inventory, coverage period, purchased-credit documentation and retirement evidence. Report gross emissions separately from compensation. A network-level offset claim should not automatically be applied to hosting, end-user equipment, municipal operations or the financed activity. Require responsibility for reviewing the evidence before public environmental claims are approved.

**Guardian and the evidence chain**

Hedera describes Guardian as an open-source framework for digitising environmental policies and supporting digital measurement, reporting and verification. Its policy-driven workflows can connect evidence, review steps and verifiable digital records. That architecture can support traceability; it cannot by itself establish sensor accuracy, ecological additionality or the independence of a verifier.

For a proposed green bond, consider using such workflows to link eligible expenditure, allocation decisions and impact evidence. This is an architectural option, not proof that the bond is green or compliant. Require an agreed methodology, responsible reviewers, correction procedures and access to underlying evidence. The investment case should identify a concrete assurance improvement beyond simply publishing a record on a ledger.

**For your next committee meeting**

• Which dated measurement and system boundary support our environmental statements?
• What evidence substantiates any offset claim for the reporting period?
• Which impact assertions still require independent measurement and review?`,
    flashCards: [{
      front: "Dated energy estimate",
      back: "An energy-per-transaction figure tied to a publisher, period, denominator and system boundary, not a timeless network constant."
    }, {
      front: "Average versus marginal energy",
      back: "Average divides consumption by activity; marginal concerns additional consumption associated with additional activity."
    }, {
      front: "Offset claim",
      back: "A statement about compensating emissions that requires period-specific scope, credit and retirement evidence."
    }, {
      front: "Guardian",
      back: "An open-source framework for policy-driven environmental evidence workflows and digital measurement, reporting and verification."
    }, {
      front: "Green-bond evidence chain",
      back: "A proposed link between eligible expenditure, allocation decisions and impact evidence; ledger traceability alone does not establish green status."
    }],
    quiz: [{
      question: "Two publisher-reported energy figures differ. What should a board paper do?",
      options: ["Select the lower one without qualification", "Average them into a new current measurement", "Use the older one as a contractual guarantee", "Attribute both and seek reconciliation of periods and boundaries"],
      correctIndex: 3,
      explanation: "Different published estimates require methodological context. Neither selective quotation nor averaging establishes a current measurement."
    }, {
      question: "What follows from a network-level offset claim?",
      options: ["Every application has zero gross emissions", "Application and institutional boundaries still need separate assessment", "All financed activities become environmentally beneficial", "No retirement evidence is needed"],
      correctIndex: 1,
      explanation: "A network claim has a particular scope. It cannot automatically cover application hosting, institutional activity or financed outcomes."
    }, {
      question: "What can Guardian most directly improve?",
      options: ["The traceability of policy-driven evidence and review workflows", "The physical accuracy of every sensor without testing", "The automatic legal approval of a green bond", "The elimination of independent verification"],
      correctIndex: 0,
      explanation: "Guardian supports evidence workflows. Physical measurement, methodology and verification still require separate controls."
    }, {
      question: "Which green-bond proposal is strongest?",
      options: ["Issue first and define impact later", "Treat all ledger records as verified outcomes", "Link allocation and impact evidence under an agreed methodology with independent review", "Rely solely on the network’s energy figure"],
      correctIndex: 2,
      explanation: "A defensible proposal connects expenditure, methodology and evidence. Network characteristics do not establish the environmental merits of a bond."
    }]
  }]
};
