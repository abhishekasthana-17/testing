import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import {
  HomePage,
  AboutPage,
  NewsPage,
  CareersPage,
  ApplyPage,
  InvestorsForm,
  TechnologyPartnersPage,
  LocalPartnersPage,
  PartnershipsPage,
  Banks,
  SoftwarePartners,
  VisionaryDev,
  BeamForBusiness,
  TermsPage,
  PrivacyPage,
  ContactPage,
  NotFoundPage,
  PayInStorePage,
  PayOnlinePage,
  HelpCenter,
  LsInstallationForm,
  OsInstallationForm,
  MobileDeveloper,
  JavaScalaDeveloper,
  PluginDeveloper,
  DiscoverFuture,
  GraphicDesigner,
  SeoSpecialist,
  FullStackWeb3Developer,
  Designer,
  SecurityDeveloper,
  SocialMediaSpecialist,
  InternationalProjectManager,
  Tester,
  CybersecurityDeveloper,
  SalesAgent,
  LpForm,
  CareerApplicationPage,
} from "./pages";
import MainLayout from "./components/Layout/MainLayout";
import ChatBot from "./components/ChatBot/ChatBot";
import ScrollToTop from "./components/ScrollToTop";
import NewsletterPopup from "./components/NewsletterPopup/NewsletterPopup";
import BeamNewsStatic from "./pages/BeamNewsStatic";
import StrapiPage from "./components/StrapiPage";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Redirect explicit index file to root */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about-us" element={<AboutPage />} />
            <Route path="news" element={<NewsPage />} />

            {/* Beam News Routes */}
            <Route path="beamnews" element={<BeamNewsStatic />} />
            <Route path="beam-news" element={<BeamNewsStatic />} />
            <Route path="beam-news-static" element={<BeamNewsStatic />} />

            {/* Careers */}
            <Route path="careers" element={<CareersPage />} />
            <Route path="careers/spontaneous-application" element={<ApplyPage />} />
            <Route path="careers/apply" element={<ApplyPage />} />

            {/* Investor Form and Redirects */}
            <Route path="investors-form" element={<InvestorsForm />} />
            <Route path="investors" element={<Navigate to="/investors-form" replace />} />
            <Route path="forinvestors" element={<Navigate to="/investors-form" replace />} />

            {/* Technology & Partners */}
            <Route path="technology-partnerships" element={<TechnologyPartnersPage />} />
            <Route path="banks" element={<Banks />} />
            <Route path="software-partners" element={<SoftwarePartners />} />
            <Route path="for-software-partners" element={<SoftwarePartners />} />
            <Route path="visionary-developers" element={<VisionaryDev />} />
            <Route path="local-partners" element={<LocalPartnersPage />} />
            <Route path="lp-form" element={<LpForm />} />
            {/* Redirect Partnerships to Technology Partnerships for consistent content */}
            <Route path="partnerships" element={<Navigate to="/technology-partnerships" replace />} />

            {/* Payments */}
            <Route path="pay-in-store" element={<PayInStorePage />} />
            <Route path="pay-online" element={<PayOnlinePage />} />
            <Route path="local-store" element={<BeamForBusiness />} />

            {/* Legal & Contact */}
            <Route path="terms-and-conditions" element={<TermsPage />} />
            <Route path="privacy-policy" element={<PrivacyPage />} />
            <Route path="contacts" element={<ContactPage />} />
            <Route path="help-center" element={<HelpCenter />} />

            {/* Redirects for legacy/legal links */}
            <Route path="terms" element={<Navigate to="/terms-and-conditions" replace />} />
            <Route path="privacy" element={<Navigate to="/privacy-policy" replace />} />

            {/* Installation Forms */}
            <Route path="ls-inst-form" element={<LsInstallationForm />} />
            <Route path="os-inst-form" element={<OsInstallationForm />} />

            {/* Career Roles */}
            <Route path="careers/mobile-developer" element={<MobileDeveloper />} />
            <Route path="careers/java-scala-developer" element={<JavaScalaDeveloper />} />
            <Route path="careers/plugin-developer-for-e-commerce-platforms" element={<PluginDeveloper />} />
            <Route path="careers/discover-your-future-with-beam-wallet" element={<DiscoverFuture />} />
            <Route path="careers/graphic-designer" element={<GraphicDesigner />} />
            <Route path="careers/seo-specialist" element={<SeoSpecialist />} />
            <Route path="careers/fullstack-web3-developer" element={<FullStackWeb3Developer />} />
            <Route path="careers/designer" element={<Designer />} />
            <Route path="careers/security-developer" element={<SecurityDeveloper />} />
            <Route path="careers/social-media-specialist" element={<SocialMediaSpecialist />} />
            <Route path="careers/international-project-manager" element={<InternationalProjectManager />} />
            <Route path="careers/tester" element={<Tester />} />
            <Route path="careers/cybersecurity-developer" element={<CybersecurityDeveloper />} />
            <Route path="careers/sales-agent" element={<SalesAgent />} />

            {/* Fallbacks */}
            <Route path="404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <ChatBot />
        <NewsletterPopup />
      </Router>
    </>
  );
}

export default App;
