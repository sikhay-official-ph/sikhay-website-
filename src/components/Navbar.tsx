import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export type AppView = "home" | "catalogue";

interface NavbarProps {
  activeView: AppView;
  onNavigateHome: (sectionId?: string) => void;
  onOpenCatalogue: () => void;
  onOpenJoin: () => void;
}

interface NavEntry {
  id: string;
  label: string;
  shortLabel?: string;
  type: "section" | "catalogue";
}

const NAV_ITEMS: NavEntry[] = [
  { id: "about", label: "About", type: "section" },
  {
    id: "catalogue",
    label: "Branches, Fields & Concentrations",
    shortLabel: "Branches & Fields",
    type: "catalogue",
  },
  { id: "pillars", label: "Heritage", type: "section" },
  { id: "initiatives", label: "Initiatives", type: "section" },
  { id: "contact", label: "Contact", type: "section" },
];

export function Navbar({
  activeView,
  onNavigateHome,
  onOpenCatalogue,
  onOpenJoin,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const isLightHeader = activeView === "catalogue" || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      if (activeView !== "home") {
        setActiveId("catalogue");
        return;
      }

      const sections = ["about", "pillars", "initiatives", "contact"];
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom > 120) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeView]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (item: NavEntry) => {
    setMobileOpen(false);
    if (item.type === "catalogue") {
      onOpenCatalogue();
    } else {
      onNavigateHome(item.id);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isLightHeader
          ? "border-b border-[#C8BEB2]/70 bg-[#F7F3EC]/92 text-[#161210] backdrop-blur-md"
          : "border-b border-[#F7F3EC]/12 bg-transparent text-[#F7F3EC]"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1380px] items-center justify-between gap-4 px-6 md:px-8 lg:gap-6 lg:px-12">
        {/* Zone 1: Single-line stately brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome("top");
          }}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap font-serif text-[23px] font-medium tracking-[0.28em] transition-colors duration-300 ${
            isLightHeader ? "text-[#161210]" : "text-[#F7F3EC]"
          }`}
        >
          <img
            src="./sikhay-logo.png"
            alt="SIKHAY emblem"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="h-8 w-8 shrink-0 rounded-full object-contain"
          />
          <span>
            SIKHAY
            <span className={isLightHeader ? "text-[#8B1E24]" : "text-[#D4B474]"}>
              .
            </span>
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.type === "catalogue"
                ? activeView === "catalogue"
                : activeView === "home" && activeId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                data-active={isActive}
                aria-current={
                  item.type === "catalogue" && isActive ? "page" : undefined
                }
                className={`nav-thread shrink-0 cursor-pointer whitespace-nowrap text-[12.5px] font-medium tracking-[0.05em] transition-colors duration-300 lg:text-[13px] ${
                  isLightHeader
                    ? "text-[#161210]/85 hover:text-[#8B1E24]"
                    : "nav-thread-light text-[#F7F3EC]/90 hover:text-[#D4B474]"
                }`}
              >
                {item.shortLabel ? (
                  <>
                    <span className="xl:hidden">{item.shortLabel}</span>
                    <span className="hidden xl:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary crimson-accented CTA */}
        <div className="flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={onOpenJoin}
            className={`hidden shrink-0 cursor-pointer whitespace-nowrap px-5 py-2.5 text-[12px] font-medium tracking-[0.08em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:inline-flex ${
              isLightHeader
                ? "bg-[#8B1E24] text-[#F7F3EC] hover:bg-[#6E151A]"
                : "border border-[#D4B474]/70 bg-[#8B1E24]/85 text-[#F7F3EC] hover:border-[#D4B474] hover:bg-[#8B1E24]"
            }`}
          >
            Join Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors md:hidden ${
              isLightHeader ? "text-[#161210]" : "text-[#F7F3EC]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-x-0 top-[74px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#161210] px-8 py-10 text-[#F7F3EC] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-5 pt-4">
          {NAV_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item)}
              className="flex w-full cursor-pointer items-baseline justify-between gap-4 border-b border-[#C8BEB2]/18 pb-4 text-left font-serif text-[1.7rem] font-normal leading-snug tracking-wide text-[#F7F3EC] transition-colors hover:text-[#D4B474]"
            >
              <span>{item.label}</span>
              <span className="shrink-0 font-sans text-xs tabular-nums text-[#D4B474]">
                0{idx + 1}
              </span>
            </button>
          ))}
        </nav>

        <div className="space-y-6 pt-8 pb-4">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenJoin();
            }}
            className="w-full cursor-pointer bg-[#8B1E24] px-6 py-4 text-[13px] font-medium tracking-[0.08em] text-[#F7F3EC] transition-colors hover:bg-[#6E151A]"
          >
            Join Us
          </button>
          <p className="text-center text-xs tracking-[0.14em] text-[#C8BEB2]/75">
            SIKHAY · When Curiosity Meets Purpose
          </p>
        </div>
      </div>
    </header>
  );
}
