A municipality considering digital vouchers should begin with a public-finance question: what entitlement is being created, for whom, and against whose budget? The useful innovation is not a new monetary label. It is the possibility of expressing a narrowly defined entitlement in a form that can be issued, checked, redeemed and reconciled consistently. This blueprint proposes a decision framework, not a presumption that every programme needs a distributed ledger.

## Define the instrument before choosing the technology

For this blueprint, **purpose-bound digital value** means an electronically recorded entitlement whose spending or redemption is constrained by programme rules. Those constraints might concern eligible recipients, approved suppliers, qualifying purchases or an authorised period. The definition is deliberately functional: the legal classification still requires separate analysis.

Four distinctions should guide the specification:

- **Cash subsidy:** once paid without continuing restrictions, the recipient controls expenditure. A purpose-bound award instead retains programme conditions at redemption.
- **Paper voucher:** the entitlement may be similar; the proposed difference is electronic administration, not necessarily different economic substance.
- **General-purpose local currency:** a circulation-oriented design aims at repeated exchange within an area. An earmarked voucher can instead end when an approved merchant presents it for settlement.
- **Digital record versus money held:** a balance on a screen should not be confused with the bank funds needed to honour it.

Treat these as design categories, not statutory definitions. Before procurement, write a plain-language promise: who owes what, when that obligation arises, where it can be used, and how the holder obtains redress. If the promise cannot be explained without describing the software, the specification is not ready.

## Start from a public purpose

Volunteer recognition is one possible use; supplier-restricted assistance is another. The following are candidate policy designs, not claims that all have been deployed on ledgers:

1. **Volunteer recognition:** award an entitlement after an authorised organiser confirms qualifying work.
2. **Energy renovation:** reserve support for approved works and release payment against accepted evidence, rather than treating an application approval as proof of completion.
3. **Mobility:** restrict assistance to approved transport services, with an explicit policy on access for people without smartphones.
4. **Social benefits:** consider merchant or purchase restrictions only where justified by the programme mandate; preserve confidential assessment and a practicable appeals route.
5. **Local-economy stimulus:** define the eligible business area and the settlement commitment before inviting merchants.
6. **Tourist cards:** distinguish access to services from stored monetary value, and specify who compensates participating operators.

