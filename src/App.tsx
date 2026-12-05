// ============================================================
// App.tsx: the document shell.
//
// Two columns on desktop (sticky docs rail + one content
// column), a sticky top bar on mobile. The content is a single
// column at every width. No sidebars-within-sidebars, no
// two-up grids of cards.
//
// Heading hierarchy, which the sections depend on:
//   h1  the page title, once, in Overview
//   h2  one per section
//   h3  entries within a section (a role, a project)
// Nothing skips a level.
// ============================================================
import { ThemeProvider } from "./context/ThemeContext";

import { SidebarNav } from "./components/docs";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";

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
      {/* First focusable element in the DOM. */}
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <ScrollProgress />

      <div className="app-shell">
        <SidebarNav />

        <div className="min-w-0">
          <main id="main" className="content">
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
        </div>
      </div>

      <BackToTop />
    </ThemeProvider>
  );
}
