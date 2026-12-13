import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import SmoothScroll, { useLenis } from "./components/SmoothScroll";

function ScrollToTop() {
  const { pathname } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);
  return null;
}
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.tsx"));
const HeritagePage = lazy(() => import("./pages/HeritagePage.tsx"));
const GalleryPage = lazy(() => import("./pages/GalleryPage.tsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.tsx"));
const KingProfile = lazy(() => import("./pages/KingProfile.tsx"));
const TourismPage = lazy(() => import("./pages/TourismPage.tsx"));
const OjowoKingdomPage = lazy(() => import("./pages/OjowoKingdomPage.tsx"));
const JaparaKingdomPage = lazy(() => import("./pages/JaparaKingdomPage.tsx"));
const AtikoriKingdomPage = lazy(() => import("./pages/AtikoriKingdomPage.tsx"));
const OkeSopenKingdomPage = lazy(() => import("./pages/OkeSopenKingdomPage.tsx"));
const OkeAgboKingdomPage = lazy(() => import("./pages/OkeAgboKingdomPage.tsx"));
const ImopeIjebuPage = lazy(() => import("./pages/ImopeIjebuPage.tsx"));
const AparakiPage = lazy(() => import("./pages/AparakiPage.tsx"));
const BlogPage = lazy(() => import("./pages/BlogPage.tsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.tsx"));
const TownsPage = lazy(() => import("./pages/TownsPage.tsx"));
const ObasPage = lazy(() => import("./pages/ObasPage.tsx"));
const ObaProfilePage = lazy(() => import("./pages/ObaProfilePage.tsx"));
const HistoryPage = lazy(() => import("./pages/HistoryPage.tsx"));
const CulturePage = lazy(() => import("./pages/CulturePage"));
const PeoplePage = lazy(() => import("./pages/PeoplePage"));
const ContributePage = lazy(() => import("./pages/ContributePage.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SmoothScroll>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-royal" aria-busy="true" />}>
        <Routes>
          <Route path="/"            element={<Index />} />
          <Route path="/about"       element={<AboutPage />} />
          <Route path="/heritage"    element={<HeritagePage />} />
          <Route path="/gallery"     element={<GalleryPage />} />
          <Route path="/contact"     element={<ContactPage />} />
          <Route path="/tourism"       element={<TourismPage />} />
          <Route path="/ojowo"         element={<OjowoKingdomPage />} />
          <Route path="/japara"        element={<JaparaKingdomPage />} />
          <Route path="/atikori"       element={<AtikoriKingdomPage />} />
          <Route path="/oke-sopen"     element={<OkeSopenKingdomPage />} />
          <Route path="/oke-agbo"      element={<OkeAgboKingdomPage />} />
          <Route path="/imope-ijebu"   element={<ImopeIjebuPage />} />
          <Route path="/aparaki"       element={<AparakiPage />} />
          <Route path="/blog"        element={<BlogPage />} />
          <Route path="/blog/:slug"  element={<BlogPost />} />
          <Route path="/heritage/orimolusi/:slug" element={<KingProfile />} />
          <Route path="/towns"         element={<TownsPage />} />
          <Route path="/obas"          element={<ObasPage />} />
          <Route path="/obas/:slug"    element={<ObaProfilePage />} />
          <Route path="/history"       element={<HistoryPage />} />
          <Route path="/culture"       element={<CulturePage />} />
          <Route path="/people"        element={<PeoplePage />} />
          <Route path="/contribute"    element={<ContributePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*"            element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
      </SmoothScroll>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
