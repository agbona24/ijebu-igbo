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
import { Navigate, useParams } from "react-router-dom";
import { PAGES, PATTERN_REDIRECTS, REDIRECTS, SECTIONS } from "@/lib/sitemap";
import { TOWNS } from "@/data/towns";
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
const SectionPage = lazy(() => import("./pages/SectionPage"));
const MapPage = lazy(() => import("./pages/MapPage"));
const AboutDocPage = lazy(() => import("./pages/AboutDocPage"));
const PersonProfilePage = lazy(() => import("./pages/PersonProfilePage"));

/** Pages with their own component, keyed by the `component` name in sitemap.json. */
const COMPONENTS: Record<string, JSX.Element> = {
  towns: <TownsPage />,
  places: <TourismPage />,
  map: <MapPage />,
  timeline: <HistoryPage />,
  culture: <CulturePage />,
  obas: <ObasPage />,
  hierarchy: <HeritagePage />,
  gallery: <GalleryPage />,
  mission: <AboutDocPage path="/about/mission" />,
  editorial: <AboutDocPage path="/about/editorial-policy" />,
  contact: <ContactPage />,
  people: <PeoplePage />,
  library: <BlogPage />,
  about: <AboutPage />,
};

const TOWN_PAGES: Record<string, JSX.Element> = {
  "oke-sopen": <OkeSopenKingdomPage />,
  ojowo: <OjowoKingdomPage />,
  atikori: <AtikoriKingdomPage />,
  "oke-agbo": <OkeAgboKingdomPage />,
  japara: <JaparaKingdomPage />,
  "imope-ijebu": <ImopeIjebuPage />,
  aparaki: <AparakiPage />,
};

/** Old address to new address, keeping the query string and #fragment. */
function Redirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  const params = useParams();
  const target = to.replace(/:(\w+)/g, (_, k) => params[k] ?? "");
  return <Navigate to={`${target}${search}${hash}`} replace />;
}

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
          <Route path="/" element={<Index />} />
          {SECTIONS.map((sec) => (
            <Route key={sec.path} path={sec.path} element={COMPONENTS[sec.component ?? ""] ?? <SectionPage path={sec.path} />} />
          ))}
          {PAGES.map((p) => (
            <Route key={p.path} path={p.path} element={COMPONENTS[p.component ?? ""] ?? <SectionPage path={p.path} />} />
          ))}
          {TOWNS.map((t) => (
            <Route key={t.key} path={t.slug} element={TOWN_PAGES[t.slug.replace("/towns/", "")]} />
          ))}
          <Route path="/royal/obas/:slug" element={<ObaProfilePage />} />
          <Route path="/royal/orimolusi/:slug" element={<KingProfile />} />
          <Route path="/library/:slug" element={<BlogPost />} />
          <Route path="/people/profile/:slug" element={<PersonProfilePage />} />
          <Route path="/people/:category" element={<PeoplePage />} />
          <Route path="/contribute" element={<ContributePage />} />
          {Object.entries(REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Redirect to={to} />} />
          ))}
          {PATTERN_REDIRECTS.map((r) => (
            <Route key={r.from} path={r.from} element={<Redirect to={r.to} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
      </SmoothScroll>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
