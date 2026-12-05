// ============================================================
// Hero — the cover of the book.
//
// Three decorative ink plates cross behind the type: a pink blob,
// a blue blob and a yellow screen band. They are positioned to
// OVERLAP on purpose — that is where the page shows what three
// inks can do (pink x blue = plum, blue x yellow = green). Without
// deliberate crossings the ink system is just three flat colours.
//
// The plates are all clear of the headline's own box, so nothing
// readable ever sits on a dot screen.
// ============================================================
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail, FiCode } from "react-icons/fi";
import { Link } from "react-scroll";
import { personalInfo, stats } from "../../data/resumeData";
import Button from "../ui/Button";
import RotatingRole from "../ui/RotatingRole";
import { Halftone, InkReveal, InkShape, Misregister, SpotIllustration } from "../ink";
import { tilt } from "../../lib/press";

const SOCIALS = [
  { href: personalInfo.github, icon: FiGithub, label: "GitHub" },
  { href: personalInfo.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: personalInfo.leetcode, icon: FiCode, label: "LeetCode" },
  { href: `mailto:${personalInfo.email}`, icon: FiMail, label: "Email" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      /* Top padding clears the fixed h-16 navbar and then adds
         breathing room, so the headline sits below the nav rather
         than underneath it. */
      className="hero-shell plate-group flex items-center px-6 pb-24 pt-28 sm:px-10 sm:pt-32 lg:px-20 xl:px-28"
    >
      {/* ── The ink plates. Decorative, inert, deliberately crossing. ── */}
      <InkShape
        seed="hero-plate-pink"
        mode="blob"
        ink={1}
        flat
        className="-right-16 top-[12%] h-[22rem] w-[22rem] sm:right-[4%] sm:h-[26rem] sm:w-[26rem]"
      />
      <InkShape
        seed="hero-plate-blue"
        mode="blob"
        ink={2}
        pitch="coarse"
        className="-right-6 top-[32%] h-[18rem] w-[18rem] sm:right-[14%] sm:h-[22rem] sm:w-[22rem]"
      />
      <Halftone
        ink={3}
        pitch="coarse"
        className="hidden sm:block bottom-[4%] left-[-14%] h-64 w-64 rounded-blob"
      />

      <div className="above-plate w-full">
        <InkReveal layer={0}>
          <p className="label-cap mb-5">Backend engineer &middot; New Delhi</p>
        </InkReveal>

        {/* The name, set largest, in the display face. This is the
            book's title page. */}
        <InkReveal layer={0}>
          <h1 className="font-display text-[3.4rem] font-extrabold leading-[0.95] text-strong sm:text-7xl lg:text-8xl">
            <Misregister seed={personalInfo.name} ink={1}>
              {personalInfo.name}
            </Misregister>
          </h1>
        </InkReveal>

        {/* The rotating role gets a flat ink shape printed behind it.
            The plate overprints the blobs it crosses. */}
        <InkReveal layer={1} className="mt-6">
          <RotatingRole
            roles={personalInfo.roles}
            className="font-display text-2xl font-semibold text-strong sm:text-4xl"
          />
        </InkReveal>

        <InkReveal layer={2} className="mt-7">
          <p className="copy max-w-copy text-lg">
            I&rsquo;m a Python and Django developer building scalable backend
            systems &mdash; high-throughput APIs, ETL pipelines and
            AI-integrated services that hold up under load.
          </p>
        </InkReveal>

        <InkReveal layer={0} className="mt-10">
          <div className="flex flex-wrap items-center gap-4">
            <Button href={personalInfo.resumeUrl} download variant="ink" seed="resume">
              <FiDownload className="h-4 w-4" />
              View Resume
            </Button>
            <Link to="contact" smooth duration={500} offset={-64}>
              <Button seed="get-in-touch">Get in touch</Button>
            </Link>
          </div>
        </InkReveal>

        <InkReveal layer={1} className="mt-7">
          <ul className="flex items-center gap-2.5">
            {SOCIALS.map(({ href, icon: SocialIcon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="press-btn"
                  style={{ ["--btn-tilt" as string]: `${tilt(label, 1.4)}deg` }}
                  aria-label={label}
                >
                  <span aria-hidden="true" className="press-btn__fill" />
                  <span className="press-btn__label !p-3">
                    <SocialIcon className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </InkReveal>

        {/* Stats as four hand-cut shapes, each on a different drum
            pass so the row prints ink by ink. */}
        <ul className="mt-14 grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <li key={stat.label}>
              <InkReveal layer={i % 3}>
                <InkShape
                  seed={stat.label}
                  ink={((i % 3) + 1) as 1 | 2 | 3}
                  edgeInk={(((i + 1) % 3) + 1) as 1 | 2 | 3}
                  interactive
                  className="h-full px-4 py-4"
                  as="div"
                >
                  <p className="font-display text-3xl font-extrabold text-strong">
                    {stat.value}
                  </p>
                  <p className="label-cap mt-1.5">{stat.label}</p>
                </InkShape>
              </InkReveal>
            </li>
          ))}
        </ul>

        <InkReveal layer={2} className="mt-16">
          <Link
            to="about"
            smooth
            duration={500}
            offset={-64}
            className="group inline-flex cursor-pointer items-center gap-3"
          >
            <SpotIllustration name="terminal" className="h-10 w-10" />
            <span className="label-cap">Read on</span>
            <FiArrowDown className="h-4 w-4 text-ink2" aria-hidden="true" />
          </Link>
        </InkReveal>
      </div>
    </section>
  );
}
