import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  createRoutesFromElements,
  generatePath,
  matchRoutes,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
  type Location,
} from "react-router-dom";
import { Suspense, type ReactElement } from "react";
import SmoothScroll from "./components/SmoothScroll";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import TabBar from "@/components/TabBar";
import { usePageTransition } from "@/hooks/usePageTransition";
import { page, type Preloadable } from "@/lib/page";
import { PAGES, PATTERN_REDIRECTS, REDIRECTS, SECTIONS } from "@/lib/sitemap";
import { TOWNS } from "@/data/towns";
const NotFound = page(() => import("./pages/NotFound.tsx"));
const AboutPage = page(() => import("./pages/AboutPage.tsx"));
const HeritagePage = page(() => import("./pages/HeritagePage.tsx"));
const GalleryPage = page(() => import("./pages/GalleryPage.tsx"));
const ContactPage = page(() => import("./pages/ContactPage.tsx"));
const KingProfile = page(() => import("./pages/KingProfile.tsx"));
const TourismPage = page(() => import("./pages/TourismPage.tsx"));
const OjowoKingdomPage = page(() => import("./pages/OjowoKingdomPage.tsx"));
const JaparaKingdomPage = page(() => import("./pages/JaparaKingdomPage.tsx"));
const AtikoriKingdomPage = page(() => import("./pages/AtikoriKingdomPage.tsx"));
const OkeSopenKingdomPage = page(() => import("./pages/OkeSopenKingdomPage.tsx"));
const OkeAgboKingdomPage = page(() => import("./pages/OkeAgboKingdomPage.tsx"));
const ImopeIjebuPage = page(() => import("./pages/ImopeIjebuPage.tsx"));
const AparakiPage = page(() => import("./pages/AparakiPage.tsx"));
const BlogPage = page(() => import("./pages/BlogPage.tsx"));
const BlogPost = page(() => import("./pages/BlogPost.tsx"));
const TownsPage = page(() => import("./pages/TownsPage.tsx"));
const ObasPage = page(() => import("./pages/ObasPage.tsx"));
const ObaProfilePage = page(() => import("./pages/ObaProfilePage.tsx"));
const HistoryPage = page(() => import("./pages/HistoryPage.tsx"));
const OjudeObaPage = page(() => import("./pages/OjudeObaPage.tsx"));
const CulturePage = page(() => import("./pages/CulturePage"));
const PeoplePage = page(() => import("./pages/PeoplePage"));
const ContributePage = page(() => import("./pages/ContributePage.tsx"));
const SectionPage = page(() => import("./pages/SectionPage"));
const MapPage = page(() => import("./pages/MapPage"));
const AboutDocPage = page(() => import("./pages/AboutDocPage"));
const PersonProfilePage = page(() => import("./pages/PersonProfilePage"));

/** Pages with their own component, keyed by the `component` name in sitemap.json. */
const COMPONENTS: Record<string, JSX.Element> = {
  towns: <TownsPage />,
  places: <TourismPage />,
  map: <MapPage />,
  timeline: <HistoryPage />,
  culture: <CulturePage />,
  "ojude-oba": <OjudeObaPage />,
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

const ROUTE_ELEMENTS = (
  <>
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
  </>
);
const ROUTES = createRoutesFromElements(ROUTE_ELEMENTS);

/** Fetch the page behind an address, or say where the address now lives. */
function prepare(location: Location) {
  const match = matchRoutes(ROUTES, location)?.at(-1);
  const element = match?.route.element as ReactElement | undefined;
  if (element?.type === Redirect) {
    return { redirect: `${generatePath(element.props.to, match?.params)}${location.search}${location.hash}` };
  }
  return { load: (element?.type as Partial<Preloadable> | undefined)?.preload?.() };
}

function Pages() {
  const { shown, loading } = usePageTransition(prepare);
  return (
    <>
      {loading && <div role="progressbar" aria-label="Loading page" className="page-progress" />}
      <Suspense fallback={<div className="min-h-screen bg-royal" aria-busy="true" />}>
        <Routes location={shown}>{ROUTE_ELEMENTS}</Routes>
      </Suspense>
    </>
  );
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SmoothScroll>
      <BrowserRouter>
        <Pages />
        <TabBar />
      </BrowserRouter>
      </SmoothScroll>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
