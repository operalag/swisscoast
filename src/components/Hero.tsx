import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-swisscoast-blue.jpg";
import { claim } from "@/data/site";

const Hero = () => {
  return (
    <section
      className="relative min-h-[100svh] lg:min-h-[46rem] lg:h-[88vh] lg:max-h-[56rem] flex items-center overflow-hidden"
      aria-label="Swisscoast AG — institutional DLT infrastructure, engineered in Switzerland since 2003"
    >
      <img
        src={heroImage}
        alt="Snow-covered Swiss Alps reflected in a deep blue mountain lake"
        width={1920}
        height={1088}
        ref={(image) => image?.setAttribute("fetchpriority", "high")}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-navy/35" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="max-w-7xl mx-auto">
          <p className="label-caps text-snow/75 mb-5 sm:mb-8 reveal">SWISSCOAST AG · PFÄFFIKON SZ · SINCE 2003</p>
          <h1 className="text-[1.75rem] leading-[1.15] sm:text-5xl lg:text-6xl font-light text-snow heading-tight max-w-5xl reveal">
            {claim.headline}
          </h1>
          <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-snow/90 font-light max-w-3xl reveal-delayed">
            {claim.tagline}
          </p>

          <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row gap-4 sm:gap-6 reveal-delayed">
            <a
              href="#proof"
              className="group inline-flex items-center justify-between gap-4 rounded-md bg-snow px-6 py-4 text-sm font-medium tracking-wide text-navy transition-colors duration-300 hover:bg-sky"
            >
              See the live municipal case
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
            </a>
            <Link
              to="/services"
              className="group inline-flex items-center justify-between gap-4 rounded-md border border-snow/50 px-6 py-4 text-sm font-medium tracking-wide text-snow transition-colors duration-300 hover:bg-snow/10"
            >
              Explore the solutions
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
