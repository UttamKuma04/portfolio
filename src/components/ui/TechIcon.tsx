// ============================================================
// TechIcon — brand mark for a skill, printed in ONE of the three
// inks. Never in its brand colour.
//
// This is the single biggest thing a tech-stack section does to
// break a spot-ink palette: 40-odd logos in their official hex
// values (#3776AB, #F7DF1E, #44B78B, ...) is 40 extra inks, and
// the press only has three. So the glyph takes `currentColor` and
// inherits whatever ink the thing around it is printed in — the
// chip's label colour, or the body ink in a list.
//
// The `color` / `dark` fields in the map below are KEPT rather
// than deleted: they are the record of which entries are real
// brand marks and which are concepts with no logo at all, which is
// what makes the fallback choices below reviewable. They are
// simply not applied any more.
//
// Roughly a third of the stack is a concept, not a product — OOP,
// Caching, DSA, Load Balancing. Those have no logo and no brand
// colour, so they use a considered Feather glyph.
//
// Amazon pulled its marks from Simple Icons over trademark policy,
// so AWS uses Font Awesome's FaAws.
// ============================================================
import type { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiGraphql,
  SiSocketdotio,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiMongodb,
  SiSqlite,
  SiDocker,
  SiGithubactions,
  SiLinux,
  SiNginx,
  SiGunicorn,
  SiCelery,
  SiJsonwebtokens,
  SiPostman,
  SiSwagger,
  SiPytest,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import {
  FiBox,
  FiDatabase,
  FiMonitor,
  FiGlobe,
  FiLayers,
  FiShield,
  FiZap,
  FiRefreshCw,
  FiActivity,
  FiInbox,
  FiTrendingUp,
  FiCheckSquare,
  FiCpu,
  FiSliders,
  FiServer,
  FiGrid,
  FiGitBranch,
} from "react-icons/fi";

interface Entry {
  icon: IconType;
  /** Official brand hex. Omitted for concepts, which inherit currentColor. */
  color?: string;
  /** Substitute used in dark mode when the brand colour disappears. */
  dark?: string;
}

const ICONS: Record<string, Entry> = {
  // ── Languages ──
  Python: { icon: SiPython, color: "#3776AB" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  HTML5: { icon: SiHtml5, color: "#E34F26" },
  CSS3: { icon: SiCss, color: "#663399", dark: "#A472D0" },
  SQL: { icon: FiDatabase },
  OOP: { icon: FiBox },

  // ── Frontend ──
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#000000", dark: "#FFFFFF" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  Bootstrap: { icon: SiBootstrap, color: "#7952B3", dark: "#A98BD6" },
  "Responsive UI": { icon: FiMonitor },

  // ── Backend ──
  Django: { icon: SiDjango, color: "#092E20", dark: "#44B78B" },
  "Django REST Framework": { icon: SiDjango, color: "#092E20", dark: "#44B78B" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  Flask: { icon: SiFlask, color: "#000000", dark: "#FFFFFF" },
  "REST APIs": { icon: FiGlobe },
  GraphQL: { icon: SiGraphql, color: "#E10098" },
  WebSockets: { icon: SiSocketdotio, color: "#010101", dark: "#FFFFFF" },
  Microservices: { icon: FiLayers },
  Middleware: { icon: FiLayers },
  "Security Middleware": { icon: FiShield },

  // ── Databases ──
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Redis: { icon: SiRedis, color: "#FF4438" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  SQLite: { icon: SiSqlite, color: "#003B57", dark: "#6BB8D6" },
  "Query Tuning": { icon: FiZap },
  "Database Design": { icon: FiDatabase },

  // ── Cloud & DevOps ──
  "AWS S3": { icon: FaAws, color: "#FF9900" },
  "AWS EC2": { icon: FaAws, color: "#FF9900" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  "CI/CD": { icon: FiRefreshCw },
  Linux: { icon: SiLinux, color: "#FCC624" },
  Nginx: { icon: SiNginx, color: "#009639" },
  Gunicorn: { icon: SiGunicorn, color: "#499848" },
  Celery: { icon: SiCelery, color: "#37814A", dark: "#5FB573" },

  // ── System design ──
  "JWT Authentication": {
    icon: SiJsonwebtokens,
    color: "#000000",
    dark: "#FFFFFF",
  },
  "API Security": { icon: FiShield },
  "Load Balancing": { icon: FiActivity },
  Caching: { icon: FiZap },
  "Async Processing": { icon: FiRefreshCw },
  "Message Queues": { icon: FiInbox },
  "Scalable Architecture": { icon: FiTrendingUp },

  // ── Tooling & AI ──
  Postman: { icon: SiPostman, color: "#FF6C37" },
  "Swagger/OpenAPI": { icon: SiSwagger, color: "#85EA2D" },
  pytest: { icon: SiPytest, color: "#0A9EDC" },
  unittest: { icon: FiCheckSquare },
  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub, color: "#181717", dark: "#FFFFFF" },
  "AI/ML Integrations": { icon: FiCpu },
  "Rate Limiting": { icon: FiSliders },
  "LLM APIs": { icon: FiCpu },

  // ── Fundamentals ──
  DBMS: { icon: FiDatabase },
  OS: { icon: FiServer },
  "Computer Networks": { icon: FiGlobe },
  OOPs: { icon: FiBox },
  SDLC: { icon: FiRefreshCw },
  "Design Patterns": { icon: FiGrid },
  DSA: { icon: FiGitBranch },
};

const FALLBACK: Entry = { icon: FiBox };

export function TechIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const { icon: Glyph } = ICONS[name] ?? FALLBACK;

  // currentColor, deliberately: the mark is printed in whichever
  // ink its surroundings are already using, so a row of logos is
  // one pass through the drum instead of forty.
  return <Glyph className={`shrink-0 ${className}`} aria-hidden="true" />;
}

export const MAPPED_TECH = ICONS;
