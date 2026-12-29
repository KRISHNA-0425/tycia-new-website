import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import PortfolioPage from "./pages/PortfolioPage";
import ThemePage from "./pages/ThemePage";
import InitiativePage from "./pages/InitiativePage";
import HowWeIncubatePage from "./pages/HowWeIncubatePage";
import PeoplePage from "./pages/PeoplePage";
import InsightsPage from "./pages/InsightsPage";
import PartnerPage from "./pages/PartnerPage";
import SupportPage from "./pages/SupportPage";
import CareersPage from "./pages/CareersPage";
import HrLoginPage from "./pages/HrLoginPage";
import HrDashboardPage from "./pages/HrDashboardPage";

export default function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  );
}
