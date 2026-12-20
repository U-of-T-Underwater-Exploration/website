import React, { useEffect } from "react";
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Sponsor from "./pages/Sponsor";
import Newsletter from "./pages/Newsletter";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DepthRuler from "./components/DepthRuler";

// Set REACT_APP_HASH_ROUTER=true for static previews that can't rewrite URLs to index.html.
const Router = process.env.REACT_APP_HASH_ROUTER === "true" ? HashRouter : BrowserRouter;

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <Router>
    <ScrollToTop />
    <a
      href="#main"
      className="sr-only z-50 bg-buoy px-4 py-2 text-abyss focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
    <div className="print:hidden">
      <Navbar />
      <DepthRuler />
    </div>
    <main id="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/sponsor" element={<Sponsor />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/newsletter/:id" element={<Newsletter />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
    <div className="print:hidden">
      <Footer />
    </div>
  </Router>
);

export default App;
