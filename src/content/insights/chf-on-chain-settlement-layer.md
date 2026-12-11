A public issuer can define a digital bond precisely and still have an incomplete financing process. The unresolved element may be the payment arrangement: how subscription money arrives, how securities are delivered against it, how periodic distributions reach investors and how principal is repaid. This briefing proposes a framework for assessing that cash leg without assuming that every Swiss-franc-denominated digital instrument is equivalent.

The recommended starting point is a payment-chain diagram. Identify the payer, the legal payment obligation, the payment provider, the asset or instruction used, the recipient and the evidence of discharge. Then repeat the exercise for a failed transfer, a provider outage and the end of the instrument’s life. A label such as “on-chain francs” answers none of those questions by itself.

## Why the cash leg matters

For this note, delivery versus payment means a design intended to link securities delivery with payment so that one is not completed without the other on the agreed terms. The project team should specify whether that linkage occurs within one system, through coordinated instructions or through contractual and operational controls across systems. Do not describe a process as atomic merely because both legs involve digital records.

There are at least four operational cases to design:

- **Subscriptions and secondary transfers:** establish when money is committed, when the right changes hands and how incomplete transactions unwind.
- **Coupons and dividends:** establish who is entitled, who authorises the distribution, how the amount is determined and what happens to unsuccessful payments.
- **Fees and tariffs:** establish the legal basis of the receivable, the payer’s identity where required and the event that discharges the bill.
- **Earmarked disbursements:** establish who may release funds, what evidence is required and how disputes or unused balances are handled.

Automation should implement those decisions, not make them implicitly. A programmed transfer can be technically successful while still being directed to an ineligible account, based on the wrong entitlement record or inconsistent with a payment obligation. Treat the link between legal entitlement and operational instruction as a control point.

## Four Swiss-franc approaches

