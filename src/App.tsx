import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import CertificationsPage from "./pages/CertificationsPage";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";
import NotFoundPage from "./pages/NotFoundPage";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  // The preloader itself is in index.html; this only slides it away.
  useEffect(() => {
    const hide = () => document.getElementById("preloader")?.classList.add("done");
    let timer: number;
    // Long enough for the current to reach the last stage (1.7s), counted from page start.
    const handleReady = () => {
      timer = window.setTimeout(hide, Math.max(0, 1800 - performance.now()));
    };
    // Slow photos must not hold the whole site hostage.
    const cap = window.setTimeout(hide, Math.max(0, 4000 - performance.now()));

    if (document.readyState === "complete") {
      handleReady();
    } else {
      window.addEventListener("load", handleReady);
    }

    return () => {
      window.removeEventListener("load", handleReady);
      clearTimeout(timer);
      clearTimeout(cap);
    };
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
