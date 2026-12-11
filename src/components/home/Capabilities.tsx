import { Landmark, Network, Wallet } from "lucide-react";
import { infrastructureClaim, nodeHeadline } from "@/data/infrastructure";
import { Section } from "@/components/site/Section";
import TextLink from "@/components/site/TextLink";

const capabilities = [
  {
    icon: Network,
    title: nodeHeadline,
    description:
      "Swisscoast operates nodes of a banking-grade infrastructure in a Swiss consortium ledger, sealed entirely in Switzerland, and delivers the solutions that run on it.",
    link: { label: "Node infrastructure", to: "/technology#infrastructure" },
  },
  {
    icon: Wallet,
    title: "Payment solutions for municipalities",
    description:
      "Citizen wallets, QR-code payment at local businesses and one auditable record for the municipality, in production in Muri bei Bern.",
    link: { label: "Municipal payments", to: "/services#municipal-payments" },
  },
  {
    icon: Landmark,
    title: "Public asset tokenization",
    description:
      "Bonds, infrastructure financing, concessions and earmarked programmes issued as ledger-based instruments under Swiss law, settled in francs.",
    link: { label: "Tokenization solutions", to: "/solutions/public-asset-tokenization" },
  },
];

/** What Swisscoast runs today, stated without figures. */
const Capabilities = () => (
  <Section tone="ocean" ariaLabel="What Swisscoast operates">
    <div className="max-w-3xl mb-10 sm:mb-16">
      <p className="label-caps text-sky mb-4">WHAT WE RUN</p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">{infrastructureClaim}</h2>
      <p className="mt-6 text-base sm:text-lg text-snow/80 leading-relaxed">
        Public value needs infrastructure that keeps running and stays under a jurisdiction its owners can rely on.
        Swisscoast builds, operates and licenses that infrastructure.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      {capabilities.map(({ icon: Icon, title, description, link }) => (
        <article key={title} className="flex flex-col rounded-lg border border-snow/20 bg-snow/5 p-6 sm:p-8 backdrop-blur">
          <Icon className="h-7 w-7 text-sky mb-6" strokeWidth={1.25} aria-hidden="true" />
          <h3 className="text-xl sm:text-2xl font-light heading-tight mb-4">{title}</h3>
          <p className="text-snow/80 leading-relaxed flex-1">{description}</p>
          <TextLink to={link.to} onDark className="mt-6">
            {link.label}
          </TextLink>
        </article>
      ))}
    </div>
  </Section>
);

export default Capabilities;
