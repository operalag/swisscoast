import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { company } from "@/data/site";

const LAST_UPDATED = "11 December 2026";

const linkClass = "text-primary underline underline-offset-4 hover:text-foreground transition-colors";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children}
  </a>
);

const Mail = () => (
  <a href={`mailto:${company.email}`} className={linkClass}>
    {company.email}
  </a>
);

const sections = [
  { id: "summary", title: "Summary" },
  { id: "controller", title: "Controller" },
  { id: "visiting", title: "Visiting this website" },
  { id: "storage", title: "Cookies and browser storage" },
  { id: "contact", title: "When you e-mail us" },
  { id: "business", title: "Business relationships" },
  { id: "blockchain", title: "Distributed ledgers" },
  { id: "recipients", title: "Recipients and transfers abroad" },
  { id: "retention", title: "Retention" },
  { id: "rights", title: "Your rights" },
  { id: "security", title: "Security" },
  { id: "links", title: "External links" },
  { id: "changes", title: "Changes" },
];

const H2 = ({ n, id, children }: { n: number; id: string; children: ReactNode }) => (
  <h2 id={id} className="scroll-mt-28 text-2xl md:text-3xl font-light heading-tight text-foreground mb-6">
    <span className="text-primary mr-3">{String(n).padStart(2, "0")}</span>
    {children}
  </h2>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6 py-4 border-b border-border last:border-0">
    <dt className="label-caps text-foreground">{label}</dt>
    <dd>{children}</dd>
  </div>
);

