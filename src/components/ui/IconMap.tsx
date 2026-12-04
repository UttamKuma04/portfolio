// ============================================================
// IconMap — maps iconKey strings → react-icons SVG components
// Used across Experience, Projects, Certifications, Achievements, etc.
// ============================================================
import type { JSX } from "react";
import {
  FiTrendingUp,
  FiActivity,
  FiHeart,
  FiCode,
  FiLayers,
  FiCloud,
  FiBox,
  FiAward,
  FiZap,
  FiBarChart2,
  FiCpu,
  FiSend,
  FiGithub,
  FiBookOpen,
  FiDatabase,
  FiMonitor,
  FiShield,
  FiTarget,
  FiGlobe,
  FiBriefcase,
  FiCalendar,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi2";
import { LuLeaf } from "react-icons/lu";

export type IconKey =
  | "graduation"
  | "trending-up"
  | "leaf"
  | "activity"
  | "heart-pulse"
  | "code"
  | "layers"
  | "cloud"
  | "box"
  | "award"
  | "zap"
  | "bar-chart"
  | "cpu"
  | "rocket"
  | "github"
  | "book"
  | "database"
  | "monitor"
  | "shield"
  | "target"
  | "globe"
  | "briefcase"
  | "calendar";

type IconComponent = (props: { className?: string }) => JSX.Element;

const iconMap: Record<IconKey, IconComponent> = {
  graduation: ({ className }) => <HiOutlineAcademicCap className={className} />,
  "trending-up": ({ className }) => <FiTrendingUp className={className} />,
  leaf: ({ className }) => <LuLeaf className={className} />,
  activity: ({ className }) => <FiActivity className={className} />,
  "heart-pulse": ({ className }) => <FiHeart className={className} />,
  code: ({ className }) => <FiCode className={className} />,
  layers: ({ className }) => <FiLayers className={className} />,
  cloud: ({ className }) => <FiCloud className={className} />,
  box: ({ className }) => <FiBox className={className} />,
  award: ({ className }) => <FiAward className={className} />,
  zap: ({ className }) => <FiZap className={className} />,
  "bar-chart": ({ className }) => <FiBarChart2 className={className} />,
  cpu: ({ className }) => <FiCpu className={className} />,
  rocket: ({ className }) => <FiSend className={className} />,
  github: ({ className }) => <FiGithub className={className} />,
  book: ({ className }) => <FiBookOpen className={className} />,
  database: ({ className }) => <FiDatabase className={className} />,
  monitor: ({ className }) => <FiMonitor className={className} />,
  shield: ({ className }) => <FiShield className={className} />,
  target: ({ className }) => <FiTarget className={className} />,
  globe: ({ className }) => <FiGlobe className={className} />,
  briefcase: ({ className }) => <FiBriefcase className={className} />,
  calendar: ({ className }) => <FiCalendar className={className} />,
};

/** Renders a mapped SVG icon by key */
export function Icon({ iconKey, className = "w-5 h-5" }: { iconKey: string; className?: string }) {
  const IconComponent = iconMap[iconKey as IconKey];
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
}
