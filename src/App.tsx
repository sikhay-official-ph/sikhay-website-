import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Navbar, type AppView } from "./components/Navbar";
import { ModalDrawer, type ModalState } from "./components/ModalDrawer";
import { CatalogueView } from "./components/CatalogueView";
import {
  OrganizationalHierarchyTree,
  SikappTimeline,
} from "./components/HierarchyVisuals";
import { CurtainImage, LoomReveal } from "./components/Reveal";
import {
  DiamondGlyph,
  InabelDivider,
  TnalakFooterBorder,
  YakanLatticeOverlay,
} from "./components/TextileMotifs";
import {
  DISPATCHES,
  FLAGSHIP_PROGRAMS,
  HERO_IMAGE,
  INSTITUTIONAL_DISCLAIMER,
  KKK_FOOTNOTE,
  MARQUEE_WORDS,
  OFFICIAL_EMAIL,
  OFFICIAL_MAILTO,
  PILLARS,
  STORY_IMAGE,
} from "./data/sikhayData";
import type { BranchId } from "./data/catalogueData";
import {
  cleanText,
  getCooldownRemainingMs,
  isValidEmail,
  recordSubmissionTimestamp,
} from "./utils/security";

type InitiativeFilter = "all" | "programs" | "dispatches";

function pillarIdToBranchId(pillarId: string): BranchId {
  if (pillarId === "knowledge") return "siyentipikong-pilipino";
  if (pillarId === "creativity") return "sikhay-tanglaw";
  return "sikhay-muna";
}

