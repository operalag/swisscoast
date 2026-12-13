The most consequential failures in a public-asset programme may occur after issuance: an entitlement cannot be recovered, a payment cannot be matched, a provider leaves or an environmental record cannot be substantiated. An operating model should therefore be designed for the entire life of the right, not just the transaction that creates it.

This report uses the supplied December 2026 RWA and sovereign-assets synthesis as a thematic starting point, particularly its lifecycle architecture, off-ledger dependencies and implementation playbook. It does not adopt the synthesis’s savings percentages or future timetable as verified results. The control framework below is proposed Swisscoast AG analysis, supported by separately cited legal and institutional examples.

## Separate the responsibilities

At minimum, distinguish the authority approving the programme, the issuer creating the obligation, the operator maintaining the service, the parties verifying external evidence and the institutions moving money. One organisation may hold several roles, but the obligations should still be separately documented.

The Swiss ledger-based securities framework illustrates why technical and legal responsibilities cannot be interchangeable: the registration agreement, ledger integrity and exercise of creditor rights form part of the legal structure. A convenient administrative control is not automatically consistent with that structure. [2](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Create an authority matrix covering issuance, transfer restrictions, correction, recovery, payment, cancellation and archival access. For each action, identify who may request it, who approves it, what evidence is retained and who handles a dispute. Avoid giving a technology administrator broader economic powers than the documents permit.

## Treat exception handling as core infrastructure

A credible rehearsal should include more than a successful subscription or redemption. Test duplicate instructions, an ineligible recipient, interruption during payment, a compromised account and a service-provider outage. Agree whether an action can be retried safely, how the result is established and when human review is required.

Reconciliation should connect the right, the cash movement and the institution’s accounting record. A technically confirmed transaction is not necessarily a completed business event. The SNB’s comparison of wholesale CBDC and an RTGS-link approach in Project Helvetia reinforces the importance of examining the whole settlement arrangement rather than presuming that every cash leg belongs on the same ledger. [3](https://www.snb.ch/en/publications/communication/press-releases/2025/pre_20250630)

## Define the evidence boundary

A ledger can establish that a statement was recorded and preserve its history. It cannot independently establish the truth of a meter reading, the quality of construction or the ecological effect of an intervention. Those claims require an external evidence process with accountable data producers and review.

Hong Kong’s 2024 digital green bond announcement describes access to the Green Bond Framework and third-party review reports through the digital platform. This demonstrates integration of supporting documentation; it does not mean that tokenisation itself verifies environmental performance. [4](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/02/20240207-6/)

For a utility project, separate asset operation, financial reporting and environmental outcomes. Define the measurement period, corrections process and limitations of each data source. Preserve the distinction between an operator’s statement and an independent review.

## Build privacy and recovery together

Public scrutiny does not require publishing every participant’s identity. Decide which data are necessary for the public record, which should be held in controlled systems and which should not be collected. Design account recovery without unnecessarily disclosing identity information to the wider network.

The same reasoning applies to retention. A durable transaction history and a personal-data retention policy serve different purposes. Contracts should specify access, deletion where applicable, archival responsibilities and how an institution can continue administering rights after the public-facing service closes. These are design recommendations, not an assertion that a particular programme already implements every control.

## Procurement evidence for long-lived services

The following table is a proposed acceptance framework, not an audit result or certification of Swisscoast or any cited platform.

| Operating area | Evidence before acceptance | Evidence during operation |
| --- | --- | --- |
| Administrative access | Documented authority and approval tests | Review of privileged actions |
| Entitlement recovery | Rehearsed recovery and disputed cases | Resolution records and reconciliation |
| Payment completion | Failure and retry scenarios | Matched cash, rights and accounting records |
| External data | Provenance and correction method | Versioned records and review findings |
| Supplier continuity | Export format and exit rehearsal | Periodic portability checks |

A provider exit rehearsal should demonstrate that records can be exported, interpreted and reconciled—not merely downloaded. Confirm who will hold the documents, operate replacement services and communicate with holders during a transition.

## Measure useful outcomes

Set operational objectives before deployment: fewer unresolved exceptions, clearer responsibility, faster completed processes or lower total servicing burden. Measure them against a documented baseline. Do not report a reduction in support demand while excluding recovery requests, or a faster settlement time while excluding failed transactions.

For environmental programmes, financial movement and ecological benefit require separate measurement. For financing instruments, successful distribution and secondary-market liquidity are different questions. A service can operate correctly without validating every strategic benefit in the original proposal.

## Implementation perspective

Swisscoast’s analytical lens is mission-critical infrastructure with jurisdictional integrity: who controls the service, how rights remain exercisable and what survives a failure or supplier change. Those questions make the operating model a procurement deliverable rather than an afterthought. This paper is general information and does not certify a platform, promise savings or imply participation in the external programmes cited.
