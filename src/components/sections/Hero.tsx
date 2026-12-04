// ============================================================
// Hero — full-height, centred, single column. The headline is
// the role (not the name), set huge in monospace at NORMAL
// weight: the scale carries it, so bolding would overpower.
// ============================================================
import { motion } from "framer-motion";
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail, FiCode } from "react-icons/fi";
import { Link } from "react-scroll";
import { personalInfo, stats } from "../../data/resumeData";
import Button from "../ui/Button";
import RotatingRole from "../ui/RotatingRole";

const SOCIALS = [
  { href: personalInfo.github, icon: FiGithub, label: "GitHub" },
  { href: personalInfo.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: personalInfo.leetcode, icon: FiCode, label: "LeetCode" },
  { href: `mailto:${personalInfo.email}`, icon: FiMail, label: "Email" },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section
      id="hero"
      /* Top padding must clear the fixed h-16 (64px) navbar and then add
         breathing room on top of it — otherwise the headline renders
         underneath the nav rather than below it. */
      className="relative flex min-h-screen items-center justify-center px-6 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-16 xl:px-24"
    >
      {/* Faint 2px grid, echoing the border language */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-70"
        aria-hidden="true"
      >
        <div className="hero-grid h-full w-full max-w-5xl" />
      </div>

      <div className="relative z-10 w-full text-center">
        <motion.div {...rise(0)}>
          <RotatingRole
            roles={personalInfo.roles}
            className="hero-role mb-6 font-mono font-normal text-secondary dark:text-white"
          />
          <p className="font-mono text-xl font-light text-secondary-light dark:text-white sm:text-2xl">
            Building systems that hold up under load
          </p>
        </motion.div>

        <motion.div {...rise(0.15)} className="mx-auto mt-8 max-w-3xl">
          <p className="font-mono text-lg leading-relaxed text-secondary-light dark:text-white/90">
            I&rsquo;m {personalInfo.name}, a Python and Django developer
            passionate about building scalable backend systems and solving
            real-world problems.
          </p>
        </motion.div>

        <motion.div
          {...rise(0.3)}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href={personalInfo.resumeUrl} download variant="solid">
            <FiDownload className="h-4 w-4" />
            View Resume
          </Button>
          <Link to="contact" smooth duration={500} offset={-64}>
            <Button>Get in touch</Button>
          </Link>
        </motion.div>

        <motion.div
          {...rise(0.4)}
          className="mt-6 flex items-center justify-center gap-3"
        >
          {SOCIALS.map(({ href, icon: SocialIcon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-ink bg-page text-secondary transition-colors hover:bg-sky dark:text-white"
              aria-label={label}
            >
              <SocialIcon className="h-4 w-4" />
            </a>
          ))}
        </motion.div>

        {/* Stat row — each a pressable card */}
        <motion.div
          {...rise(0.5)}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="card-minimal p-4">
              <p className="font-mono text-2xl text-ink dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink/70 dark:text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div {...rise(0.7)} className="mt-16 flex justify-center">
          <Link
            to="about"
            smooth
            duration={500}
            offset={-64}
            className="group flex cursor-pointer flex-col items-center gap-2 font-mono text-xs text-secondary-light dark:text-white/70"
          >
            scroll
            <FiArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
