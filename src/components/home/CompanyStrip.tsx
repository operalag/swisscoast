import { company } from "@/data/site";
import { milestones } from "@/data/milestones";
import SourceNote from "@/components/site/SourceNote";
import TextLink from "@/components/site/TextLink";
import { Backdrop } from "@/components/site/Section";

const unicef = milestones.find((milestone) => milestone.year === "2017")!;

/** Company background with the UNICEF reference, on a dark band. */
const CompanyStrip = () => (
  <section className="relative overflow-hidden bg-navy text-snow py-16 sm:py-24 lg:py-28" aria-label="About Swisscoast AG">
    <Backdrop landmark="bern" opacityClass="opacity-20" fadeClass="bg-gradient-to-b from-navy/40 to-navy/90" onDark />
    <div className="relative container mx-auto px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="label-caps text-sky mb-4">THE COMPANY</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">
            A Swiss stock corporation, building software since {company.foundedYear}
          </h2>
          <div className="mt-8 space-y-5 text-base sm:text-lg text-snow/80 leading-relaxed">
            <p>
              {company.name} was founded in {company.foundedYear} as {company.formerName} and became a stock corporation
              in {company.convertedYear}. It is a privately held, for-profit company with its offices in Pfäffikon SZ.
            </p>
            <p>
              The company builds, operates and licenses ledger infrastructure for institutions that issue and manage
              public value.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
            <TextLink to="/about" onDark>
              About the company
            </TextLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-10 backdrop-blur">
            <p className="label-caps text-sky mb-4">REFERENCE · INTERNATIONAL ORGANISATIONS</p>
            <h3 className="text-2xl sm:text-3xl font-light heading-tight">A smart contract for UNICEF, in 2017</h3>
            <p className="mt-5 text-snow/80 leading-relaxed">
              Swisscoast realised an Ethereum smart contract that forwarded the proceeds of a charity auction directly to
              UNICEF's own smart contract. It was reported at the time as the first UNICEF Ethereum smart contract.
            </p>
            <p className="mt-4 text-snow/80 leading-relaxed">
              Funds for an international organisation must arrive where they were promised, visibly and without
              detours. That requirement has shaped how Swisscoast builds for UN bodies, NGOs and foundations ever since.
            </p>
            {unicef.source && <SourceNote source={unicef.source} onDark className="mt-6" />}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CompanyStrip;
