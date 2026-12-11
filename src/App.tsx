import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Index from "./pages/Index";
import Services from "./pages/Services";
import PublicAssetTokenization from "./pages/PublicAssetTokenization";
import Technology from "./pages/Technology";
import CaseStudyMuri from "./pages/CaseStudyMuri";
import Investors from "./pages/Investors";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Briefings from "./pages/Briefings";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import MediaKit from "./pages/MediaKit";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const MURI = "/case-studies/muri-bei-bern";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/solutions" element={<Navigate to="/services" replace />} />
            <Route path="/solutions/public-asset-tokenization" element={<PublicAssetTokenization />} />
            <Route path="/technology" element={<Technology />} />
            <Route path={MURI} element={<CaseStudyMuri />} />
            <Route path="/case-studies" element={<Navigate to={MURI} replace />} />
            <Route path="/projects" element={<Navigate to={MURI} replace />} />
            <Route path="/work" element={<Navigate to={MURI} replace />} />
            <Route path="/investors" element={<Investors />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/insights" element={<Navigate to="/blog" replace />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/briefings" element={<Briefings />} />
            <Route path="/learn" element={<Navigate to="/briefings" replace />} />
            <Route path="/climateactions" element={<Navigate to="/" replace />} />
            <Route path="/media-kit" element={<MediaKit />} />
            <Route path="/privacypolicy" element={<PrivacyPolicy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
