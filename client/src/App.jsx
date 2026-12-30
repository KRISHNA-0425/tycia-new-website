import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const ThemePage = lazy(() => import("./pages/ThemePage"));
const InitiativePage = lazy(() => import("./pages/InitiativePage"));
const HowWeIncubatePage = lazy(() => import("./pages/HowWeIncubatePage"));
const PeoplePage = lazy(() => import("./pages/PeoplePage"));
const InsightsPage = lazy(() => import("./pages/InsightsPage"));
const PartnerPage = lazy(() => import("./pages/PartnerPage"));
const SupportPage = lazy(() => import("./pages/SupportPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const HrLoginPage = lazy(() => import("./pages/HrLoginPage"));
const HrDashboardPage = lazy(() => import("./pages/HrDashboardPage"));

function PageFallback() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#6e6e73", fontSize: "0.95rem" }}>
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about.html" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio.html" element={<PortfolioPage />} />
            <Route path="/theme" element={<ThemePage />} />
            <Route path="/theme.html" element={<ThemePage />} />
            <Route path="/initiative" element={<InitiativePage />} />
            <Route path="/initiative.html" element={<InitiativePage />} />
            <Route path="/how-we-incubate" element={<HowWeIncubatePage />} />
            <Route path="/how-we-incubate.html" element={<HowWeIncubatePage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/people.html" element={<PeoplePage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights.html" element={<InsightsPage />} />
            <Route path="/partner" element={<PartnerPage />} />
            <Route path="/partner.html" element={<PartnerPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/support.html" element={<SupportPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers.html" element={<CareersPage />} />
            <Route path="/hr/login" element={<HrLoginPage />} />
            <Route path="/hr/dashboard" element={<HrDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
