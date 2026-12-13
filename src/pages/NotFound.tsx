import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Seo from "@/components/Seo";
import TextLink from "@/components/site/TextLink";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <section className="bg-gradient-sky pt-40 pb-32 min-h-[70vh]">
      <Seo title="Page not found — Swisscoast AG" description="The requested page does not exist." path={location.pathname} noindex />
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="label-caps text-primary mb-4">ERROR 404</p>
          <h1 className="text-4xl sm:text-6xl font-light heading-tight mb-6">This page does not exist</h1>
          <p className="text-lg text-muted-foreground mb-10">
            The address may have changed during the restructuring of this site.
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-2">
            <TextLink to="/">Home</TextLink>
            <TextLink to="/services">Solutions</TextLink>
            <TextLink to="/blog">Insights</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
