// ============================================================
// App.tsx — root shell, i.e. the sheet of stock.
//
// Two page-level plates mount here rather than per section:
//   HalftoneDefs  the <pattern> registry every inline SVG fills
//                 from — one definition, re-inked by CSS variables
//                 in dark mode, instead of a copy per illustration.
//   GrainOverlay  one fixed noise plate for the whole page.
// ============================================================
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";
import { GrainOverlay, HalftoneDefs } from "./components/ink";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Certifications from "./components/sections/Certifications";
import Achievements from "./components/sections/Achievements";
import Resume from "./components/sections/Resume";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-stock text-body">
        <HalftoneDefs />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Achievements />
          <Resume />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
        <GrainOverlay />
      </div>
    </ThemeProvider>
  );
}
