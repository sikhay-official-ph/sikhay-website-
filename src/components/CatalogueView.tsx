import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  AVAILABILITY_LEGEND,
  CATALOGUE_BRANCHES,
  CATALOGUE_TOTALS,
  getConcentrationDetails,
  PARTICIPATION_MODELS,
  type AvailabilityStatus,
  type BranchId,
  type CatalogueBranch,
  type ConcentrationEntry,
  type FieldGroup,
} from "../data/catalogueData";
import { INSTITUTIONAL_DISCLAIMER, OFFICIAL_EMAIL, OFFICIAL_MAILTO } from "../data/sikhayData";
import { OrganizationalHierarchyTree } from "./HierarchyVisuals";
import {
  DiamondGlyph,
  InabelDivider,
  YakanLatticeOverlay,
} from "./TextileMotifs";

interface CatalogueViewProps {
  initialBranchId?: BranchId | null;
  onBackHome: () => void;
  onOpenJoin: (preselectInterest?: string, preselectConcentration?: string) => void;
}

type StatusFilter = "ALL" | AvailabilityStatus;
type BranchFilter = "ALL" | BranchId;

function StatusBadge({ status }: { status: AvailabilityStatus }) {
  const styles: Record<AvailabilityStatus, string> = {
    // Terracotta / antique gold for Active
    ACTIVE:
      "border-[#A4382A]/55 bg-[#A4382A]/10 text-[#8B1E24]",
    // Navy / slate for Developing
    DEVELOPING:
      "border-[#2B3B4E]/45 bg-[#2B3B4E]/8 text-[#2B3B4E]",
    // Muted warm gray for Planned
    PLANNED:
      "border-[#C8BEB2] bg-[#EFEAE0]/80 text-[#5C5249]",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] ${styles[status]}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          status === "ACTIVE"
            ? "bg-[#A4382A]"
            : status === "DEVELOPING"
            ? "bg-[#2B3B4E]"
            : "bg-[#8C8073]"
        }`}
      />
      {status}
    </span>
  );
}

function ConcentrationDetailPanel({
  concentration,
  field,
  branch,
  onOpenJoin,
}: {
  concentration: ConcentrationEntry;
  field: FieldGroup;
  branch: CatalogueBranch;
  onOpenJoin: (preselectInterest?: string, preselectConcentration?: string) => void;
}) {
  const details = getConcentrationDetails(concentration, branch);
  const isOpenCreative = concentration.participationModel === "open-creative";
  const isActive = concentration.status === "ACTIVE";

  return (
    <div className="border-t border-[#B8924A]/35 bg-[#EFEAE0]/45 px-5 py-6 sm:px-7 sm:py-7">
      {/* Header Metadata Row */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C8BEB2]/70 pb-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
            {branch.name} · {field.name}
          </p>
          <h5 className="mt-1.5 font-serif text-2xl font-medium text-[#161210] sm:text-[1.75rem]">
            {concentration.name}
          </h5>
          {concentration.isInitialPriority && (
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
              Initial M.U.N.A. Priority Area · Not Open for Enrollment
            </p>
          )}
        </div>
        <div className="flex flex-col items-start gap-1.5 sm:items-end">
          <StatusBadge status={concentration.status} />
          {concentration.statusQualification && (
            <p className="max-w-xs text-left text-[11.5px] leading-snug text-[#5C5249] sm:text-right">
              {concentration.statusQualification}
            </p>
          )}
        </div>
      </div>

      {/* Overview & Areas of Exploration */}
      <div className="mt-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
          Overview &amp; Areas of Exploration
        </p>
        <p className="mt-2 text-[14.5px] leading-[1.75] text-[#161210]/90">
          {concentration.overview}
        </p>
        {concentration.extraNote && (
          <p className="mt-3 border-l-2 border-[#B8924A] bg-[#F7F3EC]/85 px-4 py-2.5 text-[13px] leading-relaxed text-[#161210]/85">
            {concentration.extraNote}
          </p>
        )}
        {concentration.connectedSubConcentrations &&
          concentration.connectedSubConcentrations.length > 0 && (
            <p className="mt-3 text-[12.5px] text-[#5C5249]">
              <span className="font-medium uppercase tracking-[0.12em] text-[#8B1E24]">
                Connected Tanglaw Sub-concentrations:
              </span>{" "}
              {concentration.connectedSubConcentrations.join(" · ")}
            </p>
          )}
      </div>

      {/* Two-column Activities & Outputs */}
      <div className="mt-6 grid gap-6 border-t border-[#C8BEB2]/60 pt-5 md:grid-cols-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
            Possible Learning Activities
          </p>
          <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#161210]/88">
            {details.activities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <DiamondGlyph
                  className="mt-2 h-1.5 w-1.5 shrink-0"
                  color="#B8924A"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
            Expected Outputs / Creative Contributions
          </p>
          <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#161210]/88">
            {details.outputs.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <DiamondGlyph
                  className="mt-2 h-1.5 w-1.5 shrink-0"
                  color="#8B1E24"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Standardized Governance Metadata Grid */}
      <div className="mt-6 grid gap-5 border-t border-[#C8BEB2]/60 pt-5 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
            Intended Participants
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#161210]/85">
            {details.intendedParticipants}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
            Mentor / Contributor Availability
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#161210]/85">
            {details.mentorAvailability}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
            Participation Model
          </p>
          <p className="mt-1.5 text-[13.5px] font-medium text-[#161210]">
            {details.participationModelLabel}
          </p>
          <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5C5249]">
            {details.participationModelNote}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
            Recognition / Documentation
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#161210]/85">
            {details.recognition}
          </p>
        </div>
      </div>

      {/* Limitations & Disclaimers */}
      <div className="mt-6 border border-[#C8BEB2]/80 bg-[#F7F3EC] p-4 sm:p-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B1E24]">
          Limitations &amp; Scope Safeguards
        </p>
        <ul className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed text-[#5C5249]">
          {details.limitations.map((lim) => (
            <li key={lim} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8B1E24]" />
              <span>{lim}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contextual Action Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
        {isActive ? (
          <>
            <p className="text-[12px] text-[#5C5249]">
              {isOpenCreative
                ? "Independent creative submissions welcome under editorial review."
                : "Accepting expressions of interest for guided academic exploration."}
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenJoin(
                  concentration.joinPreselectInterest,
                  concentration.joinPreselectConcentration
                )
              }
              className="inline-flex cursor-pointer items-center gap-2 bg-[#8B1E24] px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#F7F3EC] transition-colors hover:bg-[#6E151A]"
            >
              <span>
                {isOpenCreative
                  ? `Submit / Connect (${concentration.name})`
                  : "Express Interest"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <p className="text-[12.5px] italic text-[#5C5249]">
            {concentration.status === "DEVELOPING"
              ? "This concentration is currently developing. You may join as a General Explorer via the inquiry form to receive updates once ready."
              : "This concentration is Planned and not currently open for enrollment or submissions."}
          </p>
        )}
      </div>
    </div>
  );
}

export function CatalogueView({
  initialBranchId = null,
  onBackHome,
  onOpenJoin,
}: CatalogueViewProps) {
  const [query, setQuery] = useState("");
  const [branchFilter, setBranchFilter] = useState<BranchFilter>(
    initialBranchId ?? "ALL"
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");

  const [openBranches, setOpenBranches] = useState<Record<string, boolean>>(() => {
    if (initialBranchId) {
      return {
        "siyentipikong-pilipino": initialBranchId === "siyentipikong-pilipino",
        "sikhay-tanglaw": initialBranchId === "sikhay-tanglaw",
        "sikhay-muna": initialBranchId === "sikhay-muna",
      };
    }
    return {
      "siyentipikong-pilipino": true,
      "sikhay-tanglaw": false,
      "sikhay-muna": false,
    };
  });

  const [openFields, setOpenFields] = useState<Record<string, boolean>>({
    "medical-health-sciences": true,
    "behavioral-science-neuroscience": true,
    "literary-language-arts": true,
    "design-creative-media": true,
  });

  const [openConcentrations, setOpenConcentrations] = useState<Record<string, boolean>>({});
  const [tanglawSubOpen, setTanglawSubOpen] = useState(true);

  // Sync if user navigates directly to a branch from the homepage
  useEffect(() => {
    if (initialBranchId) {
      setBranchFilter(initialBranchId);
      setOpenBranches({
        "siyentipikong-pilipino": initialBranchId === "siyentipikong-pilipino",
        "sikhay-tanglaw": initialBranchId === "sikhay-tanglaw",
        "sikhay-muna": initialBranchId === "sikhay-muna",
      });
    }
  }, [initialBranchId]);

  const normalizedQuery = query.trim().toLowerCase();
  const isFiltering =
    normalizedQuery.length > 0 || statusFilter !== "ALL" || branchFilter !== "ALL";

  const filteredBranches = useMemo(() => {
    return CATALOGUE_BRANCHES.filter(
      (branch) => branchFilter === "ALL" || branch.id === branchFilter
    )
      .map((branch) => {
        const matchedFields = branch.fields
          .map((field) => {
            const fieldMatchesQuery =
              normalizedQuery.length > 0 &&
              (field.name.toLowerCase().includes(normalizedQuery) ||
                field.description.toLowerCase().includes(normalizedQuery));

            const matchedConcentrations = field.concentrations.filter((conc) => {
              const statusOk = statusFilter === "ALL" || conc.status === statusFilter;
              if (!statusOk) return false;
              if (!normalizedQuery || fieldMatchesQuery) return true;
              return (
                conc.name.toLowerCase().includes(normalizedQuery) ||
                conc.overview.toLowerCase().includes(normalizedQuery) ||
                branch.name.toLowerCase().includes(normalizedQuery) ||
                (conc.connectedSubConcentrations?.some((sub) =>
                  sub.toLowerCase().includes(normalizedQuery)
                ) ??
                  false) ||
                (conc.statusQualification?.toLowerCase().includes(normalizedQuery) ?? false)
              );
            });

            if (matchedConcentrations.length === 0) return null;
            return { ...field, concentrations: matchedConcentrations };
          })
          .filter((f): f is FieldGroup => f !== null);

        const subMatchesQuery =
          normalizedQuery.length > 0 &&
          (branch.subConcentrations?.some(
            (sub) =>
              sub.name.toLowerCase().includes(normalizedQuery) ||
              sub.tagline.toLowerCase().includes(normalizedQuery) ||
              sub.description.toLowerCase().includes(normalizedQuery)
          ) ??
            false);

        if (matchedFields.length === 0 && !subMatchesQuery) return null;
        return { ...branch, fields: matchedFields };
      })
      .filter((b): b is CatalogueBranch => b !== null);
  }, [branchFilter, statusFilter, normalizedQuery]);

  const matchCount = useMemo(() => {
    let total = 0;
    for (const branch of filteredBranches) {
      for (const field of branch.fields) {
        total += field.concentrations.length;
      }
    }
    return total;
  }, [filteredBranches]);

  const toggleBranch = (id: BranchId) => {
    setOpenBranches((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleField = (id: string) => {
    setOpenFields((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleConcentration = (id: string) => {
    setOpenConcentrations((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetFilters = () => {
    setQuery("");
    setBranchFilter("ALL");
    setStatusFilter("ALL");
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] pt-[74px] text-[#161210]">
      {/* Editorial Catalogue Header */}
      <section className="relative overflow-hidden border-b border-[#C8BEB2]/75 bg-[#EFEAE0] py-14 md:py-20">
        <YakanLatticeOverlay
          idSuffix="catalogue-header"
          opacity={0.04}
          strokeColor="#8B1E24"
          className="absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
          <button
            type="button"
            onClick={onBackHome}
            className="thread-link thread-link-crimson cursor-pointer text-[12px] font-medium uppercase tracking-[0.16em] text-[#8B1E24]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B1E24]">
                <span>Academic &amp; Creative Catalogue</span>
                <DiamondGlyph className="h-2 w-2" color="#B8924A" />
                <span>SIKHAY Framework</span>
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.6vw,3.9rem)] font-medium leading-[1.08] text-[#161210]">
                Branches, Fields &amp;{" "}
                <em className="font-normal text-[#8B1E24]">Concentrations</em>
              </h1>
              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.78] text-[#5C5249]">
                Explore the complete structure of SIKHAY across our three permanent
                branches. Inclusion in this catalogue reflects the full institutional
                framework—availability depends on qualified contributors, resources,
                safeguarding, and program readiness.
              </p>
            </div>

            {/* Quiet Numeric Summary */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#C8BEB2] pt-6 sm:grid-cols-4 sm:gap-x-8 lg:col-span-5 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="min-w-0">
                <p className="font-serif text-3xl font-medium tabular-nums text-[#8B1E24]">
                  {CATALOGUE_TOTALS.branches}
                </p>
                <p className="mt-1 text-[11px] uppercase leading-snug tracking-[0.14em] text-[#5C5249]">
                  Branches
                </p>
              </div>
              <div className="min-w-0">
                <p className="font-serif text-3xl font-medium tabular-nums text-[#161210]">
                  {CATALOGUE_TOTALS.fields}
                </p>
                <p className="mt-1 text-[11px] uppercase leading-snug tracking-[0.14em] text-[#5C5249]">
                  Fields
                </p>
              </div>
              <div className="min-w-0">
                <p className="font-serif text-3xl font-medium tabular-nums text-[#161210]">
                  {CATALOGUE_TOTALS.concentrations}
                </p>
                <p className="mt-1 text-[11px] uppercase leading-snug tracking-[0.14em] text-[#5C5249]">
                  Concentrations
                </p>
              </div>
              <div className="min-w-0">
                <p className="font-serif text-3xl font-medium tabular-nums text-[#2B3B4E]">
                  {CATALOGUE_TOTALS.active}
                </p>
                <p className="mt-1 text-[11px] uppercase leading-snug tracking-[0.14em] text-[#5C5249]">
                  Active / Open
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Tier Architecture Visual + Three Participation Models */}
      <section className="border-b border-[#C8BEB2]/75 bg-[#F7F3EC] py-14 md:py-16">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
          <OrganizationalHierarchyTree compact />

          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C8BEB2]/70 pb-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
                Participation Models
              </p>
              <p className="font-serif text-sm italic text-[#5C5249]">
                How learners, creators, and future volunteers engage
              </p>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-3">
              {PARTICIPATION_MODELS.map((model) => (
                <article
                  key={model.id}
                  className="flex flex-col justify-between border border-[#C8BEB2]/80 bg-[#EFEAE0]/45 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
                      <span className="tabular-nums">{model.index}</span>
                      <span className="text-[#5C5249]">{model.branchScope}</span>
                    </div>
                    <h2 className="mt-3 font-serif text-2xl font-medium text-[#161210]">
                      {model.title}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#5C5249]">
                      {model.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[#C8BEB2]/55 pt-4 text-[12.5px] leading-relaxed text-[#161210]/85">
                      {model.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <DiamondGlyph
                            className="mt-1.5 h-1.5 w-1.5 shrink-0"
                            color="#B8924A"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 border-t border-[#C8BEB2]/45 pt-3 text-[11.5px] italic leading-snug text-[#5C5249]">
                    {model.note}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Availability Status Legend */}
          <div className="mt-10 grid gap-4 border border-[#C8BEB2]/75 bg-[#EFEAE0]/35 p-5 md:grid-cols-3">
            {AVAILABILITY_LEGEND.map((item) => (
              <div key={item.status} className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-[12.5px] leading-relaxed text-[#5C5249]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search, Filter & Expandable Branch Accordions */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
          {/* Search & Filter Toolbar */}
          <div className="border border-[#C8BEB2] bg-[#EFEAE0]/60 p-5 sm:p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 lg:max-w-md">
                <label htmlFor="catalogue-search" className="sr-only">
                  Search branches, fields, or concentrations
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[#5C5249]"
                />
                <input
                  id="catalogue-search"
                  type="search"
                  maxLength={100}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search concentrations, fields, or sub-concentrations..."
                  className="w-full border-0 border-b border-[#C8BEB2] bg-transparent py-2 pr-8 pl-7 text-[14px] text-[#161210] placeholder:text-[#5C5249]/65 focus:border-[#8B1E24] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer p-1 text-[#5C5249] hover:text-[#8B1E24]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
                  Status:
                </span>
                {(
                  [
                    { id: "ALL", label: `All (${CATALOGUE_TOTALS.concentrations})` },
                    { id: "ACTIVE", label: `Active (${CATALOGUE_TOTALS.active})` },
                    {
                      id: "DEVELOPING",
                      label: `Developing (${CATALOGUE_TOTALS.developing})`,
                    },
                    { id: "PLANNED", label: `Planned (${CATALOGUE_TOTALS.planned})` },
                  ] as const
                ).map((pill) => {
                  const active = statusFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setStatusFilter(pill.id)}
                      className={`cursor-pointer border px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] transition-colors ${
                        active
                          ? "border-[#161210] bg-[#161210] text-[#F7F3EC]"
                          : "border-[#C8BEB2] bg-[#F7F3EC] text-[#5C5249] hover:border-[#8B1E24] hover:text-[#8B1E24]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Branch Filter Pills + Live Count */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8BEB2]/60 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#5C5249]">
                  Branch:
                </span>
                {(
                  [
                    { id: "ALL", label: "All Branches" },
                    { id: "siyentipikong-pilipino", label: "Siyentipikong Pilipino" },
                    { id: "sikhay-tanglaw", label: "SIKHAY Tanglaw" },
                    { id: "sikhay-muna", label: "SIKHAY M.U.N.A." },
                  ] as const
                ).map((pill) => {
                  const active = branchFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => {
                        setBranchFilter(pill.id);
                        if (pill.id !== "ALL") {
                          setOpenBranches((prev) => ({ ...prev, [pill.id]: true }));
                        }
                      }}
                      className={`cursor-pointer border px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] transition-colors ${
                        active
                          ? "border-[#8B1E24] bg-[#8B1E24] text-[#F7F3EC]"
                          : "border-[#C8BEB2] bg-[#F7F3EC] text-[#5C5249] hover:border-[#8B1E24] hover:text-[#8B1E24]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 text-[12px] text-[#5C5249]">
                <span className="tabular-nums">
                  Showing <strong className="text-[#161210]">{matchCount}</strong>{" "}
                  concentration{matchCount === 1 ? "" : "s"}
                </span>
                {isFiltering && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-medium text-[#8B1E24] hover:text-[#6E151A]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Branch Accordions */}
          <div className="mt-10 space-y-6">
            {filteredBranches.length === 0 ? (
              <div className="border border-[#C8BEB2] bg-[#EFEAE0]/45 px-6 py-14 text-center">
                <p className="font-serif text-2xl text-[#161210]">
                  No concentrations match your current filter.
                </p>
                <p className="mt-2 text-[14px] text-[#5C5249]">
                  Try clearing your search or selecting a different branch or status.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 cursor-pointer bg-[#8B1E24] px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#F7F3EC] hover:bg-[#6E151A]"
                >
                  Show All Offerings
                </button>
              </div>
            ) : (
              filteredBranches.map((branch) => {
                const branchExpanded = isFiltering || Boolean(openBranches[branch.id]);
                const branchPanelId = `branch-panel-${branch.id}`;
                const totalConcInBranch = branch.fields.reduce(
                  (acc, f) => acc + f.concentrations.length,
                  0
                );

                return (
                  <div
                    key={branch.id}
                    className="border border-[#C8BEB2] bg-[#F7F3EC]"
                  >
                    {/* Accordion Trigger */}
                    <button
                      type="button"
                      aria-expanded={branchExpanded}
                      aria-controls={branchPanelId}
                      onClick={() => toggleBranch(branch.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-6 bg-[#EFEAE0]/55 px-6 py-6 text-left transition-colors hover:bg-[#EFEAE0] sm:px-8 sm:py-7"
                    >
                      <div>
                        <p className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
                          <span>{branch.roman}</span>
                          <DiamondGlyph className="h-2 w-2" color="#B8924A" />
                          <span>
                            Pillar: {branch.pillarTagalog} / {branch.pillarEnglish}
                          </span>
                          <span className="text-[#5C5249]">
                            · {branch.fields.length} Field
                            {branch.fields.length === 1 ? "" : "s"} · {totalConcInBranch}{" "}
                            Concentration{totalConcInBranch === 1 ? "" : "s"}
                          </span>
                        </p>
                        <h2 className="mt-2 font-serif text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-tight text-[#161210]">
                          {branch.displayHeading}
                        </h2>
                        <p className="mt-2 max-w-3xl text-[14.5px] leading-[1.7] text-[#5C5249]">
                          {branch.description}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C8BEB2] text-[#8B1E24] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          branchExpanded ? "rotate-180 bg-[#8B1E24] text-[#F7F3EC] border-[#8B1E24]" : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Accordion Body */}
                    {branchExpanded && (
                      <div
                        id={branchPanelId}
                        className="border-t border-[#C8BEB2]/80 px-5 py-6 sm:px-8 sm:py-8"
                      >
                        {/* Tanglaw Open Creative Participation Note */}
                        {branch.participationNote && (
                          <div className="mb-7 border-l-2 border-[#B8924A] bg-[#EFEAE0]/55 px-5 py-4">
                            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
                              Tanglaw Open Creative Participation
                            </p>
                            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#161210]/88">
                              {branch.participationNote}
                            </p>
                          </div>
                        )}

                        {/* M.U.N.A. Initial Priority Concentrations Note */}
                        {branch.priorityHighlights && (
                          <div className="mb-8 border border-[#C8BEB2] bg-[#EFEAE0]/60 p-5 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
                                Initial Priority Concentrations
                              </p>
                              <StatusBadge status="PLANNED" />
                            </div>
                            <div className="mt-4 grid gap-4 md:grid-cols-3">
                              {branch.priorityHighlights.map((p) => (
                                <div
                                  key={p.title}
                                  className="border border-[#C8BEB2]/80 bg-[#F7F3EC] p-4"
                                >
                                  <p className="font-serif text-xl font-medium text-[#161210]">
                                    {p.title}
                                  </p>
                                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#8B1E24]">
                                    {p.field}
                                  </p>
                                  <p className="mt-2 text-[13px] leading-relaxed text-[#5C5249]">
                                    {p.summary}
                                  </p>
                                </div>
                              ))}
                            </div>
                            {branch.priorityStatusNote && (
                              <p className="mt-4 text-[12.5px] italic leading-relaxed text-[#5C5249]">
                                {branch.priorityStatusNote}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Expandable Field Groups */}
                        <div className="space-y-4">
                          {branch.fields.map((field) => {
                            const fieldExpanded =
                              isFiltering || Boolean(openFields[field.id]);
                            const fieldPanelId = `field-panel-${field.id}`;

                            return (
                              <div
                                key={field.id}
                                className="border border-[#C8BEB2]/85 bg-[#F7F3EC]"
                              >
                                <button
                                  type="button"
                                  aria-expanded={fieldExpanded}
                                  aria-controls={fieldPanelId}
                                  onClick={() => toggleField(field.id)}
                                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#EFEAE0]/50 sm:px-6"
                                >
                                  <div>
                                    <p className="flex flex-wrap items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#5C5249]">
                                      <span className="tabular-nums text-[#8B1E24]">
                                        Field {field.number}
                                      </span>
                                      <span>·</span>
                                      <span>
                                        {field.concentrations.length} Concentration
                                        {field.concentrations.length === 1 ? "" : "s"}
                                      </span>
                                    </p>
                                    <h3 className="mt-1 font-serif text-xl font-medium text-[#161210] sm:text-2xl">
                                      {field.name}
                                    </h3>
                                    <p className="mt-1 text-[13px] leading-relaxed text-[#5C5249]">
                                      {field.description}
                                    </p>
                                  </div>
                                  <ChevronDown
                                    aria-hidden="true"
                                    className={`h-4 w-4 shrink-0 text-[#8B1E24] transition-transform duration-300 ${
                                      fieldExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </button>

                                {fieldExpanded && (
                                  <div
                                    id={fieldPanelId}
                                    className="divide-y divide-[#C8BEB2]/65 border-t border-[#C8BEB2]/75"
                                  >
                                    {field.concentrations.map((conc) => {
                                      const concOpen = Boolean(openConcentrations[conc.id]);
                                      const concPanelId = `conc-panel-${conc.id}`;

                                      return (
                                        <div key={conc.id}>
                                          <button
                                            type="button"
                                            aria-expanded={concOpen}
                                            aria-controls={concPanelId}
                                            onClick={() => toggleConcentration(conc.id)}
                                            className={`flex w-full cursor-pointer flex-col gap-3 px-5 py-4 text-left transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                                              concOpen
                                                ? "bg-[#EFEAE0]/60"
                                                : "hover:bg-[#EFEAE0]/35"
                                            }`}
                                          >
                                            <div className="min-w-0 flex-1 pr-2">
                                              <div className="flex flex-wrap items-center gap-2.5">
                                                <span className="font-serif text-[19px] font-medium text-[#161210]">
                                                  {conc.name}
                                                </span>
                                                {conc.isInitialPriority && (
                                                  <span className="border border-[#B8924A]/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#8B1E24]">
                                                    Initial Priority
                                                  </span>
                                                )}
                                                {conc.status === "ACTIVE" &&
                                                  conc.participationModel ===
                                                    "open-creative" && (
                                                    <span className="text-[10.5px] italic text-[#8B1E24]">
                                                      Open Creative Participation
                                                    </span>
                                                  )}
                                              </div>
                                              <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#5C5249]">
                                                {conc.overview}
                                              </p>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-3">
                                              <StatusBadge status={conc.status} />
                                              <ChevronDown
                                                aria-hidden="true"
                                                className={`h-4 w-4 text-[#5C5249] transition-transform duration-300 ${
                                                  concOpen ? "rotate-180 text-[#8B1E24]" : ""
                                                }`}
                                              />
                                            </div>
                                          </button>

                                          {concOpen && (
                                            <div id={concPanelId}>
                                              <ConcentrationDetailPanel
                                                concentration={conc}
                                                field={field}
                                                branch={branch}
                                                onOpenJoin={onOpenJoin}
                                              />
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Tanglaw Thematic Sub-concentrations Dedicated Expandable Section */}
                        {branch.subConcentrations &&
                          branch.subConcentrations.length > 0 && (
                            <div className="mt-8 border border-[#B8924A]/65 bg-[#EFEAE0]/50">
                              <button
                                type="button"
                                aria-expanded={tanglawSubOpen}
                                onClick={() => setTanglawSubOpen((prev) => !prev)}
                                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#EFEAE0] sm:px-6"
                              >
                                <div>
                                  <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
                                    <DiamondGlyph className="h-2 w-2" color="#B8924A" />
                                    <span>Tanglaw Sub-concentrations</span>
                                  </p>
                                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#161210]">
                                    SIPHAYO · MARAHUYO · ALPAS
                                  </h3>
                                  <p className="mt-1 text-[13px] text-[#5C5249]">
                                    Thematic sub-concentrations within SIKHAY Tanglaw—not
                                    standalone fields or separate branches.
                                  </p>
                                </div>
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`h-4 w-4 shrink-0 text-[#8B1E24] transition-transform duration-300 ${
                                    tanglawSubOpen ? "rotate-180" : ""
                                  }`}
                                />
                              </button>

                              {tanglawSubOpen && (
                                <div className="grid gap-5 border-t border-[#B8924A]/40 p-5 sm:p-6 md:grid-cols-3">
                                  {branch.subConcentrations.map((sub) => (
                                    <article
                                      key={sub.id}
                                      className="flex flex-col justify-between border border-[#C8BEB2] bg-[#F7F3EC] p-5"
                                    >
                                      <div>
                                        <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#A4382A]">
                                          Sub-concentration
                                        </p>
                                        <h4 className="mt-1 font-serif text-2xl font-medium tracking-[0.04em] text-[#161210]">
                                          {sub.name}
                                        </h4>
                                        <p className="mt-0.5 font-serif text-[15px] italic text-[#8B1E24]">
                                          {sub.tagline}
                                        </p>
                                        <p className="mt-3 text-[13px] leading-relaxed text-[#5C5249]">
                                          {sub.description}
                                        </p>

                                        <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5C5249]">
                                          Possible Expressions
                                        </p>
                                        <ul className="mt-1.5 space-y-1 text-[12.5px] text-[#161210]/85">
                                          {sub.possibleExpressions.map((expr) => (
                                            <li key={expr} className="flex items-start gap-2">
                                              <span
                                                aria-hidden="true"
                                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B8924A]"
                                              />
                                              <span>{expr}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>

                                      <div className="mt-4 border-t border-[#C8BEB2]/60 pt-3.5">
                                        <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5C5249]">
                                          Connected Concentrations
                                        </p>
                                        <p className="mt-1 text-[12px] leading-relaxed text-[#161210]/90">
                                          {sub.connectedConcentrations.join(" · ")}
                                        </p>
                                        {sub.scopeNote && (
                                          <p className="mt-2.5 border-l-2 border-[#8B1E24]/60 pl-2.5 text-[11.5px] italic leading-snug text-[#8B1E24]">
                                            Non-clinical scope note: {sub.scopeNote}
                                          </p>
                                        )}
                                      </div>
                                    </article>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="my-14">
            <InabelDivider tone="light" />
          </div>

          {/* Institutional Disclaimer Block */}
          <div className="border border-[#C8BEB2] bg-[#EFEAE0]/70 p-6 sm:p-8">
            <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
              <DiamondGlyph className="h-2 w-2" color="#B8924A" />
              <span>Institutional &amp; Educational Safeguard</span>
            </p>
            <p className="mt-3 text-[14px] leading-[1.8] text-[#161210]/90">
              {INSTITUTIONAL_DISCLAIMER}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-[#5C5249]">
              Healthcare Extension Studies and other health-related activities remain
              strictly within contributors’ qualifications and approved educational
              scope. Introductory bedside-care education is never represented as
              nursing training, clinical placement, or authorization to perform
              clinical procedures. For inquiries, write to{" "}
              <a
                href={OFFICIAL_MAILTO}
                className="font-medium text-[#8B1E24] underline decoration-[#8B1E24]/35 underline-offset-4 hover:text-[#6E151A]"
              >
                {OFFICIAL_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
