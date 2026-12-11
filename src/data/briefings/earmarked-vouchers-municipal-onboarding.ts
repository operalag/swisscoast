import type { LearningModule } from "@/data/learningModules";

export const earmarkedVouchersMunicipalOnboarding: LearningModule = {
  id: "earmarked-vouchers-municipal-onboarding",
  title: "Earmarked Vouchers and Municipal Onboarding",
  subtitle: "Purpose, controls and a practical municipal pathway",
  description: "A municipal decision framework for purpose-bound vouchers, using the attributed Muri BIDI example to examine legal framing, onboarding, financial controls and impact evidence.",
  icon: "ticket",
  audience: "Municipal executives, programme owners, finance, procurement, data protection and merchant-service teams",
  outcomes: ["Define an earmarked voucher and its assurance boundaries.", "Interpret the Muri example without confusing public claims and contractual rights.", "Commission legal, budget and onboarding controls.", "Set measurable outcomes and conditions for responsible expansion."],
  chapters: [{
    id: "earmarked-vouchers-municipal-onboarding-1",
    title: "Purpose-bound digital value",
    duration: "12 min",
    content: `**Begin with the policy, not the instrument**

For this briefing, earmarking means assigning value to a defined public purpose and specifying the conditions for allocation or use. Distinguish an earning condition from a spending restriction. A voucher earned through conservation work is linked to an activity, but that does not necessarily mean every subsequent purchase is restricted to environmental goods. Document exactly which restriction the proposed scheme intends to enforce.

The BIDI programme presents vouchers earned through nature-conservation work and usable at participating local businesses. That provides a concrete illustration of purpose-linked allocation and local acceptance. It is not evidence that every possible municipal voucher should use the same conditions or that BIDI technically restricts purchases to a particular product category.

**Compare the alternatives explicitly**

Use the following distinctions as design choices rather than universal legal classifications. An unrestricted cash subsidy prioritises the recipient's discretion after eligibility is established. A voucher can instead define an acceptance network or eligible expenditure, but only where its terms and operational controls actually do so. A paper voucher can embody similar policy conditions; digitisation changes administration and recordkeeping, not the authority to impose those conditions.

A general local currency proposal may prioritise circulation within an area. An earmarked voucher proposal should identify a more specific allocation or expenditure purpose. The boundary can overlap: a scheme may recognise a defined activity while also encouraging local spending. Avoid assuming that a local name, digital format or fixed reference value settles its legal treatment.

**Write a programme specification**

Before selecting technology, ask the programme owner to define:

• Who qualifies, what evidence establishes eligibility and who approves allocation.
• Which businesses or services may accept the voucher and on what terms.
• Whether transfer, expiry, refunds and exchange into francs are permitted.
• Which entity bears the obligation and how outstanding commitments are funded.

Keep policy approval, financial authorisation and technical execution separate. In a proposed conservation scheme, for example, an event organiser might confirm work, a designated officer might approve the allocation and an operator might execute the transfer. These are recommended roles, not a description of a verified deployment beyond the Muri example.

**Judge proportionality and inclusion**

Consider whether the intended policy benefit justifies the restrictions and administration. Ask how residents without suitable devices would participate and how a rejected allocation would be challenged. Specify evidence retention and corrections before launch. The decision paper should compare the proposed digital scheme with simpler cash or paper alternatives against the same objectives, costs and accountability requirements.

**For your next committee meeting**

• Are we restricting eligibility, spending, transferability or all three?
• Why is a voucher preferable to cash or a simpler administrative process?
• Who carries the outstanding obligation if the scheme closes?`,
    flashCards: [{
      front: "Earmarking",
      back: "For this briefing, assigning value to a defined public purpose with explicit allocation or use conditions."
    }, {
      front: "Earning versus spending condition",
      back: "An earning condition governs allocation; a spending condition governs subsequent use. One does not automatically imply the other."
    }, {
      front: "Acceptance network",
      back: "The businesses or services permitted or willing to accept a voucher under the scheme’s arrangements."
    }, {
      front: "Digitisation",
      back: "A change in administration and recordkeeping; not, by itself, authority to impose policy restrictions."
    }, {
      front: "Programme specification",
      back: "A statement of eligibility, acceptance, transfer, expiry, funding, responsibilities and challenge procedures."
    }],
    quiz: [{
      question: "A voucher is earned through hedge maintenance. What can safely be inferred?",
      options: ["All purchases must concern environmental goods", "The allocation is activity-linked; spending restrictions require separate evidence", "It is legal tender", "It necessarily expires annually"],
      correctIndex: 1,
      explanation: "Earning conditions and spending conditions are distinct. Neither the activity nor the label proves a product-level restriction."
    }, {
      question: "What should precede technology selection?",
      options: ["Selecting a visual identity", "Buying a large fee balance", "Publishing a launch date", "Defining the purpose, rights, obligations and operating rules"],
      correctIndex: 3,
      explanation: "The technology should implement an approved programme design rather than determine policy by default."
    }, {
      question: "Which comparison is most useful to the council?",
      options: ["Cash, paper and digital options assessed against the same policy objectives and controls", "Digital compared only with another ledger", "Paper rejected because it cannot express conditions", "Cash rejected without considering recipient needs"],
      correctIndex: 0,
      explanation: "A common decision framework tests whether additional complexity produces a worthwhile policy benefit."
    }, {
      question: "Which statement about a local voucher is defensible?",
      options: ["A local name establishes an exemption", "A fixed reference value proves a deposit", "Legal treatment depends on the actual arrangements, not the label alone", "Digitisation creates municipal spending authority"],
      correctIndex: 2,
      explanation: "Rights, flows and responsibilities need assessment. Names and formats do not settle legal classification."
    }]
  }, {
    id: "earmarked-vouchers-municipal-onboarding-2",
    title: "The Muri bei Bern model",
    duration: "12 min",
    content: `**What the programme presents**

BIDI is a project of the municipality of Muri bei Bern; Swisscoast AG operates the platform. The live programme presents BIDI as biodiversity vouchers earned through nature-conservation work, including hedge maintenance, invasive-neophyte removal and riparian restoration. It presents 1 BIDI as equal to 1 CHF at participating businesses. According to the local nature association NVV MuGüRü and the BIDI association at bidigut.ch, participants receive 10 BIDI for an hour of work. These are attributed programme descriptions, not an assessment of employment or tax treatment.

According to NVV MuGüRü's May 2026 announcement, the pilot is initially planned for one year. According to the BIDI association, Muri bei Bern backs the vouchers issued in the pilot in Swiss francs so participating businesses can exchange them. The local nature association likewise describes municipal backing and exchange into francs. These statements describe the associations' account of pilot funding, not a guaranteed settlement feature independently established from the platform.

**Distinguish public presentation from contractual rights**

According to the programme's terms, BIDI is a coupon or digital attendance record, not legal tender, a cryptocurrency or a security. The terms describe acceptance by businesses as voluntary and provide no legal entitlement to cash redemption. They also call the assigned value informative and non-binding. This briefing reports that classification as the terms' statement, not an independent legal conclusion.

The homepage's franc equivalence, the associations' backing statements and the platform terms therefore need to be read together. A municipality considering replication should obtain the actual issuer and merchant agreements, identify who owes what to whom and reconcile public communications with enforceable rights before adoption.

**Citizen, merchant and administrative pathways**

The live site provides citizen registration and a wallet, a business directory, merchant registration and a merchant dashboard login. Its merchant guidance describes automatic wallet creation, passwordless email access and a QR code for receiving vouchers. The merchant information page describes magic-link login, while the detailed wallet guide describes an emailed confirmation code. Treat these as published descriptions rather than assume that one identical authentication journey applies everywhere.

The wallet guide says the platform covers network fees. The privacy notice says ledger records contain hashes and wallet addresses, not directly identifying personal details. It also notes their public and non-deletable character. Do not equate that statement with an independent finding that addresses cannot be linked to individuals.

For municipal oversight, separate the recognition of conservation work, voucher allocation, merchant acceptance and any franc exchange. Ask for documentary evidence at each boundary. No programme-wide adoption, expenditure or impact totals are inferred here from the public business list or demonstration map.

**For your next committee meeting**

• Do public descriptions, platform terms and merchant agreements tell a consistent story?
• Which entity funds and owes any merchant exchange into francs?
• What evidence connects completed work to each authorised allocation?`,
    flashCards: [{
      front: "BIDI reference value",
      back: "The programme presents 1 BIDI as 1 CHF at participating businesses; the terms describe the assigned value as non-binding."
    }, {
      front: "Work recognition",
      back: "NVV MuGüRü and the BIDI association describe 10 BIDI per hour of conservation work."
    }, {
      front: "Pilot backing statement",
      back: "The associations describe municipal franc backing enabling merchant exchange; this is not a verified platform settlement guarantee."
    }, {
      front: "Terms and acceptance",
      back: "According to the terms, BIDI is a coupon; business acceptance is voluntary and there is no entitlement to cash redemption."
    }, {
      front: "Evidence boundary",
      back: "The public site describes workflows; it does not independently establish completed payments, adoption totals or environmental outcomes."
    }],
    quiz: [{
      question: "How should a committee read the homepage’s franc equivalence?",
      options: ["As an unconditional cash claim against the platform", "As proof of banking supervision", "Alongside the terms and separate evidence of funding and merchant rights", "As a guarantee that every business accepts BIDI"],
      correctIndex: 2,
      explanation: "Public reference value and contractual rights are different questions. The terms and associations make distinct statements requiring reconciliation."
    }, {
      question: "What is the correct attribution for pilot backing?",
      options: ["The BIDI and local nature associations describe municipal franc backing", "Consensus itself guarantees merchant reimbursement", "Every registered business has an unconditional platform claim", "The public map proves full settlement"],
      correctIndex: 0,
      explanation: "The backing description comes from the associations. It should not be converted into a platform guarantee."
    }, {
      question: "Which conclusion follows from an automatic wallet?",
      options: ["The user has completed every possible legal identity check", "The municipality has approved all transfers", "The account can never be compromised", "Wallet creation is a technical step distinct from eligibility and identity assurance"],
      correctIndex: 3,
      explanation: "Automatic provisioning does not establish policy eligibility, legal identity or continuing access security."
    }, {
      question: "Which use of the demonstration map is appropriate?",
      options: ["Report its sample counts as verified programme impact", "Treat it as an illustration, not programme-wide outcome evidence", "Use its sample locations to calculate merchant settlement", "Treat it as a financial audit"],
      correctIndex: 1,
      explanation: "The map explicitly labels its data as illustrative. It should not support adoption or impact claims."
    }]
  }, {
    id: "earmarked-vouchers-municipal-onboarding-3",
    title: "Legal and budget framing",
    duration: "12 min",
    content: `**Commission an individual legal assessment**

A Swiss municipality should obtain an assessment of the actual instrument and operating roles, not seek approval for a label. Provide counsel with issuance, funding, acceptance, transfer and franc-exchange flows; custody arrangements; terms; limits; and each entity's responsibilities. This chapter is a checklist for commissioning that assessment, not a conclusion that BIDI or another scheme is exempt from regulation.

**Anti-money-laundering and deposit questions**

The federal Anti-Money Laundering Ordinance addresses payment services and payment instruments, including certain distributed-ledger arrangements. FINMA's Anti-Money Laundering Ordinance, Article 11, provides conditional relief from due-diligence obligations for specified payment arrangements. Its limited-network provision concerns instruments usable within a defined network and includes turnover conditions. It is not a blanket statement that anything called a voucher falls outside anti-money-laundering law.

Ask counsel first which activities and entities fall within scope, then whether a particular exception or relief applies and how its conditions would be enforced. Restrictions described in a policy document should not be assumed technically effective. Adding transferability or broader acceptance should trigger reassessment.

Banking Ordinance Article 5 separately defines public deposits and exceptions, including specified small-scale funds devoted to future purchases of goods or services without interest. Deposit analysis is distinct from anti-money-laundering analysis. Identify who receives funds, whether repayment is owed and whether the arrangement meets all applicable conditions. Obtain individual advice rather than transplanting a threshold from an older enforcement example.

**Authorisation, liabilities and reconciliation**

Bern's municipal HRM2 guidance provides a balance-sheet framework for liabilities, accruals and provisions. For a proposed scheme in which the municipality owes merchant reimbursement, require finance to recognise the outstanding obligation in the municipal accounts under the applicable rules. The voucher float is not automatically free revenue merely because cash remains unspent.

Agree the account classification, recognition point, measurement, expiry treatment and supporting disclosures with finance and the municipal auditor. Do not infer the actual Muri accounting treatment from the public platform. Require a reconciliation of authorised allocations, outstanding vouchers, merchant claims and payments, together with the necessary budget and spending authorisations.

**Data protection and procurement**

Bern's cantonal data-protection law applies to municipal authorities and specifies purpose limitation and proportionality. Federal rules may govern private operators depending on their role; map responsibilities rather than applying one regime indiscriminately. Keep identifiable case files outside the public ledger and assess linkability, retention, access and processors.

Bern has implemented the revised Intercantonal Agreement on Public Procurement. Determine the applicable procedure and approvals before commissioning services. Include portability, continuity and exit requirements in the proposed specification.

**For your next committee meeting**

• Which legal conclusions are supported by our actual flows and contracts?
• How will outstanding obligations be recognised, funded and reconciled?
• Have procurement and data-protection owners approved the proposed arrangements?`,
    flashCards: [{
      front: "Individual legal assessment",
      back: "A review of actual rights, financial flows, entities and controls, rather than a conclusion based on the voucher label."
    }, {
      front: "Limited-network relief",
      back: "Conditional due-diligence relief under Article 11 AMLO-FINMA; not a universal exemption for vouchers."
    }, {
      front: "Separate regulatory tests",
      back: "Anti-money-laundering scope and public-deposit treatment require separate analysis of the actual arrangement."
    }, {
      front: "Voucher float",
      back: "Outstanding voucher-related value; where a municipal reimbursement obligation exists, finance must assess and recognise the liability appropriately."
    }, {
      front: "Municipal data protection",
      back: "Applicable cantonal rules govern municipal authorities; the operator’s role and federal-law position require separate mapping."
    }],
    quiz: [{
      question: "A supplier says every voucher is outside anti-money-laundering law. What should the municipality do?",
      options: ["Accept the label as sufficient", "Apply banking exceptions to settle the AML question", "Use another product name", "Assess scope and any conditional relief against the actual flows"],
      correctIndex: 3,
      explanation: "Limited-network relief has conditions and is not a blanket voucher exemption. Deposit and AML analysis are separate."
    }, {
      question: "The municipality owes reimbursement on outstanding vouchers. How should unspent cash be viewed?",
      options: ["Automatically as surplus revenue", "Alongside the corresponding obligation and applicable liability accounting", "As proof that no spending authorisation is needed", "As an asset that cannot have a related liability"],
      correctIndex: 1,
      explanation: "Cash availability and the outstanding obligation must be considered together. Classification and recognition need finance and auditor agreement."
    }, {
      question: "Which change most clearly warrants a fresh regulatory review?",
      options: ["A new colour scheme", "A revised help-page heading", "Broader transferability and acceptance beyond the original network", "A shorter internal meeting agenda"],
      correctIndex: 2,
      explanation: "Changes to circulation and acceptance can alter the legal analysis and conditions for relief."
    }, {
      question: "Which approach to data-protection responsibilities is strongest?",
      options: ["Map municipal and operator roles against the applicable legal regimes", "Assume every role is governed only by federal law", "Treat wallet addresses as necessarily anonymous", "Put case files on the ledger to simplify access"],
      correctIndex: 0,
      explanation: "Public authorities and private operators may have different legal positions. Public identifiers also require a linkability assessment."
    }]
  }, {
    id: "earmarked-vouchers-municipal-onboarding-4",
    title: "Onboarding citizens and merchants",
    duration: "12 min",
    content: `**Design roles before registration**

Treat onboarding as the establishment of responsibilities, permissions and support, not merely account creation. For a proposed municipal scheme, distinguish the policy owner, budget holder, event organiser, allocation approver, technical operator, resident and merchant. Define who may change eligibility, approve exceptional allocations, investigate disputes and authorise any franc payment. These are recommended operating roles, not assertions about completed municipal arrangements.

The Muri citizen registration screen asks for an email address and acceptance of the terms. Its merchant registration requests business and contact details, a login email and acceptance of the terms. Merchant guidance describes automatic wallet creation and passwordless email access. The merchant information page refers to a magic link; the detailed guide uses a confirmation code. Explain the current journey accurately rather than promising a single method without checking it.

**Choose the identity level deliberately**

A wallet address identifies an account, not necessarily a verified natural person, authorised employee or eligible beneficiary. Select the required identity and eligibility evidence after legal and risk assessment. Distinguish email control, attendance evidence, authority to represent a business and any legally required due diligence. Do not describe a convenient login method as sufficient proof for all four.

The Muri guide says the platform covers network fees. For a proposed rollout, specify who funds fees, monitors availability and resolves provisioning failures. Test shared devices, lost email access, staff turnover and suspected account compromise. Agree the actual recovery policy before making promises; technical intervention options depend on the implemented custody and token configuration.

**Merchant agreement and franc settlement**

For a scheme offering merchant exchange into francs, require a written agreement identifying the debtor, acceptance rules, claim evidence, bank details, verification, processing timetable, deductions, disputes and closure arrangements. This is a recommended contractual design. The associations' account of municipal backing in Muri does not establish an unconditional settlement function in the platform or replace the need to inspect actual merchant rights.

Train staff to distinguish a submitted payment from a confirmed receipt and to handle mistakes without making unauthorised reimbursement promises. Require changes of merchant bank details to follow a controlled verification process separate from routine customer support.

**Support, access and communication**

Provide a named service owner, understandable guidance and assisted routes for residents who cannot complete the digital journey independently. Test accessibility with intended users and merchants before launch. Publish the acceptance network, terms, privacy information and complaint route in consistent language. Explain what happens when the service is unavailable and when the programme ends. Avoid presenting a wallet as a bank account or an assigned reference value as a universal right to cash.

**For your next committee meeting**

• Which identity checks correspond to each role and risk?
• Do merchant agreements establish clear payment and dispute responsibilities?
• Can residents obtain help without surrendering sensitive access credentials?`,
    flashCards: [{
      front: "Onboarding",
      back: "Establishing role, authority, eligibility, access and support arrangements, not simply creating an account."
    }, {
      front: "Identity level",
      back: "The evidence required for a role and risk; email control, business authority and legal identity are distinct questions."
    }, {
      front: "Automatic wallet creation",
      back: "Technical provisioning described by Muri’s merchant guidance; not proof of eligibility or legal due diligence."
    }, {
      front: "Merchant agreement",
      back: "A proposed contract defining acceptance, claims, payment responsibility, disputes and closure, including any franc-exchange terms."
    }, {
      front: "Assisted access",
      back: "A support route for people unable to complete a digital journey independently, designed without unnecessary credential sharing."
    }],
    quiz: [{
      question: "A merchant confirms an email address. What remains to be established?",
      options: ["Nothing, because email proves all authority", "Whether the person is authorised to represent the business and receive relevant permissions", "The consensus algorithm’s design", "The programme’s environmental impact"],
      correctIndex: 1,
      explanation: "Email control is distinct from business representation, eligibility and any required identity checks."
    }, {
      question: "What should a municipal franc-exchange promise rest on?",
      options: ["A website reference value alone", "A wallet balance screenshot alone", "The existence of a QR code", "A funded, authorised arrangement with explicit contractual responsibilities"],
      correctIndex: 3,
      explanation: "Settlement requires defined rights, funding and accountable procedures. A reference value does not establish these."
    }, {
      question: "Which recovery statement is appropriate before the architecture has been checked?",
      options: ["The actual recovery policy must be verified before users receive assurances", "Every token can always be replaced", "Support may request any user’s secret credentials", "Automatic wallets eliminate loss of access"],
      correctIndex: 0,
      explanation: "Recovery depends on custody and configuration. User communication must reflect the implemented policy."
    }, {
      question: "Which onboarding test best addresses inclusion?",
      options: ["Only the fastest staff member completes registration", "Count registrations without observing difficulties", "Observe intended users and merchants, including assisted and accessibility journeys", "Remove support because login is passwordless"],
      correctIndex: 2,
      explanation: "Successful onboarding includes users who need assistance. Convenience for a confident user is insufficient evidence of accessibility."
    }]
  }, {
    id: "earmarked-vouchers-municipal-onboarding-5",
    title: "Measuring impact and scaling",
    duration: "12 min",
    content: `**Measure the policy pathway**

For a proposed voucher scheme, organise indicators around inputs, activities, outputs and outcomes. Budget committed and administrative effort are inputs. Verified conservation hours are activities. Completed work at identified sites is an output. Changes in habitat condition or participation persistence are potential outcomes requiring an appropriate method and observation period. These are recommended indicators, not reported Muri results.

A ledger transaction can support evidence that an allocation or transfer was recorded. It does not independently demonstrate ecological improvement, additional spending or a change in behaviour. Define each indicator's numerator, denominator, source, owner and limitations before collecting data. Compare results with a baseline and, where feasible, a credible alternative explanation or comparison group.

**Separate financial control from policy impact**

For finance, propose a dashboard showing allocations authorised, value outstanding, merchant claims received, franc payments made, unresolved differences and operating costs. For service management, track successful onboarding, support demand, processing times and access barriers. For policy review, track verified work and independently assessed environmental results. Do not combine these into a single success score that conceals trade-offs.

Report clearly to the municipal council: what was authorised, what happened, what remains owed, what evidence supports the findings and what corrective decisions are proposed. Distinguish observed facts from estimates and causal claims. Give the reporting period and explain missing data. Avoid publishing small-group detail where individuals could be identified through dates, sites or account activity.

**Treat expansion as a new decision**

The architecture could be assessed for other earmarked flows, such as specified subsidies, concession-related payments or service credits. These are options, not completed deals. First ask whether the proposed flow represents an entitlement, a payment obligation or recognition of an activity. The answer should determine the rights model, authorisation process, evidence and accounting treatment; reuse of software does not imply reuse of legal conclusions.

A concession fee, for example, should not be assumed dischargeable with a voucher merely because both can be recorded digitally. Obtain the necessary authority and assess the intended payment and settlement arrangements. Likewise, a subsidy programme needs its own eligibility, review and challenge procedures. Pilot only after those requirements are defined.

**Inter-municipal cooperation**

Neighbouring municipalities could explore shared technical operation while retaining explicit responsibility for eligibility decisions, budgets and liabilities. Require agreements on governance, cost allocation, data responsibilities, merchant acceptance, reconciliation and exit. Expansion should follow evidence that the first implementation is controllable and useful, not registration totals alone. Set a review date and a defensible decision to continue, change or close.

**For your next committee meeting**

• Which indicators distinguish recorded activity from verified policy outcomes?
• What evidence would justify continuation, redesign or closure?
• Which rights and liabilities would change before another municipality or flow joined?`,
    flashCards: [{
      front: "Output versus outcome",
      back: "An output is delivered work; an outcome is a resulting change requiring a suitable measurement method."
    }, {
      front: "Baseline",
      back: "A defined starting position against which subsequent activity or results can be assessed."
    }, {
      front: "Financial dashboard",
      back: "A proposed view of authorised allocations, outstanding obligations, claims, payments, differences and operating costs."
    }, {
      front: "Architecture reuse",
      back: "Reuse of technical components; it does not automatically transfer legal authority, identity rules or accounting conclusions."
    }, {
      front: "Inter-municipal agreement",
      back: "A proposed allocation of governance, costs, data duties, liabilities, reconciliation and exit responsibilities across municipalities."
    }],
    quiz: [{
      question: "Voucher transfers increased. What can be concluded about biodiversity?",
      options: ["Improvement is proven", "Additionality is established", "Ecological outcomes still require separate evidence", "The pilot must be expanded"],
      correctIndex: 2,
      explanation: "Transfer activity is not a direct ecological measurement. Outcomes require their own method and evidence."
    }, {
      question: "Which council report is most decision-useful?",
      options: ["A period-specific account of activity, obligations, outcomes, limitations and proposed actions", "Only total registrations", "Only a ledger transaction count", "An undated claim of success"],
      correctIndex: 0,
      explanation: "Council oversight requires financial accountability and evidence quality alongside policy results."
    }, {
      question: "A second municipality wants the same software. What follows?",
      options: ["The first municipality becomes liable for all vouchers", "All legal conclusions automatically transfer", "The existing privacy notice necessarily covers every role", "Governance, legal authority, data roles and liabilities need explicit reassessment"],
      correctIndex: 3,
      explanation: "Shared technology does not settle another authority’s powers, obligations or data responsibilities."
    }, {
      question: "When should another earmarked flow be considered ready for a pilot?",
      options: ["When a new name has been chosen", "After its rights, authority, evidence, controls and accounting requirements are defined", "As soon as wallet creation works", "Whenever transaction fees are small"],
      correctIndex: 1,
      explanation: "The policy and control model must precede deployment. Technical feasibility alone is not sufficient."
    }]
  }]
};
