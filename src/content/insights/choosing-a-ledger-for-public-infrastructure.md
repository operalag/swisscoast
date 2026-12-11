Choosing a ledger for public infrastructure is a procurement decision about service continuity, financial control and accountability. Transaction speed is only one input. A municipality, utility or regulated issuer should first establish which parties need a shared record, what legal claim that record supports, and whether a conventional database with bank settlement would meet the requirement more simply. The framework below is intended for a documented comparison, not a predetermined platform choice.

## Begin with the obligation, not the network

Write down what the proposed system records: an entitlement, a security, a payment instruction or evidence concerning an external event. Define which record is authoritative and who can remedy a mistake. Treat the ledger, application, custody arrangement and settlement asset as separate procurement components, even if one supplier offers them together.

A useful requirements document should specify:

- the point at which the application may treat an operation as complete;
- acceptable disruption and recovery arrangements;
- expected and stressed transaction volumes;
- who can authorise transfers, change rules and recover credentials;
- information that must remain confidential;
- records and functionality that must survive a supplier exit.

These are proposed procurement questions. They should be answered before a vendor’s benchmark becomes the project’s acceptance criterion. In particular, do not confuse a network confirming an instruction with a bank having settled francs or with a legal claim becoming enforceable.

## Finality: what can still change?

**Probabilistic finality** means confidence increases as further network activity makes an alternative transaction history less likely. The practical question is how much residual reversal risk the application accepts before acting. A waiting policy should therefore be part of the service specification, rather than an undocumented wallet setting.

**Deterministic finality** means a protocol decision establishes the transaction’s final status under the protocol’s stated assumptions. It is not a guarantee against software defects, stolen credentials, governance intervention or failures outside that protocol. Procurement should ask vendors to state both the decision rule and its failure assumptions.

Avoid the misleading shorthand that every public network offers only probabilistic finality. [Ethereum’s proof-of-stake documentation](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) describes explicit checkpoint finalisation supported by validator votes and economic penalties. It also discusses circumstances affecting finalisation. An application should distinguish transaction inclusion, confirmation policy and protocol finalisation rather than treating them as one event.