export default function App() {
  const [view, setView] = useState<AppView>("home");
  const [catalogueBranch, setCatalogueBranch] = useState<BranchId | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const [filter, setFilter] = useState<InitiativeFilter>("all");
  const [heroParallax, setHeroParallax] = useState(0);
  const [storyParallax, setStoryParallax] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterHoneypot, setNewsletterHoneypot] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<{
    kind: "idle" | "error" | "ok";
    text: string;
  }>({ kind: "idle", text: "" });

  const storyRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        setHeroParallax(Math.min(y * 0.24, 140));

        if (storyRef.current) {
          const rect = storyRef.current.getBoundingClientRect();
          const viewportH = window.innerHeight || 900;
          const progress = (viewportH - rect.top) / (viewportH + rect.height);
          const clamped = Math.max(0, Math.min(1, progress));
          setStoryParallax((clamped - 0.5) * -32);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterHoneypot.trim() !== "") {
      setNewsletterEmail("");
      setNewsletterMsg({
        kind: "ok",
        text: "Thank you for subscribing to SIKHAY dispatches.",
      });
      return;
    }

    const cooldown = getCooldownRemainingMs("newsletter", 20_000);
    if (cooldown > 0) {
      setNewsletterMsg({
        kind: "error",
        text: "Please wait a moment before submitting again.",
      });
      return;
    }

    const trimmed = cleanText(newsletterEmail, 254).toLowerCase();
    if (!isValidEmail(trimmed)) {
      setNewsletterMsg({
        kind: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    recordSubmissionTimestamp("newsletter");
    setNewsletterEmail("");
    setNewsletterMsg({
      kind: "ok",
      text: `Thank you. For direct dispatches or inquiries, write to ${OFFICIAL_EMAIL}.`,
    });
  };

  const openCatalogue = (branchId?: BranchId) => {
    setCatalogueBranch(branchId ?? null);
    setView("catalogue");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateHome = (sectionId?: string) => {
    const scrollToTarget = () => {
      if (!sectionId || sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (view !== "home") {
      setView("home");
      window.setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F3EC] text-[#161210]">
      <Navbar
        activeView={view}
        onNavigateHome={navigateHome}
        onOpenCatalogue={() => openCatalogue()}
        onOpenJoin={() => setModal({ type: "join" })}
      />

      {view === "catalogue" ? (
        <main>
          <CatalogueView
            initialBranchId={catalogueBranch}
            onBackHome={() => navigateHome("top")}
            onOpenJoin={(preselect, preselectConcentration) =>
              setModal({ type: "join", preselect, preselectConcentration })
            }
          />
        </main>
      ) : (
      <main>
        {/* 1. FULL-BLEED EDITORIAL HERO */}
        <section className="dark-surface relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#161210] px-6 pt-24 pb-20 text-[#F7F3EC] md:px-12">
          {/* Parallax Hero Background Image */}
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(0, ${heroParallax}px, 0) scale(1.06)`,
            }}
          >
            {heroImgFailed ? (
              <div className="h-full w-full bg-gradient-to-br from-[#2B1214] via-[#161210] to-[#0E0B0A]" />
            ) : (
              <img
                src={HERO_IMAGE}
                alt="Atmospheric woven-tapestry geometric background inspired by T'nalak and Cordillera patterns in deep navy, espresso, terracotta, and antique gold"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            )}
          </div>

          {/* Measured Espresso & Crimson Contrast Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(22,18,16,0.42)_0%,rgba(22,18,16,0.52)_58%,rgba(22,18,16,0.72)_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#161210]/70 via-[#8B1E24]/12 to-[#161210]/92"
          />

          {/* Subtle Red & Gold Woven Motif Overlay (~5% opacity) */}
          <YakanLatticeOverlay
            idSuffix="hero-gold"
            opacity={0.06}
            strokeColor="#D4B474"
            className="absolute inset-0"
          />

          {/* Delicate Inset Architectural Hairline Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-[#D4B474]/18 sm:inset-7 md:inset-9"
          />

          {/* Centered Editorial Content */}
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4B474]">
              <span>SIKHAY</span>
              <DiamondGlyph className="h-2 w-2" color="#D4B474" />
              <span>Pamana at Gawa</span>
            </p>

            <h1 className="mt-7 font-serif text-[clamp(2.85rem,6.6vw,5.4rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#F7F3EC]">
              Woven in Perseverance.
              <br />
              <em className="font-normal text-[#D4B474]">Rooted in Heritage.</em>
            </h1>

            <div className="mx-auto my-8 flex max-w-xs items-center justify-center gap-4">
              <div className="h-px flex-1 bg-[#D4B474]/40" />
              <DiamondGlyph className="h-2.5 w-2.5" color="#A4382A" />
              <div className="h-px flex-1 bg-[#D4B474]/40" />
            </div>

            <p className="mx-auto max-w-2xl font-serif text-xl italic tracking-[0.01em] text-[#F7F3EC]/92 sm:text-2xl">
              Isang tahanan ng kaalaman, paglikha, at pagkakaisa.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.75] text-[#C8BEB2] sm:text-base">
              A Filipino educational and community initiative dedicated to
              nurturing curiosity, cultivating talents, and empowering
              individuals through knowledge, creativity, and humanity.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
              <a
                href="#about"
                className="inline-flex whitespace-nowrap bg-[#8B1E24] px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#F7F3EC] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#A4382A]"
              >
                Discover SIKHAY
              </a>

              <a
                href="#initiatives"
                className="thread-link thread-link-brass whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#F7F3EC]/90 transition-colors hover:text-[#D4B474]"
              >
                <span>Explore Initiatives</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Magnetic Scroll-Down Indicator */}
          <a
            href="#about"
            aria-label="Scroll to our story"
            className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-[#C8BEB2]/80 transition-colors hover:text-[#D4B474]"
          >
            <span>Scroll</span>
            <span className="relative h-9 w-px overflow-hidden bg-[#C8BEB2]/25">
              <span className="scroll-thread-line absolute inset-0 bg-[#D4B474]" />
            </span>
          </a>
        </section>

        {/* 2. HORIZONTAL MARQUEE DIVIDER */}
        <div
          aria-label="Filipino cultural themes"
          className="marquee-shell overflow-hidden border-y border-[#B8924A]/30 bg-[#161210] py-4 text-[#F7F3EC]"
        >
          <div className="marquee-track">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex shrink-0 items-center gap-9 pr-9"
              >
                {MARQUEE_WORDS.map((word) => (
                  <span key={`${copyIdx}-${word}`} className="flex items-center gap-9">
                    <span className="font-serif text-[15px] tracking-[0.28em] text-[#F7F3EC]/88 sm:text-base">
                      {word}
                    </span>
                    <DiamondGlyph className="h-2.5 w-2.5 shrink-0" color="#B8924A" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3. ALTERNATING STORY SECTION ("ANG AMING SIKHAY") */}
        <section
          id="about"
          ref={storyRef}
          className="relative overflow-hidden bg-[#F7F3EC] py-24 md:py-32 lg:py-36"
        >
          <YakanLatticeOverlay
            idSuffix="story-cream"
            opacity={0.035}
            strokeColor="#8B1E24"
            className="absolute inset-0"
          />

          <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
            <div className="grid items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Editorial Story */}
              <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
                <LoomReveal>
                  <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B1E24]">
                    <span>Ang Aming Sikhay</span>
                    <DiamondGlyph className="h-2 w-2" color="#B8924A" />
                    <span className="tabular-nums text-[#5C5249]">01</span>
                  </p>

                  <h2 className="mt-5 font-serif text-[clamp(2.25rem,4.2vw,3.55rem)] font-medium leading-[1.12] text-[#161210]">
                    Curiosity is where{" "}
                    <em className="font-normal text-[#8B1E24]">
                      possibility begins.
                    </em>
                  </h2>
                </LoomReveal>

                <LoomReveal delay={110}>
                  <p className="editorial-dropcap mt-8 max-w-xl text-[15.5px] leading-[1.82] text-[#161210]/88">
                    Named after the Filipino virtue of steady diligence and
                    purposeful striving, <em>sikhay</em> reflects our belief
                    that lasting growth is woven thread by thread. SIKHAY was
                    envisioned as a quiet, dignified home where learning moves
                    beyond the classroom, creativity finds voice, and knowledge
                    becomes an instrument of service.
                  </p>

                  <p className="mt-5 max-w-xl text-[15.5px] leading-[1.82] text-[#5C5249]">
                    Inspired by the geometric resilience of Ilocano Inabel, the
                    vibrant unity of Visayan Hablon, and the sacred visions of
                    Mindanao’s T’nalak dreamweavers, SIKHAY was born from a
                    personal truth: that financial barriers should never keep a
                    curious mind from higher education. By introducing young
                    students to college life and academic paths, we weave
                    together learners, educators, and advocates around one
                    shared conviction—that curiosity can inspire action, and
                    opportunity should reach every life.
                  </p>
                </LoomReveal>

                <LoomReveal delay={200}>
                  <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#C8BEB2] pt-7">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B1E24]">
                        Kaalaman
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#161210]">
                        Knowledge
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B1E24]">
                        Kalikhaan
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#161210]">
                        Creativity
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B1E24]">
                        Kaisahan
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#161210]">
                        Humanity
                      </p>
                    </div>
                  </div>

                  <div className="mt-9">
                    <a
                      href="#pillars"
                      className="thread-link thread-link-crimson text-[13px] font-medium tracking-[0.06em] text-[#8B1E24]"
                    >
                      <span>Explore our three pillars</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </LoomReveal>
              </div>

              {/* Right Column: Tall Portrait with Offset Crimson Architectural Frame */}
              <LoomReveal delay={140} className="lg:col-span-6">
                <div className="relative mx-auto h-full max-w-md pt-3 pr-3 pb-6 lg:max-w-none lg:pl-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 bottom-10 left-5 border border-[#8B1E24]/75 lg:left-12"
                  />
                  <figure className="relative z-10 h-full">
                    <div className="aspect-[3/4] w-full overflow-hidden lg:h-[600px] lg:aspect-auto">
                      <CurtainImage
                        src={STORY_IMAGE}
                        alt="Editorial illustration of a traditional Philippine wooden handloom weaving Inabel and Hablon geometric patterns in terracotta, antique gold, and deep navy on warm cream"
                        parallaxOffset={storyParallax}
                        fallbackTitle="Woven by patient hands"
                        className="h-full w-full"
                      />
                    </div>
                    <figcaption className="mt-4 flex items-baseline justify-between gap-4 font-serif text-[13px] italic text-[#5C5249]">
                      <span>
                        Fig. 01 — The discipline of handloom weaving mirrors our
                        spirit of sikhay.
                      </span>
                      <span className="shrink-0 font-sans text-[11px] not-italic tabular-nums tracking-[0.14em] text-[#8B1E24]">
                        I / IV
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </LoomReveal>
            </div>
          </div>
        </section>

        {/* Subtle Inabel Divider */}
        <div className="bg-[#EFEAE0] px-6 pt-12 md:px-10 lg:px-14">
          <div className="mx-auto max-w-[1240px]">
            <InabelDivider tone="light" />
          </div>
        </div>

        {/* 4. INTERACTIVE 3-COLUMN SHOWCASE ("PILLARS OF SIKHAY") + KKK FOOTNOTE + BRANCHES */}
        <section
          id="pillars"
          className="relative bg-[#EFEAE0] py-20 md:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
            <LoomReveal className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B1E24]">
                <span>The Foundation of SIKHAY</span>
                <DiamondGlyph className="h-2 w-2" color="#B8924A" />
                <span className="tabular-nums text-[#5C5249]">02</span>
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.12] text-[#161210]">
                Three Pillars. <em className="font-normal text-[#8B1E24]">One Purpose.</em>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5C5249]">
                Our guiding philosophy rests on three interconnected values—distinct
                from our permanent branches—illuminating every endeavor across
                SIKHAY.
              </p>
            </LoomReveal>

            <div className="mt-16 grid gap-7 md:grid-cols-3 lg:gap-8">
              {PILLARS.map((pillar, idx) => (
                <LoomReveal key={pillar.id} delay={idx * 100}>
                  <button
                    type="button"
                    onClick={() => setModal({ type: "pillar", item: pillar })}
                    className="group relative flex h-[470px] w-full cursor-pointer flex-col justify-end overflow-hidden border border-[#C8BEB2]/70 bg-[#161210] p-7 text-left transition-colors duration-500 hover:border-[#8B1E24] focus-visible:outline-offset-4 lg:h-[510px] lg:p-8"
                  >
                    {/* Zooming Editorial Image */}
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />

                    {/* Base Scrim + Warm Crimson-Tinted Vignette on Hover */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#161210]/94 via-[#161210]/48 to-[#161210]/15 transition-opacity duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(139,30,36,0.58)_0%,rgba(22,18,16,0.42)_65%,rgba(22,18,16,0.2)_100%)] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                    />

                    {/* Top Index */}
                    <div className="absolute top-6 right-7 left-7 z-10 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4B474]">
                      <span className="tabular-nums">{pillar.number}</span>
                      <span>{pillar.roman}</span>
                    </div>

                    {/* Foreground Editorial Text */}
                    <div className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                      <h3 className="font-serif text-[2.3rem] font-normal leading-tight text-[#F7F3EC]">
                        {pillar.tagalogTitle}
                      </h3>
                      <p className="mt-0.5 font-serif text-lg italic text-[#D4B474]">
                        {pillar.title}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.68] text-[#F7F3EC]/86">
                        {pillar.pillarDefinition}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.1em] text-[#D4B474] transition-transform duration-300 group-hover:translate-x-1">
                        <span>Explore branch &amp; fields</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </LoomReveal>
              ))}
            </div>

            {/* Historical Footnote (KKK Easter Egg) */}
            <LoomReveal delay={180}>
              <p className="mx-auto mt-12 max-w-3xl border-t border-[#C8BEB2] pt-7 text-center font-serif text-[15.5px] italic leading-[1.75] text-[#5C5249]">
                {KKK_FOOTNOTE}
              </p>
            </LoomReveal>

            {/* Organizational Hierarchy & Three Permanent Branches */}
            <LoomReveal delay={220} className="mt-20 border-t border-[#C8BEB2] pt-14">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
                    Organizational Structure · Four-Tier Framework
                  </p>
                  <h3 className="mt-3 font-serif text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium leading-[1.15] text-[#161210]">
                    Three Permanent <em className="font-normal text-[#8B1E24]">Branches</em>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#5C5249]">
                    While our Three Pillars express the guiding philosophy of
                    SIKHAY, our work is organized into three permanent
                    branches—nested across Fields, Concentrations, and thematic
                    Tanglaw Sub-concentrations.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openCatalogue()}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start border border-[#8B1E24] bg-transparent px-5 py-3 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#8B1E24] transition-colors duration-300 hover:bg-[#8B1E24] hover:text-[#F7F3EC] lg:self-auto"
                >
                  <span>Browse Full Catalogue</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Refined Interlocking Nested Hierarchy Tree (No Raw Text Arrows) */}
              <div className="mt-9">
                <OrganizationalHierarchyTree />
              </div>

              <div className="mt-10 divide-y divide-[#C8BEB2]/80 border-y border-[#C8BEB2]/80">
                {PILLARS.map((branch) => (
                  <div
                    key={`branch-${branch.id}`}
                    className="grid gap-6 py-8 md:grid-cols-12 md:gap-8"
                  >
                    <div className="md:col-span-4">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8B1E24]">
                        Pillar: {branch.tagalogTitle} / {branch.title}
                      </p>
                      <h4 className="mt-1.5 font-serif text-2xl font-medium text-[#161210]">
                        {branch.branchHeading}
                      </h4>
                      <button
                        type="button"
                        onClick={() => openCatalogue(pillarIdToBranchId(branch.id))}
                        className="thread-link thread-link-crimson mt-4 cursor-pointer text-[12px] font-medium tracking-[0.06em] text-[#8B1E24]"
                      >
                        <span>View full branch details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="md:col-span-8">
                      <p className="text-[14.5px] leading-[1.72] text-[#5C5249]">
                        {branch.description}
                      </p>

                      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#161210]/70">
                        Fields
                      </p>
                      <p className="mt-2 text-[14px] leading-[1.8] text-[#161210]/88">
                        {branch.fields.join(" · ")}
                      </p>

                      {branch.namedConcentrations && (
                        <div className="mt-6 grid gap-5 border-t border-[#C8BEB2]/60 pt-5 sm:grid-cols-3">
                          {branch.namedConcentrations.map((conc) => (
                            <div key={conc.name}>
                              <p className="font-serif text-xl font-medium text-[#8B1E24]">
                                {conc.name}
                              </p>
                              <p className="mt-1 text-[13px] leading-relaxed text-[#5C5249]">
                                {conc.description}
                              </p>
                              {conc.scopeNote && (
                                <p className="mt-1.5 text-[11.5px] italic leading-snug text-[#5C5249]/90">
                                  ({conc.scopeNote})
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </LoomReveal>
          </div>
        </section>

        {/* 5. INITIATIVES, FLAGSHIP PROGRAMS & DISPATCHES */}
        <section
          id="initiatives"
          className="relative bg-[#F7F3EC] py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
            <LoomReveal className="flex flex-col justify-between gap-8 border-b border-[#C8BEB2] pb-10 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B1E24]">
                  <span>Turning Purpose Into Action</span>
                  <DiamondGlyph className="h-2 w-2" color="#B8924A" />
                  <span className="tabular-nums text-[#5C5249]">03</span>
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.8vw,3.2rem)] font-medium leading-[1.12] text-[#161210]">
                  Programs &amp; <em className="font-normal text-[#8B1E24]">Dispatches</em>
                </h2>
              </div>

              {/* Clean Segmented Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter SIKHAY initiatives"
                className="flex items-center gap-1 self-start border border-[#C8BEB2] p-1 md:self-auto"
              >
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "programs", label: "Programs" },
                    { id: "dispatches", label: "News & Updates" },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`cursor-pointer whitespace-nowrap px-4 py-2 text-[12px] font-medium tracking-[0.04em] transition-colors duration-300 ${
                        active
                          ? "bg-[#161210] text-[#F7F3EC]"
                          : "text-[#5C5249] hover:text-[#8B1E24]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </LoomReveal>

            {/* Flagship Programs */}
            {(filter === "all" || filter === "programs") && (
              <div className="mt-12">
                <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C5249]">
                  Flagship Programs · Cross-Branch Initiatives
                </p>
                <div className="grid gap-8 md:grid-cols-2">
                  {FLAGSHIP_PROGRAMS.map((program, idx) => (
                    <LoomReveal key={program.id} delay={idx * 90}>
                      <article className="group flex h-full flex-col justify-between border border-[#C8BEB2]/80 bg-[#EFEAE0]/55 p-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#8B1E24]/70 hover:bg-[#F7F3EC] md:p-10">
                        <div>
                          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
                            <span>{program.category}</span>
                            <span className="tabular-nums text-[#5C5249]">
                              {program.index}
                            </span>
                          </div>
                          <h3 className="mt-5 font-serif text-4xl font-medium tracking-[0.06em] text-[#161210]">
                            {program.acronym}
                          </h3>
                          <p className="mt-1.5 font-serif text-xl italic text-[#A4382A]">
                            {program.fullName}
                          </p>
                          {program.motto && (
                            <p className="mt-2 text-[12px] font-medium tracking-[0.08em] text-[#161210]/75">
                              {program.motto}
                            </p>
                          )}
                          <p className="mt-4 text-[15px] leading-[1.75] text-[#5C5249]">
                            {program.summary}
                          </p>

                          {program.stageItems && (
                            <div className="mt-5">
                              <SikappTimeline
                                stages={program.stageItems}
                                variant="card"
                              />
                            </div>
                          )}
                        </div>

                        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#C8BEB2]/60 pt-5">
                          <span className="text-xs text-[#5C5249]">
                            {program.branch}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setModal({ type: "program", item: program })
                            }
                            className="thread-link thread-link-crimson shrink-0 cursor-pointer whitespace-nowrap text-[12px] font-medium tracking-[0.06em] text-[#8B1E24]"
                          >
                            <span>Read more</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    </LoomReveal>
                  ))}
                </div>
              </div>
            )}

            {/* Organizational Dispatches (News & Activities) */}
            {(filter === "all" || filter === "dispatches") && (
              <div className={filter === "all" ? "mt-16" : "mt-12"}>
                <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C5249]">
                  News &amp; Activities Archive
                </p>
                <div className="divide-y divide-[#C8BEB2]/80 border-y border-[#C8BEB2]/80">
                  {DISPATCHES.map((dispatch, idx) => (
                    <LoomReveal key={dispatch.id} delay={idx * 70}>
                      <button
                        type="button"
                        onClick={() =>
                          setModal({ type: "dispatch", item: dispatch })
                        }
                        className="group flex w-full cursor-pointer flex-col items-start justify-between gap-4 py-7 text-left transition-colors hover:bg-[#EFEAE0]/50 md:flex-row md:items-center md:px-4"
                      >
                        <div className="flex items-start gap-6 md:items-center">
                          <span className="mt-1 shrink-0 font-serif text-lg tabular-nums text-[#8B1E24] md:mt-0">
                            {dispatch.index}.
                          </span>
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C5249]">
                              {dispatch.category} · {dispatch.statusLabel}
                            </p>
                            <h3 className="mt-1 font-serif text-2xl font-medium text-[#161210] transition-colors group-hover:text-[#8B1E24]">
                              {dispatch.title}
                            </h3>
                            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[#5C5249]">
                              {dispatch.summary}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-[#8B1E24] transition-transform duration-300 group-hover:translate-x-1">
                          <span>Read note</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </LoomReveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6. FULL-WIDTH DARK QUOTE BAND */}
        <section className="dark-surface relative overflow-hidden bg-[#161210] py-28 text-[#F7F3EC] md:py-36">
          <img
            src={HERO_IMAGE}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(22,18,16,0.58)_0%,rgba(22,18,16,0.86)_75%,rgba(22,18,16,0.95)_100%)]"
          />
          <YakanLatticeOverlay
            idSuffix="quote-dark"
            opacity={0.04}
            strokeColor="#D4B474"
            className="absolute inset-0"
          />

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
            <LoomReveal>
              <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4B474]">
                <DiamondGlyph className="h-2 w-2" color="#D4B474" />
                <span>The SIKHAY Commitment</span>
                <DiamondGlyph className="h-2 w-2" color="#D4B474" />
              </p>

              <blockquote className="mt-10 font-serif text-[clamp(2rem,4.4vw,3.55rem)] font-normal leading-[1.24] text-[#F7F3EC]">
                Knowledge gives us <em className="text-[#D4B474]">direction.</em>
                <br />
                Creativity gives us <em className="text-[#D4B474]">expression.</em>
                <br />
                Humanity gives us <em className="text-[#D4B474]">purpose.</em>
              </blockquote>

              <div className="mx-auto my-10 max-w-sm">
                <InabelDivider tone="dark" />
              </div>

              <p className="mx-auto max-w-xl font-serif text-lg italic text-[#C8BEB2] sm:text-xl">
                Because learning becomes more meaningful when it creates
                opportunities for others.
              </p>
            </LoomReveal>
          </div>
        </section>

        {/* 7. CONTACT & INVITATION BAND */}
        <section className="bg-[#F7F3EC] py-24 md:py-28">
          <LoomReveal className="mx-auto max-w-2xl px-6 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B1E24]">
              Be Part of the Journey
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.35rem)] font-medium leading-[1.12] text-[#161210]">
              There is room for{" "}
              <em className="font-normal text-[#8B1E24]">every curious mind.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-[1.78] text-[#5C5249]">
              Whether you are a learner, educator, researcher, artist, or
              community advocate, there is a place for you to contribute to the
              SIKHAY vision. For general inquiries, school collaborations, and
              partnerships, email us at{" "}
              <a
                href={OFFICIAL_MAILTO}
                className="font-medium text-[#8B1E24] underline decoration-[#8B1E24]/35 underline-offset-4 transition-colors hover:text-[#6E151A]"
              >
                {OFFICIAL_EMAIL}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setModal({ type: "join" })}
              className="mt-9 inline-flex cursor-pointer items-center gap-2 bg-[#8B1E24] px-8 py-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[#F7F3EC] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#6E151A]"
            >
              <span>Connect with SIKHAY</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </LoomReveal>
        </section>
      </main>
      )}

      {/* 8. INTERACTIVE DARK CRIMSON-BLACK FOOTER */}
      <footer id="contact" className="dark-surface bg-[#1E0B0C] text-[#F7F3EC]">
        <TnalakFooterBorder />

        <div className="mx-auto max-w-[1240px] px-6 pt-20 pb-12 md:px-10 lg:px-14">
          <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#top"
                className="inline-flex items-center gap-3 font-serif text-3xl font-medium tracking-[0.28em] text-[#F7F3EC]"
              >
                <img
                  src="./sikhay-logo.png"
                  alt="SIKHAY emblem"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-9 w-9 shrink-0 rounded-full object-contain"
                />
                <span>
                  SIKHAY<span className="text-[#D4B474]">.</span>
                </span>
              </a>
              <p className="mt-2 font-serif text-base italic text-[#D4B474]">
                When Curiosity Meets Purpose.
              </p>
              <p className="mt-5 max-w-xs text-[14px] leading-[1.75] text-[#C8BEB2]/85">
                A Filipino educational and community initiative nurturing
                knowledge, creativity, and humanity across the archipelago.
              </p>
              <p className="mt-5 text-[13px] text-[#C8BEB2]">
                <a
                  href={OFFICIAL_MAILTO}
                  className="thread-link thread-link-brass text-[#D4B474] hover:text-[#F7F3EC]"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </p>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4B474]">
                Explore
              </p>
              <ul className="mt-5 space-y-3 text-[14px] text-[#F7F3EC]/82">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHome("about")}
                    className="thread-link thread-link-brass cursor-pointer hover:text-[#D4B474]"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openCatalogue()}
                    className="thread-link thread-link-brass cursor-pointer text-left hover:text-[#D4B474]"
                  >
                    Catalogue
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHome("pillars")}
                    className="thread-link thread-link-brass cursor-pointer hover:text-[#D4B474]"
                  >
                    Heritage
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateHome("initiatives")}
                    className="thread-link thread-link-brass cursor-pointer hover:text-[#D4B474]"
                  >
                    Initiatives
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: "join" })}
                    className="thread-link thread-link-brass cursor-pointer hover:text-[#D4B474]"
                  >
                    Join Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Branches Column */}
            <div className="lg:col-span-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4B474]">
                Branches
              </p>
              <ul className="mt-5 space-y-3 text-[14px] text-[#F7F3EC]/82">
                {PILLARS.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => openCatalogue(pillarIdToBranchId(p.id))}
                      className="thread-link thread-link-brass cursor-pointer text-left hover:text-[#D4B474]"
                    >
                      {p.filipinoName}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Column (Bottom-border-only input) */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4B474]">
                Dispatches
              </p>
              <p className="mt-5 text-[14px] leading-relaxed text-[#C8BEB2]/85">
                Receive quiet updates on new programs, research notes, and
                community milestones.
              </p>

              <form onSubmit={handleNewsletter} className="mt-6" noValidate>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="newsletter-website">Leave blank</label>
                  <input
                    id="newsletter-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={newsletterHoneypot}
                    onChange={(e) => setNewsletterHoneypot(e.target.value)}
                  />
                </div>
                <div className="flex items-end gap-3 border-b border-[#C8BEB2]/40 pb-2 transition-colors focus-within:border-[#D4B474]">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    maxLength={254}
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterMsg.kind !== "idle") {
                        setNewsletterMsg({ kind: "idle", text: "" });
                      }
                    }}
                    placeholder="Your email address"
                    className="w-full bg-transparent py-1 text-[14px] text-[#F7F3EC] placeholder:text-[#C8BEB2]/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap pb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#D4B474] transition-colors hover:text-[#F7F3EC]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {newsletterMsg.kind === "error" && (
                  <p role="alert" className="mt-2.5 text-xs text-[#F0A39A]">
                    {newsletterMsg.text}
                  </p>
                )}
                {newsletterMsg.kind === "ok" && (
                  <p
                    role="status"
                    className="mt-2.5 inline-flex items-start gap-1.5 text-xs text-[#D4B474]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{newsletterMsg.text}</span>
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Institutional Disclaimer */}
          <p className="border-t border-[#C8BEB2]/16 pt-6 pb-6 text-[12px] leading-relaxed text-[#C8BEB2]/72">
            {INSTITUTIONAL_DISCLAIMER}
          </p>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#C8BEB2]/18 pt-6 text-xs text-[#C8BEB2]/75 sm:flex-row sm:items-center">
            <p>© 2026 SIKHAY. Rooted in Filipino identity. Inspired by possibility.</p>
            <div className="flex items-center gap-6">
              <a
                href={OFFICIAL_MAILTO}
                className="transition-colors hover:text-[#D4B474]"
              >
                Email
              </a>
              <button
                type="button"
                onClick={() => setModal({ type: "join", preselect: "Undecided / Exploring All" })}
                className="cursor-pointer transition-colors hover:text-[#D4B474]"
              >
                Join Us
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ModalDrawer
        modal={modal}
        onClose={() => setModal(null)}
        onOpenJoin={(preselect, preselectConcentration) =>
          setModal({ type: "join", preselect, preselectConcentration })
        }
        onOpenCatalogue={(branchId) => openCatalogue(branchId)}
      />
    </div>
  );
}
