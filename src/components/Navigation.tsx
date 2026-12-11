import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { primaryNav } from "@/data/site";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "label-caps transition-colors duration-300",
    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
  );

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border print:hidden">
      <nav className="container mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-6" aria-label="Main">
        <Link to="/" className="label-caps text-foreground shrink-0" aria-label="Swisscoast AG — home">
          SWISSCOAST
        </Link>

        <div className="hidden lg:flex items-center gap-6 xl:gap-9">
          {primaryNav.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              cn(
                "label-caps rounded-md border px-4 py-2 transition-colors duration-300",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground",
              )
            }
          >
            Contact
          </NavLink>
          <ThemeToggle />
        </div>

        <div className="flex lg:hidden items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-muted transition-colors"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div id="mobile-menu" className="lg:hidden bg-background border-t border-border max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 py-4 flex flex-col">
            {[...primaryNav, { label: "Contact", to: "/contact" }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "label-caps py-3.5 border-b border-border last:border-b-0 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