[Hedera’s technical overview](https://docs.hedera.com/learn/getting-started/why-hedera) describes deterministic hashgraph consensus and finality. Buyers should test that claim against their actual transaction path, including submission, receipt retrieval and downstream processing. A network’s consensus property does not set the recovery time for an application database or merchant-support service.

### Technical finality is not statutory settlement finality

The [Hong Kong Monetary Authority’s February 2023 tokenised green-bond announcement](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2023/02/20230216-3/) expressly addresses statutory finality through the Central Moneymarkets Unit and the legal status of platform records. That is a useful procurement lesson: legal finality requires its own analysis. Ask counsel to identify the relevant rules, authoritative record and insolvency implications for the proposed arrangement; do not infer them from consensus speed.

## Fees: predictable denomination is not a fixed budget

[Ethereum’s gas documentation](https://ethereum.org/en/developers/docs/gas/) explains a base fee that responds to demand and an optional priority fee, alongside the amount of computational work required. Competitive inclusion and changing network demand complicate expenditure forecasting. The purchaser should model transaction composition, congestion and fee caps rather than applying a single historical average to a multi-year programme.

[Hedera’s fee model](https://docs.hedera.com/learn/core-concepts/fee-model) denominates fees in USD and converts them into the network’s payment unit when charged. That can reduce one source of budgeting uncertainty, but a Swiss-franc budget still faces exchange-rate exposure, fee-schedule changes and differences in transaction complexity. A USD-denominated schedule is not a contractual price freeze.

The [official fee schedule](https://docs.hedera.com/hedera/networks/mainnet/fees) lists the following base or low-end estimates in USD. The documentation warns that transaction characteristics can increase charges and that prices may change.

| Operation | Published USD amount | Budget qualification |
| --- | --- | --- |
| CryptoTransfer | $0.0001 | Base assumptions do not describe every transfer |
| TokenTransfer | $0.001 | Custom fees and transaction characteristics need checking |
| TokenCreate | $1.00 | Creation is separate from ongoing lifecycle operations |
| TokenMint, fungible | $0.001 | Application workflow may require additional calls |
| TokenGrantKyc | $0.001 | An administrative control, not a legal compliance opinion |
| ConsensusSubmitMessage | $0.0008 | Payload and fee configuration can affect the total |

The same schedule describes variable-rate multipliers for supported high-volume entity creation. It would therefore be inaccurate to promise that every Hedera operation is immune to demand-related pricing. Require the exact service mix, applicable extras and the treatment of high-volume modes to be included in the cost model.

For a permissioned platform, request the complete commercial schedule: admission, implementation, annual service, nodes, custody, support, upgrades, data extraction and termination. A low or absent transaction charge is not evidence of lower total cost. Compare cash outflows and operating responsibilities under equivalent service assumptions.

## Compare governance, not labels

The table is an analytical procurement comparison. Public permissionlessness concerns participation rules; it does not mean every application must allow unrestricted transfers. Conversely, restricting validators does not by itself establish adequate accountability.

| Model | Potential procurement advantage | Limitation to investigate | Evidence to request |
| --- | --- | --- | --- |
| Public permissionless network | Broad independent participation and public verification | Coordinating upgrades and remedies across independent actors | Protocol rules, implementation diversity, incident history and upgrade process |
| Council-governed public network | Identifiable rule-setting body with a public shared ledger | Concentration of node admission and governance authority | Governing documents, node criteria, minutes, fee-change and emergency procedures |
| Permissioned consortium or market-infrastructure platform | Defined participants and contractual responsibilities | Operator dependence, access restrictions and limited alternative venues | Rulebook, supervisory perimeter, service obligations and exit arrangements |

Hedera’s [official overview](https://docs.hedera.com/learn/getting-started/why-hedera) describes council governance and open-source node software through Hiero. These features answer different questions. Identifiable governance can assist due diligence, while concentration remains a consideration. Open code supports inspection, but it does not confer an unrestricted right to operate a consensus node or a guaranteed route for changing network policy.

For a consortium platform run by a market-infrastructure operator, assess the specific rulebook rather than assuming all participants have equal influence. Ask which legal entity contracts with the issuer, who authorises upgrades and whether service users can realistically change provider without reissuing the instrument. The model comparison is not a claim that any particular operator has approved a proposed product.

## Security and token-level controls

Require a plain-language description of the security model: who validates, what voting or economic assumptions protect consensus, and which failures can halt progress or compromise safety. Commission security review across the complete application, including signing devices, administrator accounts and recovery processes. A robust consensus mechanism cannot compensate for a single exposed issuance credential.

[Hedera’s token-service documentation](https://docs.hedera.com/hedera/sdks-and-apis/sdks/token-service) documents administrative operations including KYC, freeze and other token-management functions. Such capabilities can support an issuer’s control design; they do not establish that the issuer has satisfied financial regulation. Ask which keys exist, which are optional, who holds them and whether key changes require independent approval.

Test both overreach and failure. Can an administrator freeze an innocent holder without review? Can a lost administrator key make a necessary correction impossible? Should pause or recovery powers exist, and what contractual notice accompanies their use? Specify the answer in governance documents as well as software settings. Technical capability and authorised use are separate controls.

## Energy, openness and vendor independence

The [original comparative proof-of-stake energy research](https://arxiv.org/html/2302.00627v3) reports a study-specific estimate for Hedera of 0.000003 kWh per transaction. This is evidence to examine with its model assumptions, not a timeless service guarantee. Assess the whole application footprint, including data services and retained evidence, and require suppliers to state measurement periods and boundaries.

For openness, distinguish source-code availability, licence rights, reproducible deployment, public interfaces and operational access. Request a dependency register and identify components that only one supplier can maintain. Source availability alone does not ensure that a replacement operator can recover credentials or access essential historical data.

Vendor independence should be demonstrated. Require another team to reconstruct balances or entitlements from exported records, reconcile outstanding obligations and run an agreed recovery procedure. For portability, specify what is portable: application logic, data, legal claims and holder access may each need a different migration mechanism. Moving code does not automatically move an enforceable instrument.

## A reusable weighted evaluation template

The weights below are a proposed starting point totalling 100%, not an empirical ranking. Change them through a documented approval process before viewing bids. Score each item from zero to five and multiply by its weight divided by five; the resulting total is out of 100.

| Criterion | Weight | Required evaluation evidence |
| --- | --- | --- |
| Finality and settlement fit | 15% | Protocol explanation, tested completion policy and legal mapping |
| Multi-year total cost | 15% | Normal, stressed and change scenarios, including exit |
| Security and recovery | 15% | Threat model, key controls and observed recovery exercise |
| Governance and accountability | 15% | Decision rights, incident process and enforceable responsibilities |
| Compliance and privacy controls | 15% | Role mapping, transfer-control tests and data architecture |
| Openness and vendor independence | 10% | Licences, interfaces and replacement-maintainer demonstration |
| Exit and portability | 10% | Reconciled export and migration rehearsal |
| Energy and operational footprint | 5% | Dated measurements with explicit boundaries |

Keep evidence quality visible beside the numerical score. A vendor assertion, a reproducible test and an independently examined result should not receive identical evidential treatment. Apply mandatory gates where appropriate: an unacceptable privacy design or missing legal authority should not be offset by cheap transactions.

## Procurement should end with a rehearsal

Run an end-to-end acceptance exercise covering issuance, a permitted transfer, a prohibited transfer, a failed submission, reconciliation and recovery. Include an unavailable provider and an export to a replacement environment. Observe who takes decisions and how long unresolved exceptions remain, rather than recording only the fastest successful path.

Require a change register for network upgrades, fee changes and application releases. Make the budget owner responsible for reviewing cost assumptions periodically and the service owner responsible for recovery readiness. The best-supported choice is the one whose limitations the institution can manage, not the one with the strongest isolated benchmark.

## How Swisscoast approaches this

Swisscoast builds on Hedera and operates nodes in a Swiss consortium ledger. In both cases we evaluate infrastructure against the obligation and the operating model first: finality, costs, administrative powers, privacy and exit are specified as testable requirements, so that the choice remains explainable to finance, procurement and oversight functions.

## Important notice

This article provides general information as of December 2026 and is not legal, tax or investment advice. Published technical descriptions and fee schedules can change; procurement and instrument design require current verification, transaction-specific legal analysis and appropriate professional review.