A verified European precedent for targeted spending is Vienna’s restaurant-voucher initiative. Its [municipal announcement of 13 May 2020](https://presse.wien.gv.at/2020/05/13/das-geht-aufs-haus-stadt-wien-legt-gutscheine-fuer-restaurant-besuche-auf) described household vouchers for participating hospitality businesses. It is an example of a restricted policy instrument, not evidence that Vienna used distributed-ledger infrastructure. The transferable lesson is to specify eligible expenditure and merchant reimbursement separately from the delivery medium.

## Worked example: BIDI in Muri bei Bern

In Muri bei Bern, [BIDI biodiversity vouchers](https://muri.swisscoast.org) recognise local nature-conservation work: hedge maintenance, control of invasive neophytes, riparian restoration. Participants receive the vouchers in a wallet on their phone and spend them at participating local businesses and services, where the programme values **1 BIDI at 1 CHF**. Swisscoast AG operates the platform; the programme is a project of the municipality.

The platform gives each role its own entry point: citizens register and receive a wallet, businesses register and manage a dashboard, organisers create activities and administrators approve them. Every voucher movement is recorded on a public ledger. What the record shows is that an approved activity took place and was recognised; it is not, by itself, an independently audited ecological result.

Two things define what the voucher is. The [platform terms, dated 20 May 2026](https://muri.swisscoast.org/agb) classify BIDI as a coupon or digital proof of participation, not legal tender, a cryptocurrency or a security. Acceptance by businesses is voluntary, the assigned value is indicative, and holders have no legal entitlement to exchange, repurchase or cash payout.

The funding sits with the programme's sponsors. According to the [BIDI association](https://www.bidigut.ch/) and the [local nature association](https://www.xn--nvv-mugr-d6ab.ch/2026/05/dein-engegement-wird-mit-bidi-verdankt/), the municipality of Muri bei Bern backs the vouchers issued in the pilot in Swiss francs so that participating businesses can exchange them back into francs. The lesson for any municipality designing a similar scheme: the platform terms define the instrument, while the sponsor's funding commitment is a separate arrangement that has to be documented in its own right.

As a worked process, the programme separates three stages: undertake a nature activity, receive recognition in vouchers, and redeem locally. A municipality adapting this pattern should add its own documented approval and reconciliation controls around those stages, and should settle the funding account structure, settlement timetable, treatment of outstanding vouchers and expiry policy in its own programme rules. None of these can be inferred from an exchange ratio or the presence of a wallet.

The distinction matters particularly for reporting. Voucher issuance can evidence recognition of an activity under programme rules. It should not, without a separate measurement method, be described as a quantified biodiversity gain or a carbon credit.

## Swiss legal framing: four separate checks

### Payment regulation and anti-money-laundering scope

Do not import a European “limited network” exemption into a Swiss assessment. [FINMA Circular 2011/1](https://www.finma.ch/de/~/media/finma/dokumente/dokumentencenter/myfinma/rundschreiben/finma-rs-2011-01-01-01-2017.pdf), paragraphs 63–66, distinguishes an issuer selling its own goods from arrangements enabling payments between other parties. It expressly says a closed user circle does not itself determine whether the Anti-Money Laundering Act applies.

The legal workstream should therefore map issuer, recipient, merchant, processor and settlement agent; identify who provides payment-system access; and test professional activity and any relevant exclusions against the actual flows. Restricting the merchant list is a control, not a complete regulatory conclusion. Ask separately whether any applicable simplified due-diligence thresholds depend on reloadability, transferability, cash withdrawal or transaction aggregation. This blueprint does not offer a universal monetary AML exemption.

### Banking Act deposit questions

The [Federal Department of Finance’s explanatory report of 5 July 2017](https://www.newsd.admin.ch/newsd/message/attachments/49033.pdf) discusses Banking Ordinance Article 5 exceptions, including small amounts allocated to payment instruments or systems solely for future purchases and without interest. It records FINMA practice concerning **CHF 3,000** in that context. This is a historically documented deposit-treatment threshold, not a blanket AML safe harbour or confirmation of a municipal scheme’s present classification.

Obtain a current assessment of the deposit exceptions and the identity and status of the obligor before launch. In particular, distinguish a budget-funded award from money accepted from the public, and distinguish funds held by the municipality from funds received by a private operator. Do not copy a threshold into software until counsel has confirmed its scope, aggregation method and continuing applicability.

### Budget authority and outstanding obligations

Ask the municipal finance function to document the applicable cantonal and municipal budget, accounting and authorisation rules. The following is a proposed reconciliation discipline, not a prescribed accounting entry: opening unredeemed awards, plus valid issuance, less redemption, cancellation and legally effective expiry, should explain the closing outstanding entitlement.

Decide when expenditure is recognised, what liability or commitment is recorded, and how merchant claims awaiting settlement are presented. Explain whether awards are prefunded and whether reserved cash corresponds to outstanding claims. Never treat unused balances as unrestricted savings merely because no payment has yet reached a merchant. Recognition, expiry and any release of balances should be approved under the applicable accounting framework.

### Data protection and administrative fairness

The [Federal Data Protection and Information Commissioner](https://www.edoeb.admin.ch/en/tasks-data-protection) distinguishes supervision of private parties and federal bodies from that of cantonal and municipal authorities, which falls to the relevant cantonal or municipal supervisory authorities. A municipal project should therefore identify the applicable public-sector regime as well as obligations affecting private service providers.

As a design recommendation, keep eligibility files, addresses and sensitive benefit information outside a public ledger. Use minimal references, documented access rights and retention schedules. Obtain advice on whether apparently pseudonymous references remain personal data. Include correction, access, account recovery and complaints procedures in the service design rather than assuming a technical transaction history is sufficient.

## The design decisions to approve

The table is a proposed commissioning checklist, not a description of BIDI’s implementation.

| Decision | Question for approval | Practical control to specify |
| --- | --- | --- |
| Peg | Is the entitlement denominated in francs? | Publish the conversion promise and rounding rule |
| Expiry | Does the entitlement lapse, and on what authority? | Notices, exceptions and authorised accounting treatment |
| Eligible merchants | Which geography, sectors and purchases qualify? | Admission criteria, review and removal procedure |
| Redemption and settlement | When does a merchant obtain a franc claim? | Accepted-redemption record, bank reconciliation and dispute window |
| Float | Who holds funds and bears shortfalls? | Named account holder, access controls and funding checks |
| Identity level | What evidence is necessary for each role? | Proportionate enrolment and duplicate-award controls |
| Offline use | What happens without connectivity or a smartphone? | Assisted channel, exposure limits and later reconciliation |

Resolve refunds explicitly. A cancelled purchase should not accidentally transform a restricted entitlement into unrestricted cash. Likewise, an offline mechanism should have a defined loss allocation: convenience without an exposure limit is not a complete operating model.

## Build the operating model around reconciliation

Allocate a policy owner, budget owner, award approver, merchant-support function and reconciliation function. Separate the ability to approve an award from the ability to change settlement instructions. Require documented authorisation for replacement vouchers and corrections. An append-only history can preserve the original event while a subsequent authorised event records the remedy.

A proposed monthly management pack should include:

- awards approved, issued, redeemed, cancelled and outstanding;
- time from qualifying activity to available entitlement;
- time from merchant acceptance to confirmed franc settlement;
- unmatched bank items and unresolved merchant disputes;
- participation and redemption by cohort, with disclosure controls;
- assisted-channel use, failed payments and recovery requests;
- administrative cost per successfully completed award.

Choose denominators before setting targets. A redemption rate should identify the issue cohort, observation period and treatment of expiry. Merchant participation should distinguish registered businesses from those accepting actual redemptions. Programme evaluation should ask whether the policy objective was achieved, rather than equating wallet registrations or transaction counts with public benefit.

Test the complete service with an incorrect award, a lost access credential, a merchant refund and an unavailable settlement bank interface. Require evidence that totals reconcile after each scenario. The acceptance criterion should be a controlled service, not simply a successful demonstration payment.

## Extending the architecture without overstating the precedent

The same conceptual components—eligibility, authorisation, restricted entitlement, evidence and reconciliation—could support renovation subsidies or larger earmarked transfers. A concession-fee workflow could reuse references linking obligations, approved calculations, invoices and payment confirmation. That is an architectural proposition, not a statement that these instruments share a legal classification or that such transactions have been completed.

For larger flows, reassess approvals, custody, counterparty exposure, procurement and dispute resolution from the beginning. A voucher pilot is not permission to increase financial scale automatically. Commission a comparison with an ordinary database and bank-payment workflow; retain the ledger only where independent parties genuinely benefit from shared verification.

## How Swisscoast approaches this

Swisscoast operates the BIDI platform for Muri bei Bern. We treat purpose, entitlement and reconciliation as the commissioning questions; the ledger serves the operating model rather than defining it. A specification should make the financial promise, approval boundaries, privacy requirements and recovery process understandable to the municipality before any platform is selected.

## Important notice

This article provides general information as of December 2026 and is not legal, tax or investment advice. Programme design, regulatory classification and accounting treatment require assessment of the specific arrangements and applicable rules by appropriately qualified advisers and the responsible authorities.
