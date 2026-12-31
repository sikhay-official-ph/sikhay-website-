import type { SikappStageItem } from "../data/sikhayData";
import { DiamondGlyph } from "./TextileMotifs";

/**
 * Refined interlocking nested card/tree layout illustrating how
 * Branch contains Fields, Fields contain Concentrations, and Tanglaw
 * connects thematic Sub-concentrations—using antique-gold hairlines
 * and subtle diamond nodes instead of raw text arrows.
 */
export function OrganizationalHierarchyTree({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      aria-label="SIKHAY four-tier organizational hierarchy"
      className={`border border-[#B8924A]/55 bg-[#F7F3EC]/80 ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8924A]/35 pb-4">
        <div className="flex items-center gap-2.5">
          <DiamondGlyph className="h-2.5 w-2.5" color="#B8924A" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
            Organizational Architecture
          </span>
        </div>
        <span className="font-serif text-sm italic text-[#5C5249]">
          Nested structure · Four-tier framework
        </span>
      </div>

      {/* Level 1: Branch */}
      <div className="mt-5 border border-[#B8924A]/50 bg-[#EFEAE0]/55 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rotate-45 bg-[#8B1E24]"
            />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
              Tier 01 · Branch
            </span>
          </div>
          <span className="font-serif text-[14px] italic text-[#5C5249]">
            Major permanent division (e.g., SIKHAY Tanglaw)
          </span>
        </div>
        <p className="mt-1.5 pl-4.5 text-[13.5px] leading-relaxed text-[#161210]/85">
          Establishes the broader organizational home uniting related disciplines.
        </p>

        {/* Level 2: Field */}
        <div className="mt-4 ml-2 border-l border-[#B8924A]/70 pl-4 sm:ml-4 sm:pl-6">
          <div className="border border-[#B8924A]/45 bg-[#F7F3EC] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8924A]"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#161210]">
                  Tier 02 · Field
                </span>
              </div>
              <span className="font-serif text-[14px] italic text-[#5C5249]">
                Broad discipline (e.g., Literary and Language Arts)
              </span>
            </div>
            <p className="mt-1.5 pl-4 text-[13px] leading-relaxed text-[#5C5249]">
              Groups related academic, creative, or community subjects inside a branch.
            </p>

            {/* Level 3: Concentration */}
            <div className="mt-3.5 ml-2 border-l border-[#B8924A]/60 pl-4 sm:ml-4 sm:pl-5">
              <div className="border border-[#C8BEB2] bg-[#EFEAE0]/45 p-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full border border-[#8B1E24] bg-[#F7F3EC]"
                    />
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#161210]">
                      Tier 03 · Concentration
                    </span>
                  </div>
                  <span className="font-serif text-[13.5px] italic text-[#5C5249]">
                    Specific area of interest (e.g., Poetry, Psychology)
                  </span>
                </div>
                <p className="mt-1 pl-4 text-[12.5px] leading-relaxed text-[#5C5249]">
                  Identifies the focused topic participants explore—not a formal college major or license.
                </p>

                {/* Level 4: Sub-concentration */}
                <div className="mt-3 ml-2 border-l border-dashed border-[#B8924A]/70 pl-4 sm:ml-4 sm:pl-5">
                  <div className="border border-[#B8924A]/40 bg-[#F7F3EC]/90 px-3.5 py-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <DiamondGlyph className="h-2 w-2" color="#A4382A" />
                        <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#A4382A]">
                          Tier 04 · Sub-concentration
                        </span>
                      </div>
                      <span className="font-serif text-[13px] italic text-[#5C5249]">
                        Thematic direction (Tanglaw: SIPHAYO · MARAHUYO · ALPAS)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean 4-step segmented timeline separated by vertical hairlines (|)
 * replacing raw text arrows for SIKAPP developmental stages.
 */
export function SikappTimeline({
  stages,
  variant = "card",
}: {
  stages: SikappStageItem[];
  variant?: "card" | "modal";
}) {
  return (
    <ol
      aria-label="SIKAPP four-stage learner progression"
      className={`grid border-y border-[#C8BEB2]/75 ${
        variant === "card"
          ? "grid-cols-2 sm:grid-cols-4"
          : "grid-cols-1 sm:grid-cols-2"
      }`}
    >
      {stages.map((stage, idx) => (
        <li
          key={stage.numeral}
          className={`relative px-3 py-3.5 ${
            variant === "card"
              ? idx > 0
                ? "sm:border-l sm:border-[#C8BEB2]/75"
                : ""
              : idx % 2 === 1
              ? "sm:border-l sm:border-[#C8BEB2]/75"
              : ""
          } ${
            variant === "card" && idx % 2 === 1
              ? "border-l border-[#C8BEB2]/75"
              : ""
          } ${
            variant === "card" && idx >= 2
              ? "border-t border-[#C8BEB2]/60 sm:border-t-0"
              : ""
          } ${
            variant === "modal" && idx >= 2
              ? "border-t border-[#C8BEB2]/60"
              : ""
          } ${
            variant === "modal" && idx === 1
              ? "border-t border-[#C8BEB2]/60 sm:border-t-0"
              : ""
          } ${idx === 0 ? "sm:pl-0" : ""}`}
        >
          <span className="font-serif text-[13px] font-medium tracking-[0.06em] text-[#8B1E24]">
            {stage.numeral}.
          </span>
          <p className="mt-0.5 font-serif text-[16px] font-medium leading-snug text-[#161210]">
            {stage.title}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-[#5C5249]">
            {stage.timing}
          </p>
          {variant === "modal" && (
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C5249]">
              {stage.focus}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
