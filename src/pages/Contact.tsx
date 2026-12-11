import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { ConversionButton } from "@/components/site/ConversionPaths";
import { PageHero, Section } from "@/components/site/Section";
import { company, conversionPaths } from "@/data/site";

const Contact = () => {
  return (
    <>
      <Seo
        title="Contact Swisscoast AG — Investor Requests and Public-Sector Consultations"
        description="Request the Swisscoast investor deck and RWA thesis, or schedule a public sector and infrastructure consultation. Swisscoast AG, Schindellegistrasse 73, 8808 Pfäffikon SZ, Switzerland."
        path="/contact"
        keywords="Swisscoast Kontakt, investor deck tokenization, public sector tokenization consultation, Tokenisierung Gemeinde Beratung, Swisscoast AG Pfäffikon SZ"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Swisscoast AG",
          url: "https://swisscoast.org/contact",
        }}
      />
      <PageHero
        eyebrow="CONTACT"
        title="Start with the request that fits you"
        lead="Investors receive the deck and the thesis. Public bodies, utilities and issuers get a consultation on their own project."
      />

      <Section ariaLabel="Conversion paths">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {conversionPaths.map((path) => (
            <article key={path.id} className="flex flex-col rounded-lg border border-border bg-card p-6 sm:p-10 shadow-elegant">
              <p className="label-caps text-primary mb-4">{path.audience}</p>
              <h2 className="text-2xl sm:text-3xl font-light heading-tight mb-4">{path.label}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{path.description}</p>
              <ConversionButton path={path} className="mt-8" />
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Both buttons open a pre-filled e-mail to{" "}
          <a href={`mailto:${company.email}`} className="text-primary underline underline-offset-4">
            {company.email}
          </a>
          . If no mail programme opens, write to that address directly.
        </p>
      </Section>

      <Section tone="sky" ariaLabel="Company details">
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          <div>
            <h2 className="label-caps text-primary mb-4">Company</h2>
            <address className="not-italic text-lg leading-relaxed">
              {company.name}
              <br />
              {company.street}
              <br />
              {company.postalCity}
              <br />
              {company.country}
            </address>
          </div>
          <div>
            <h2 className="label-caps text-primary mb-4">Legal entity</h2>
            <dl className="space-y-2 leading-relaxed">
              <div>
                <dt className="sr-only">Legal form</dt>
                <dd>{company.legalForm}</dd>
              </div>
              <div>
                <dt className="sr-only">UID</dt>
                <dd>UID {company.uid}</dd>
              </div>
              <div>
                <dt className="sr-only">Register</dt>
                <dd>
                  <a
                    href={company.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4"
                  >
                    {company.register}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="label-caps text-primary mb-4">Press &amp; channels</h2>
            <ul className="space-y-2 leading-relaxed">
              <li>
                <Link to="/media-kit" className="text-primary underline underline-offset-4">
                  Media kit and press PDF
                </Link>
              </li>
              <li>
                <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={company.x} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                  X
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contact;
