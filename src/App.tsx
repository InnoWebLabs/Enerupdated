import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import EquipmentPage from "./pages/EquipmentPage";
import ProjectsPage from "./pages/ProjectsPage";
import CertificationsPage from "./pages/CertificationsPage";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";
import NotFoundPage from "./pages/NotFoundPage";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {

  useEffect(() => {
    // Long enough for the current to reach the last stage, counted from page start.
    const timer = window.setTimeout(
      () => document.getElementById("preloader")?.classList.add("done"),
      Math.max(0, 1000 - performance.now()),
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <Router>
        <Layout>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/equipment" element={<EquipmentPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            {/* Old address of a page that was blank. */}
            <Route path="/bms-portfolio" element={<Navigate to="/services#building" replace />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </Router>
    </div>
  );
}
