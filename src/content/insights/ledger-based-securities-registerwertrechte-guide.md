A ledger entry is not, by itself, a financing right. For public issuers and infrastructure operators, the relevant question is whether an identifiable right has been validly constituted, whether the register meets the statutory requirements and whether investors can exercise that right through a workable custody and payment arrangement. This guide separates those questions from the choice of network or software.

The central framework is Articles 973d–973i of the Swiss Code of Obligations (CO), introduced through the federal legislation adapting existing laws to distributed-ledger technology. The official amending Act is the primary statutory reference used below; the implementation recommendations are a proposed evidence framework, not an official certification standard. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

## What changed, and when

The Federal Council’s commencement notice confirms that the provisions enabling ledger-based securities took effect on **1 February 2021**. The DLT legislation was an umbrella amendment to existing laws, not a single licence for digital-asset businesses. The notice identifies changes to the CO, the Intermediated Securities Act and private international law in that first phase. [2](https://www.admin.ch/en/nsb?id=81563)

The infrastructure framework subsequently included a DLT trading-facility category. FINMA’s announcement of its first licence records **1 August 2021** as the relevant commencement date for that framework. Keep the two dates distinct: legal constitution of a ledger-based right and licensing of a trading infrastructure are different matters. [4](https://www.finma.ch/en/news/2025/03/20250318-mm-dlt-handelssystem/)

For an issuer, the practical consequence is a division of work. Instrument counsel defines the right and its legal form. Public-law or corporate counsel checks power and authorisation. Operational teams establish custody, payment and continuity arrangements. Technical teams must demonstrate that the agreed register actually performs the functions on which the legal analysis depends.

## Article 973d: constitution and the securities ledger

Article 973d(1) requires an agreement under which the right is entered in a qualifying securities ledger and can be exercised and transferred only through that ledger. A database used merely to mirror a separate definitive register should not be described as satisfying this structure without further analysis. The documents must identify which record is legally operative. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Article 973d(2) then sets four requirements:

1. **Creditor control:** technical procedures must give creditors, not the debtor, power to dispose of their rights.
2. **Integrity:** appropriate organisational and technical measures must protect against unauthorised alteration. The statute gives joint administration by multiple independent participants as an example.
3. **Documented content and operation:** the right’s content, register operation and registration agreement must be in the register or linked accompanying data.
4. **Inspection and verification:** creditors must be able to inspect information and entries concerning them and verify the integrity of the relevant register content without third-party intervention. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Article 973d(3) places an organisational duty on the debtor: the ledger must be appropriate to its purpose and operate in accordance with the registration agreement at all times. A network’s general technical description is therefore insufficient. The issuer needs an explanation of the complete arrangement, including application logic, permissions, documents and operational dependencies. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

As a design recommendation, keep administrator powers narrow, disclosed and reviewable. If a service provider can silently rewrite entitlements, the legal team should examine that capability against creditor control and integrity requirements. If documents are linked, preserve durable versions and demonstrate that investors can retrieve the governing version after a software migration.

## Articles 973e and 973f: effects and transfer

Article 973e connects performance to the creditor identified by the ledger and the corresponding adjustment of that ledger. Performance at maturity to the ledger-identified creditor can discharge the debtor even if that person is not the true creditor, unless the debtor acts fraudulently or with gross negligence. This makes reliable entitlement records and exception handling central to payment operations. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

The same article protects an acquirer who obtains the right from the creditor shown in the ledger despite that transferor lacking disposal authority, unless the acquirer acts in bad faith or with gross negligence. It also limits the defences the debtor can raise, subject to the categories specified in the article. Good-faith acquisition is a qualified legal protection, not an assertion that every technically successful transaction is legally unchallengeable. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Under Article 973f(1), transfers follow the registration agreement. Paragraph 2 addresses dispositions where bankruptcy, seizure or a debt-restructuring moratorium affects the creditor: the statutory protection requires prior submission, irrevocability under the relevant system rules and actual registration within 24 hours. Paragraph 3 gives priority to the good-faith recipient of a certificated security over a competing good-faith recipient of the ledger-based right relating to the same entitlement. Avoid duplicate representations. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

The implementation brief should therefore define submission, irrevocability, registration and the evidence retained for each. Do not equate network confirmation with every aspect of insolvency-law effectiveness. Reconcile any conversion from an earlier form of security and retain proof that superseded representations cannot circulate independently.

## Articles 973g and 973h: collateral and lost access

Article 973g permits security to be created without transferring the ledger-based security where the security interest is visible in the register and only the secured party can dispose of the right if the secured obligation is not satisfied. It also refers to the Civil Code rules governing retention and pledges of securities and rights. A platform label saying “pledged” does not alone establish the required control or legal effectiveness. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Article 973h provides for judicial cancellation where the entitled person credibly demonstrates original disposal power and its loss. Following cancellation, the right may be asserted outside the register or a replacement requested from the debtor at the entitled person’s expense. The parties can provide a simplified cancellation procedure through the specified procedural adjustments. This is not a general authorisation for an issuer to overwrite disputed holdings unilaterally. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Recommended recovery procedures should distinguish loss of signing access, a compromised credential, disputed title and a court-directed replacement. Each needs its own escalation path. A helpdesk should never improvise the legal effect of an administrative reset.

## Article 973i: information and liability

The debtor must inform each acquirer about the content of the right, how the ledger works and the measures protecting its functioning and integrity. The article applies also to a right offered as a ledger-based security. The debtor is liable for damage caused by inaccurate, misleading or legally non-compliant information unless it proves that it exercised the required care; agreements excluding or limiting that liability are void. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Prepare an investor-facing description that matches the actual deployment. Record material dependencies and intervention powers rather than relying on broad statements about decentralisation. Proposed internal controls include document ownership, legal review of technical descriptions, change approval and a history of investor communications.

## Distinguish the forms of security

This functional comparison is intended for structuring discussions. Article 973c addresses simple uncertificated securities, Article 973d the ledger-based form, and the DLT amendments also connect the framework to intermediated securities. The precise creation and disposal formalities of the selected form require instrument-specific review. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

| Form | Functional starting point | Record or representation to identify | Structuring caution |
| --- | --- | --- | --- |
| Certificated security | Right linked to a security document | Definitive certificate and custody chain | Avoid a surviving certificate competing with a digital representation |
| Simple uncertificated security | Uncertificated right under Article 973c | Issuer’s legally relevant records | Do not assume a digital record has ledger-based transfer effects |
| Intermediated security | Custody and account-based holding framework | Relevant custodian and securities-account arrangement | Analyse intermediary rules, not just the underlying token |
| Ledger-based security | Agreement and qualifying ledger under Article 973d | Legally operative ledger and linked terms | Evidence creditor control, integrity and the agreed transfer mechanism |

## Represent the right, not the dam

Article 973d concerns a right constituted through agreement and registration. The DLT amendment also expressly allows corporate shares to be issued as ledger-based rights where the statutory conditions are met. Those provisions do not make a register entry a conveyance of physical infrastructure. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

For a proposed bond, describe the payment claim. For a corporate participation, describe the membership and economic rights under the applicable company documents. A fractional denomination can divide the relevant claim or participation; it must not be presented as a fractional proprietary interest in a dam, pipe or electricity network merely because the proceeds fund that asset.

A useful drafting test is to remove every reference to technology and read the investor-rights clause again. Against whom can the investor enforce payment? Who owns the infrastructure? Is there actual security, and how is it constituted? If the documents cannot answer, the representation layer is being asked to conceal a structuring gap.

## Insolvency: allocation is not a guarantee

DEBA Article 242a addresses surrender of crypto-based assets controlled by a bankrupt custodian. The statutory conditions include an undertaking to keep the assets available for the claimant at all times and either individual allocation or allocation to a pool with the claimant’s share ascertainable. Article 242b separately addresses access to, or surrender of, data where a third party establishes a legal or contractual entitlement. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

The DLT amendments to Banking Act Article 16 include qualifying crypto-based assets among custody assets, with corresponding allocation conditions. Article 37d provides for segregation of custody assets through the referenced intermediated-securities provisions, including treatment of a shortfall for pooled custody. Do not replace these conditional rules with an unqualified claim that assets are protected in every insolvency. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

Custodian segregation and issuer solvency answer different questions. Recovering a security from a failed custodian does not make the issuer’s payment promise risk-free. Recommended diligence should request allocation records, reconciliation evidence, contractual availability obligations, recovery costs and procedures for accessing essential data after service-provider failure.

## Trading, offering and AML touchpoints

On **18 March 2025**, FINMA announced a DLT trading-facility licence for **BX Digital AG**, its first such licence. FINMA described a small facility aimed at supervised participants, usually banks, and stated that it did not provide custody. The announcement also discusses continuity and public-blockchain settlement risks. Do not treat this licence as approval of unrelated issuers, ledgers or instruments. [4](https://www.finma.ch/en/news/2025/03/20250318-mm-dlt-handelssystem/)

FinSA Article 35 covers public offers and trading admission, including corresponding application to DLT-facility admission. Article 36 contains offer exemptions; Article 37 includes specified issuer and security categories. Municipal status alone should not be substituted for the provision’s express reference to the Confederation and cantons. An offering analysis should examine both the initial distribution and intended subsequent admission or resale. [3](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/cc/2019/758/20261001/en/pdf-a/fedlex-data-admin-ch-eli-cc-2019-758-20261001-en-pdf-a.pdf)

AMLA analysis should follow the actual services: payment, exchange, custody and other intermediation require activity-specific assessment. A technology label does not settle it. FINMA’s stablecoin guidance illustrates the separate scrutiny applicable to a payment instrument, including identification and monitoring concerns; that payment-layer analysis should not be confused with the validity of the security itself. [5](https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/4dokumentation/finma-aufsichtsmitteilungen/20240726-finma-aufsichtsmitteilung-06-2024.pdf)

## Legal requirement → technical control

These are proposed controls and evidence, not statutory safe harbours. The legal requirements derive from Articles 973d–973i and the insolvency provisions discussed above. [1](https://www.fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2021/33/de/pdf-a/fedlex-data-admin-ch-eli-oc-2021-33-de-pdf-a.pdf)

| Legal requirement | Technical control | Evidence to request |
| --- | --- | --- |
| Creditor disposal power | Restricted, documented signing and intervention permissions | Key-role matrix and adversarial permission tests |
| Integrity protection | Controlled upgrades, independent validation and tamper-evident records | Architecture, change history and recovery tests |
| Linked terms and agreement | Versioned documents with durable identifiers | Retrieval demonstration and governing-version record |
| Investor inspection and verification | Exportable records and independent verification tools | Test from an investor-controlled environment |
| Agreed transfer rules | Validated transfer logic and eligibility checks | Successful and rejected-transfer test cases |
| Collateral control | Visible encumbrance and tested enforcement permissions | Default and release scenarios reviewed by counsel |
| Lost-access procedure | Controlled case handling linked to legal decisions | Recovery rehearsal and decision audit trail |
| Issuer information duty | Approved description tied to deployed configuration | Disclosure sign-off and update history |
| Custody allocation | Segregated allocation records and reconciliations | Reconciliation reports and insolvency handover package |

## How Swisscoast approaches this

Swisscoast works with a requirement-to-evidence matrix: the legal right, the governing agreement, the deployed controls and the operational owner remain traceable. Our architecture reviews ask what an investor can verify and recover, not merely whether a transaction appears on a ledger.

## Important notice

This article provides general information as of December 2026 and is not legal, tax or investment advice. It is not a legal opinion, a regulatory approval or confirmation that any instrument or implementation complies with Swiss law; qualified advisers should assess the current legislation, facts and contractual arrangements.
