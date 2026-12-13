import { Link } from "react-router-dom";
import { company, primaryNav } from "@/data/site";

const Footer = () => (
  <footer className="bg-navy text-snow/80 print:hidden" aria-label="Company information">
    <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label-caps text-snow mb-4">SWISSCOAST AG</p>
          <p className="leading-relaxed max-w-md">
            swisscoast.org is the corporate website of {company.name}, a privately held, for-profit Swiss stock
            corporation. It is not a foundation or a non-profit organisation.
          </p>
          <address className="not-italic mt-6 text-sm leading-relaxed text-snow/70">
            {company.street}
            <br />
            {company.postalCity}, {company.country}
            <br />
            <a href={`mailto:${company.email}`} className="hover:text-snow transition-colors">
              {company.email}
            </a>
          </address>
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <p className="label-caps text-sky mb-4">Site</p>
          <ul className="space-y-2.5 text-sm">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-snow transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/solutions/public-asset-tokenization" className="hover:text-snow transition-colors">
                Public Asset Tokenization
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-snow transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="label-caps text-sky mb-4">Legal entity</p>
          <dl className="text-sm space-y-2.5">
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-snow/60">Legal form</dt>
              <dd className="min-w-0 break-words">{company.legalForm}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-snow/60">Registered seat</dt>
              <dd className="min-w-0 break-words">{company.seat}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-snow/60">UID</dt>
              <dd className="min-w-0 break-words">{company.uid}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-snow/60">Register</dt>
              <dd className="min-w-0 break-words">
                <a
                  href={company.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-snow transition-colors"
                >
                  {company.register}
                </a>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-snow/60">Founded</dt>
              <dd className="min-w-0 break-words">
                {company.foundedYear} as {company.formerName}
              </dd>
            </div>
          </dl>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm">
            <li>
              <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-snow transition-colors">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={company.x} target="_blank" rel="noopener noreferrer" className="hover:text-snow transition-colors">
                X
              </a>
            </li>
            <li>
              <Link to="/media-kit" className="hover:text-snow transition-colors">
                Media kit
              </Link>
            </li>
            <li>
              <Link to="/privacypolicy" className="hover:text-snow transition-colors">
                Privacy policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-snow/15 text-xs text-snow/55 leading-relaxed space-y-3">
        <p>
          The content of this website is general information. It is not an offer or solicitation to buy or sell
          securities or other financial instruments, and it is not legal, tax or investment advice. {company.name} is a
          technology company and is not a bank, securities firm or other supervised financial institution.
        </p>
        <p>
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