const PrivacyPolicy = () => (
  <div className="bg-background">
    <Seo
      title="Privacy Policy — Swisscoast AG"
      description="How Swisscoast AG processes personal data on swisscoast.org under the Swiss Federal Act on Data Protection (FADP) and the GDPR."
      path="/privacypolicy"
      breadcrumbs={[{ name: "Privacy Policy", path: "/privacypolicy" }]}
    />
    <section className="pt-32 pb-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <p className="label-caps text-primary mb-4">Legal</p>
          <h1 className="text-4xl md:text-6xl font-light heading-tight text-foreground mb-6">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-4">
            This website is informational. It has no forms, no user accounts, no advertising and no third-party trackers.
            This policy explains the little data that is processed when you visit it or write to us.
          </p>
          <p className="label-caps text-muted-foreground mb-12">Last updated: {LAST_UPDATED}</p>

          <nav aria-label="Contents" className="rounded-lg border border-border bg-card p-6 mb-16">
            <p className="label-caps text-foreground mb-4">Contents</p>
            <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground hover:text-primary transition-colors">
                    <span className="text-primary mr-2">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-16 text-muted-foreground leading-relaxed">
            <section>
              <H2 n={1} id="summary">Summary</H2>
              <ul className="list-disc ml-6 space-y-2">
                <li>We use privacy-friendly visitor statistics that set no cookies and do not identify you.</li>
                <li>Our host sets one strictly necessary technical cookie. Nothing is used for advertising.</li>
                <li>Your display preference and your Executive Briefings progress stay in your own browser and never reach us.</li>
                <li>If you e-mail us, we use your message only to answer it and to handle the relationship that follows.</li>
                <li>We do not sell personal data and we do not make automated decisions about you.</li>
              </ul>
              <p className="mt-4">
                We process personal data under the Swiss Federal Act on Data Protection (FADP, in force since 1 September 2023)
                and, where it applies to visitors in the EU/EEA, the General Data Protection Regulation (GDPR).
              </p>
            </section>

            <section>
              <H2 n={2} id="controller">Controller</H2>
              <address className="not-italic border-l-2 border-primary pl-6 space-y-1">
                <p className="font-medium text-foreground">{company.name}</p>
                <p>{company.street}</p>
                <p>{company.postalCity}, {company.country}</p>
                <p>UID {company.uid}</p>
                <p className="pt-2">E-mail: <Mail /></p>
              </address>
              <p className="mt-4">
                We are not required to appoint an EU representative or a data protection officer. Questions about data protection
                go to the address above.
              </p>
            </section>

            <section>
              <H2 n={3} id="visiting">Visiting this website</H2>
              <p className="mb-4">
                The website {company.url.replace("https://", "")} is hosted by Lovable, which also provides our visitor
                statistics. Lovable collects this data for us. <Ext href="https://lovable.dev/privacy">Lovable's privacy policy</Ext>{" "}
                explains how it handles it.
              </p>
              <dl className="rounded-lg border border-border bg-card px-6">
                <Row label="What is recorded">
                  The pages you visit, the website you came from, your country, browser, operating system and device type, how
                  long you stay, how fast pages load, errors, and which buttons and links you click.
                </Row>
                <Row label="What is not">
                  The statistics use no cookies, store nothing on your device, do not keep IP addresses and do not identify you.
                  A returning visit cannot be linked to an earlier one.
                </Row>
                <Row label="When">
                  We record these statistics for every visitor, unless your browser sends a Global Privacy Control signal, in
                  which case clicks are not recorded. Basic visit statistics (pages visited, time on page, page speed and errors)
                  are counted for every visitor.
                </Row>
                <Row label="Kept for">Detailed data for 90 days, daily summaries for one year.</Row>
                <Row label="Legal basis">
                  Our legitimate interest in running a secure, working website and understanding how it is used (Art. 31 FADP;
                  Art. 6(1)(f) GDPR).
                </Row>
              </dl>
              <p className="mt-4">
                When a page is delivered, the hosting infrastructure technically processes your IP address to send it to you and
                to protect the service against misuse.
              </p>
            </section>

            <section>
              <H2 n={4} id="storage">Cookies and browser storage</H2>
              <dl className="rounded-lg border border-border bg-card px-6">
                <Row label="Hosting cookie">
                  Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same
                  version of the site. It holds no information about you and expires within 7 days.
                </Row>
                <Row label="Display preference">
                  If you switch between light and dark mode, your choice is saved in your browser's local storage.
                </Row>
                <Row label="Briefing progress">
                  Your Executive Briefings knowledge-check results are saved in your browser's local storage so you can continue
                  where you left off.
                </Row>
              </dl>
              <p className="mt-4">
                Local storage is not sent to us and you can delete it at any time in your browser settings. We use no analytics,
                advertising or social-media cookies, so no cookie banner is shown.
              </p>
            </section>

            <section>
              <H2 n={5} id="contact">When you e-mail us</H2>
              <p className="mb-4">
                The request buttons on this site open your own e-mail program. When you write to us, we receive your e-mail
                address, your name and anything you include in the message.
              </p>
              <p>
                We use this data to answer you and, if you wish, to prepare a meeting, a briefing or a business relationship
                (Art. 31 FADP; Art. 6(1)(b) and (f) GDPR). Please do not send sensitive personal data unless it is needed.
              </p>
            </section>

            <section>
              <H2 n={6} id="business">Business relationships</H2>
              <p>
                For investors, issuers, public authorities and partners we process business contact details and correspondence
                to prepare, perform and document agreements, and to meet our legal duties, for example under Swiss commercial
                and tax law (Art. 31 FADP; Art. 6(1)(b), (c) and (f) GDPR). Processing within a specific client project is
                governed by the agreement for that project.
              </p>
            </section>

            <section>
              <H2 n={7} id="blockchain">Distributed ledgers</H2>
              <p className="mb-4">
                This website does not ask for, collect or store wallet addresses or on-chain transactions.
              </p>
              <p>
                In the infrastructure we build for clients, entries written to a distributed ledger (for example Hedera) are, by
                design, permanent and may be publicly visible. They cannot be changed or deleted afterwards, which limits the
                rights to correction and erasure for those entries. We therefore design solutions so that personal data is kept
                off the ledger wherever possible and only pseudonymous references are recorded on it. Details are set out in each
                project's own terms.
              </p>
            </section>

            <section>
              <H2 n={8} id="recipients">Recipients and transfers abroad</H2>
              <p className="mb-4">
                We do not sell, rent or trade personal data. We share it only as far as necessary with our hosting and IT
                providers acting on our behalf, professional advisers bound by confidentiality, and authorities where the law
                requires it.
              </p>
              <p>
                Some providers, including our hosting provider, may process data outside Switzerland, in the EU/EEA or the
                United States. Where a country is not recognised as providing adequate protection, we rely on the standard
                contractual clauses approved by the European Commission and recognised by the Swiss Federal Data Protection and
                Information Commissioner (FDPIC), or on another lawful transfer mechanism.
              </p>
            </section>

            <section>
              <H2 n={9} id="retention">Retention</H2>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong className="text-foreground">Visitor statistics:</strong> detailed data 90 days, daily summaries one year.</li>
                <li><strong className="text-foreground">E-mail correspondence:</strong> as long as needed to handle your request, normally up to 12 months after the last contact unless a business relationship follows.</li>
                <li><strong className="text-foreground">Business records:</strong> for the duration of the relationship and 10 years afterwards (Art. 958f Swiss Code of Obligations).</li>
              </ul>
              <p className="mt-4">Afterwards the data is deleted or anonymised.</p>
            </section>

            <section>
              <H2 n={10} id="rights">Your rights</H2>
              <p className="mb-4">
                Under the FADP and, where applicable, the GDPR you may request access to your personal data, correction,
                deletion, restriction of processing and a copy in a portable format, object to processing based on legitimate
                interest, and withdraw any consent at any time with effect for the future.
              </p>
              <p className="mb-6">
                Write to <Mail />. We may ask you to confirm your identity and will reply within 30 days.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-lg border border-border bg-card p-6">
                  <p className="label-caps text-primary mb-2">Switzerland</p>
                  <p className="text-foreground font-medium">Federal Data Protection and Information Commissioner (FDPIC)</p>
                  <p>Feldeggweg 1, 3003 Bern</p>
                  <p><Ext href="https://www.edoeb.admin.ch">edoeb.admin.ch</Ext></p>
                </div>
                <div className="rounded-lg border border-border bg-card p-6">
                  <p className="label-caps text-primary mb-2">EU / EEA</p>
                  <p>You may also complain to the data protection authority in your country of residence or work.</p>
                </div>
              </div>
            </section>

            <section>
              <H2 n={11} id="security">Security</H2>
              <p>
                The website is served only over encrypted connections (HTTPS). We protect personal data with appropriate
                technical and organisational measures, such as access restrictions and confidentiality obligations for our
                providers. No transmission over the internet is completely secure; please consider this before sending
                confidential information by e-mail.
              </p>
            </section>

            <section>
              <H2 n={12} id="links">External links</H2>
              <p>
                This site links to sources and to our profiles on LinkedIn and X. When you follow such a link, the other site
                processes your data under its own privacy policy. Nothing from these services is embedded or loaded on our pages
                before you click.
              </p>
            </section>

            <section>
              <H2 n={13} id="changes">Changes</H2>
              <p>
                We update this policy when our website or our processing changes. The current version is always published on
                this page with its date at the top.
              </p>
            </section>

            <p className="text-sm italic border-t border-border pt-8">
              This Privacy Policy is provided in English. In the event of any discrepancy between language versions, the English
              version prevails.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default PrivacyPolicy;