The SNB, the Swiss Bankers Association (SBA) and FINMA describe different arrangements with different claims and operating models. Their publications should not be read as interchangeable endorsements of a single settlement asset. [1](https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630) [2](https://www.swissbanking.ch/_Resources/Persistent/7/9/e/a/79ea024daa9834c99fc299db5d5f69c4317525a2/20250916_Ergebnisbericht%20PoC%20Deposit%20Token_EN_FINAL.pdf) [3](https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20240726-finma-aufsichtsmitteilung-06-2024.pdf)

| Approach | What must be understood | Potential role to assess | Main constraint or diligence question |
| --- | --- | --- | --- |
| Wholesale central bank money in Helvetia on SDX | Central bank money provided for financial institutions in a pilot | Institutional digital-securities settlement | Access through the relevant infrastructure; no commitment to permanence |
| Bank-led deposit-token model | In the SBA’s 2025 proof of concept, a digital payment instruction debiting and crediting bank accounts | Conditional and interoperable bank payment workflows | Distinguish the instruction from the deposit and settlement asset |
| Privately issued franc stablecoin | Instrument-specific claim, issuer and stabilisation arrangement | Programmable transfers where legally and operationally suitable | Issuer, redemption, reserve or guarantee structure, and AML obligations |
| Purpose-bound voucher | Programme-defined entitlement within stated acceptance and redemption rules | Restricted benefits or local participation programmes | Not a general settlement substitute merely because denominated in francs |

The voucher row is a proposed programme-design category, not a finding that a particular programme is exempt from financial-market law. Before choosing it, define whether the holder receives a discount, a claim for goods or services, or a monetary redemption claim. Those distinctions need legal assessment rather than inference from the word “voucher”.

### Wholesale central bank money: Helvetia

The SNB’s **30 June 2025** announcement states that it has provided wholesale central bank digital currency for financial institutions on SDX since the end of 2023. It extended the pilot until **at least mid-2027**, while explicitly stating that the extension is not a commitment to introduce wholesale CBDC permanently. Those qualifications belong in any public issuer’s procurement and continuity analysis. [1](https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630)

The same announcement expands Helvetia to include settlement of tokenised assets with traditional central bank money through an RTGS link. It provides BX Digital with a production-environment connection to the Swiss Interbank Clearing system. This establishes an important comparison: connecting digital securities to existing payment infrastructure is another design path, not necessarily a failure to make the money leg sufficiently digital. [1](https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630)

For an issuer, the questions are practical. Which institution provides access? Which cash and securities accounts are needed? What hours and cut-offs apply? What happens if a transaction is initiated but not completed? Ask for documented service arrangements and a migration plan rather than assuming that a central-bank pilot directly serves every investor or public payment use case.

### Deposit tokens: read the actual model

The SBA’s **September 2025** results report describes a proof of concept conducted with PostFinance, Sygnum Bank and UBS. It tested peer-to-peer payments between clients of different banks and an escrow-like conditional settlement case using a public blockchain with permissioned access and SIC settlement. The report is evidence of a test, not proof of universal commercial availability. [2](https://www.swissbanking.ch/_Resources/Persistent/7/9/e/a/79ea024daa9834c99fc299db5d5f69c4317525a2/20250916_Ergebnisbericht%20PoC%20Deposit%20Token_EN_FINAL.pdf)

Crucially, that implementation represented payment instructions under Swiss law, triggering debits and credits in conventional bank accounts. The report explicitly distinguishes the model from a new form of money or a crypto asset. It should therefore not be described as an already issued, freely circulating claim that replaces all underlying bank deposits. [2](https://www.swissbanking.ch/_Resources/Persistent/7/9/e/a/79ea024daa9834c99fc299db5d5f69c4317525a2/20250916_Ergebnisbericht%20PoC%20Deposit%20Token_EN_FINAL.pdf)

A public issuer assessing a bank-led proposal should request the precise legal and operational model. Does the digital record instruct a payment, evidence a bank liability or transfer a claim? Which bank owes the recipient after completion? Which record determines a successful payment? Product terminology is less useful than an answer to those questions and a tested reconciliation process.

### Privately issued franc stablecoins

FINMA Guidance **06/2024**, dated **26 July 2024**, explains that stablecoin holders generally have a payment claim against the issuer and discusses the resulting banking-law and other regulatory questions. It also addresses structures using bank default guarantees and the minimum requirements FINMA expects of those guarantees. A guarantee arrangement should not be presented as equivalent to central bank money. [3](https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20240726-finma-aufsichtsmitteilung-06-2024.pdf)

The guidance highlights money-laundering, terrorist-financing and sanctions-circumvention risks. It discusses identifying stablecoin holders and verifying beneficial ownership, including the significance of transfer restrictions. A public issuer should examine the actual compliance architecture and responsibility allocation, not assume that screening only the initial subscriber resolves subsequent payment flows. [3](https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20240726-finma-aufsichtsmitteilung-06-2024.pdf)

Recommended diligence should identify the debtor, the holder’s enforceable claim, redemption conditions, fees, suspension powers and treatment on insolvency. Where reserves are part of the arrangement, ask who owns them, where they are held and what evidence supports the claimed protection. Where a guarantee is relied on, assess its actual terms rather than an informal description of bank backing.

### Purpose-bound vouchers

A voucher design can start with a restricted policy objective rather than general-purpose settlement: reward specified participation, permit spending with designated recipients or limit use to a particular service. This is a proposed design pattern, not a conclusion about any named programme’s legal classification.

The programme rules should define issue authority, funding, acceptance, expiry, merchant reimbursement and dispute handling. A franc reference value does not answer whether the holder can demand francs, nor whether the instrument is suitable for paying a bond coupon. Do not use a restricted benefit instrument to satisfy a monetary obligation without confirming that the obligation and recipient arrangements permit it.

## Design criteria for public issuers

Use a written scorecard rather than a single “supported currency” checkbox. The following criteria are recommended procurement questions, not a universal accounting or legal classification.

| Criterion | Questions to resolve | Evidence to request |
| --- | --- | --- |
| Finality and discharge | When is the payment irrevocable, and when is the debt discharged? | Legal analysis and settlement rules |
| Counterparty exposure | Against whom does the recipient have a claim at each stage? | Contractual payment-chain map |
| Reserve or guarantee risk | What protection exists, and what can prevent access to it? | Relevant agreements and verified reporting |
| Programmability | Who can change conditions, suspend execution or authorise exceptions? | Permission matrix and change controls |
| Accounting treatment | How are balances, instructions, receipts and liabilities recognised? | Issuer-specific accounting memorandum |
| Reporting | Can treasury reconcile every event to the general ledger? | Sample statements and exception reports |
| AML and sanctions | Who identifies parties, monitors transfers and handles blocked payments? | Responsibility allocation and operational procedures |
| Continuity | Can the issuer pay if the selected service ends? | Tested alternative-payment and migration plan |

For accounting, specify the question rather than inventing a universal answer. The team should assess the exact contractual right and applicable reporting framework. Separate an unused payment instruction, a bank balance, a private issuer claim and a voucher liability in the analysis; a common display denomination does not establish common treatment.

## What automation should look like operationally

### Coupon payment

Start with approved instrument terms and a reconciled entitlement record. Calculate the gross amount, apply the relevant tax analysis and obtain the required authorisation. Pre-fund the selected payment route. Validate recipient eligibility and account status before submitting instructions. Record successful, pending, rejected and blocked payments separately.

For ledger-based securities, CO Article 973e connects performance to the ledger-identified creditor and corresponding ledger adjustment. The payment process therefore needs a legally reviewed link to the operative register, not merely an exported list of addresses. Do not cancel an entitlement simply because a batch was submitted; completion evidence and unresolved cases need their own treatment. [4](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

### Dividend distribution

Begin only after the competent corporate decision and instrument-specific entitlement analysis. Determine the record used for allocation, reconcile holdings and document the authorised distributable amount. The proposed payment engine should execute the approved instruction, retain evidence and route exceptions for review rather than determine distributability itself.

Test a recipient changing custody near the entitlement cut-off, a blocked recipient and an amount that cannot be delivered through the selected route. Define the fallback in advance. Any alternative method must remain consistent with the obligation, investor documentation and applicable compliance requirements.

### Fee collection and earmarked disbursement

For fees, link the payment instruction to a bill or assessed receivable. Confirm that a debit mandate or other appropriate authority exists; possession of a digital account identifier should not be treated as permission to collect. Reconcile partial payments, refunds and disputed bills independently of the transfer log.

For earmarked expenditure, separate the approval of an eligible expense from the release of money. Recommended controls include dual authorisation, evidence retention, amount limits and an exception route where evidence is disputed. Prefer a transparent accountable process over a rule that releases funds automatically on an unreliable external signal.

## Open questions for the decision committee

- Will the proposed route remain available for the full life of the financing, and what happens if a pilot changes?
- Can every intended investor receive, hold and redeem the selected payment instrument?
- Does the arrangement transfer money, a private claim or only an instruction?
- Who bears a loss during a mismatch between securities delivery and payment?
- Can public accounting, reporting and audit requirements be met without publishing personal data?
- What evidence will prove that each payment obligation has actually been discharged?

A sensible first implementation should be bounded: one instrument, one defined payment workflow and explicit fallback arrangements. Expansion should depend on demonstrated reconciliation, exception handling and legal clarity, not simply on transaction counts.

## How Swisscoast approaches this

Swisscoast has engineered Swiss-franc stablecoins since 2018 and designs the cash leg together with the asset right: clear counterparties, enforceable payment terms, controlled permissions and reconciled records. The objective is an accountable settlement process that survives provider changes, failed transfers and redemption, not a particular monetary label.

## Important notice

This article provides general information as of December 2026 and is not legal, tax or investment advice. The operational examples are planning recommendations, not confirmation of product availability, accounting treatment or regulatory compliance; obtain qualified advice and verify current laws, provider terms and pilot conditions before implementation.
