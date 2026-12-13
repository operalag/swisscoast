import Seo from "@/components/Seo";
import Hero from "@/components/Hero";
import ProofOfConcept from "@/components/home/ProofOfConcept";
import Capabilities from "@/components/home/Capabilities";
import Sectors from "@/components/home/Sectors";
import SolutionsTeaser from "@/components/home/SolutionsTeaser";
import TrustTeaser from "@/components/home/TrustTeaser";
import InsightsTeaser from "@/components/home/InsightsTeaser";
import SwissLandmarks from "@/components/home/SwissLandmarks";
import CompanyStrip from "@/components/home/CompanyStrip";
import ConversionPaths from "@/components/site/ConversionPaths";
import { websiteSchema } from "@/data/site";

const Index = () => {
  return (
    <>
      <Seo
        title="Swisscoast AG | Institutional DLT Infrastructure Switzerland"
        description="Swiss institutional DLT infrastructure for sovereign assets, public utilities and real-world tokenization. Explore the Muri bei Bern municipal case."
        path="/"
        keywords="public asset tokenization Switzerland, institutional DLT infrastructure, tokenization of public utilities, municipal bond tokenization, GovTech blockchain Schweiz, Tokenisierung öffentliche Infrastruktur, Hedera Hashgraph Schweiz, Registerwertrechte, digitale Gemeindegutscheine, Swisscoast AG Pfäffikon SZ"
        jsonLd={websiteSchema}
      />
      <Hero />
      <ProofOfConcept />
      <Capabilities />
      <Sectors />
      <SolutionsTeaser />
      <TrustTeaser />
      <SwissLandmarks />
      <CompanyStrip />
      <InsightsTeaser />
      <ConversionPaths />
    </>
  );
};

export default Index;
