import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import {
  GRADE_OR_ROLE_OPTIONS,
  INITIAL_CONCENTRATION_OPTIONS,
  INTEREST_OPTIONS,
  OFFICIAL_EMAIL,
  OFFICIAL_MAILTO,
  type DispatchItem,
  type PillarItem,
  type ProgramItem,
} from "../data/sikhayData";
import type { BranchId } from "../data/catalogueData";
import {
  cleanMultilineText,
  cleanText,
  getCooldownRemainingMs,
  GOOGLE_SHEETS_ENDPOINT,
  isValidEmail,
  normalizeOptionalHttpUrl,
  pickAllowedOption,
  recordSubmissionTimestamp,
  sanitizeForSheet,
} from "../utils/security";
import { SikappTimeline } from "./HierarchyVisuals";
import { DiamondGlyph } from "./TextileMotifs";

export type ModalState =
  | { type: "pillar"; item: PillarItem }
  | { type: "program"; item: ProgramItem }
  | { type: "dispatch"; item: DispatchItem }
  | { type: "join"; preselect?: string; preselectConcentration?: string }
  | null;

interface ModalDrawerProps {
  modal: ModalState;
  onClose: () => void;
  onOpenJoin: (preselect?: string, preselectConcentration?: string) => void;
  onOpenCatalogue?: (branchId?: BranchId) => void;
}

function ModalShell({
  onClose,
  children,
  labelledBy,
}: {
  onClose: () => void;
  children: ReactNode;
  labelledBy: string;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#161210]/72 backdrop-blur-sm transition-opacity"
      />
      <div
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#C8BEB2] bg-[#F7F3EC] p-7 pb-10 text-[#161210] sm:p-10 sm:pb-12 md:p-12 md:pb-14"
        style={{ paddingBottom: "32px" }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-6 right-6 inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#5C5249] transition-colors hover:text-[#8B1E24]"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

function resolveInterestDefault(preselect?: string): string {
  if (!preselect) return INTEREST_OPTIONS[0];
  const exact = INTEREST_OPTIONS.find((opt) => opt === preselect);
  if (exact) return exact;
  const lower = preselect.toLowerCase();
  if (lower.includes("sikapp")) return "SIKAPP — Academic Pathways Program";
  if (lower.includes("sikat")) return "SIKAT — Research & Inquiry";
  if (lower.includes("siyentipikong")) return "Siyentipikong Pilipino (Branch)";
  if (lower.includes("tanglaw")) return "SIKHAY Tanglaw (Branch)";
  if (lower.includes("m.u.n.a")) return "SIKHAY M.U.N.A. (Branch)";
  return "Undecided / Exploring All";
}

function resolveConcentrationDefault(preselect?: string): string {
  if (!preselect) return "";
  const exact = INITIAL_CONCENTRATION_OPTIONS.find((opt) => opt === preselect);
  return exact ?? "";
}

function pillarIdToBranchId(pillarId: string): BranchId | undefined {
  if (pillarId === "knowledge") return "siyentipikong-pilipino";
  if (pillarId === "creativity") return "sikhay-tanglaw";
  if (pillarId === "humanity") return "sikhay-muna";
  return undefined;
}

const ONLINE_ACCESS_OPTIONS = [
  "Yes — Stable internet & device for live Zoom sessions",
  "Limited — Mobile data / intermittent connection",
  "Offline / Asynchronous study guides preferred",
] as const;

function JoinForm({
  preselect,
  preselectConcentration,
  onDone,
}: {
  preselect?: string;
  preselectConcentration?: string;
  onDone: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [gradeOrRole, setGradeOrRole] = useState<string>(GRADE_OR_ROLE_OPTIONS[0]);
  const [onlineAccess, setOnlineAccess] = useState<string>(ONLINE_ACCESS_OPTIONS[0]);
  const [socialLink, setSocialLink] = useState("");
  const [interest, setInterest] = useState<string>(() =>
    resolveInterestDefault(preselect)
  );
  const [initialConcentration, setInitialConcentration] = useState<string>(() =>
    resolveConcentrationDefault(preselectConcentration)
  );
  const [message, setMessage] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    // Quietly ignore automated honeypot submissions
    if (websiteHoneypot.trim() !== "") {
      setSubmitted(true);
      return;
    }

    const cooldown = getCooldownRemainingMs("join_form", 30_000);
    if (cooldown > 0) {
      const secs = Math.ceil(cooldown / 1000);
      setError(`Please wait ${secs} seconds before submitting again.`);
      return;
    }

    const cleanedName = cleanText(fullName, 120);
    const cleanedEmail = cleanText(email, 254).toLowerCase();
    const cleanedMessage = cleanMultilineText(message, 1500);
    const safeGradeOrRole = pickAllowedOption(
      gradeOrRole,
      GRADE_OR_ROLE_OPTIONS,
      GRADE_OR_ROLE_OPTIONS[0]
    );
    const safeOnlineAccess = pickAllowedOption(
      onlineAccess,
      ONLINE_ACCESS_OPTIONS,
      ONLINE_ACCESS_OPTIONS[0]
    );
    const safeInterest = pickAllowedOption(
      interest,
      INTEREST_OPTIONS,
      INTEREST_OPTIONS[5]
    );

    if (!cleanedName) {
      setError("Please share your full name so we know how to address you.");
      return;
    }
    if (!isValidEmail(cleanedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (
      !initialConcentration ||
      !(INITIAL_CONCENTRATION_OPTIONS as readonly string[]).includes(
        initialConcentration
      )
    ) {
      setError("Please select an initial concentration to continue.");
      return;
    }

    const normalizedSocial = normalizeOptionalHttpUrl(socialLink);
    if (normalizedSocial === null) {
      setError(
        "Please enter a valid Facebook or Messenger profile URL (or leave it blank)."
      );
      return;
    }

    setError("");
    setSubmitting(true);

    const payload = {
      fullName: sanitizeForSheet(cleanedName),
      email: sanitizeForSheet(cleanedEmail),
      gradeOrRole: sanitizeForSheet(safeGradeOrRole),
      onlineAccess: sanitizeForSheet(safeOnlineAccess),
      socialLink: sanitizeForSheet(normalizedSocial),
      interest: sanitizeForSheet(safeInterest),
      concentration: sanitizeForSheet(initialConcentration),
      message: sanitizeForSheet(cleanedMessage),
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

    try {
      await fetch(GOOGLE_SHEETS_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      recordSubmissionTimestamp("join_form");
      setSubmitted(true);
    } catch {
      setError(
        `We could not send your submission right now. Please try again or email us directly at ${OFFICIAL_EMAIL}.`
      );
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-8 pb-6 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-[#8B1E24] text-[#8B1E24]">
          <Check className="h-5 w-5" />
        </div>
        <h3
          id="modal-title"
          className="font-serif text-3xl font-medium text-[#161210]"
        >
          Salamat!
        </h3>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-[1.8] text-[#5C5249]">
          Your expression of interest has been woven into our community. Our
          Learner Affairs team will review your submission and reach out via
          email or Messenger with details for your program orientation. For
          urgent inquiries, feel free to write to us at{" "}
          <a
            href={OFFICIAL_MAILTO}
            className="font-medium text-[#8B1E24] underline decoration-[#8B1E24]/40 underline-offset-4 hover:text-[#6E151A]"
          >
            {OFFICIAL_EMAIL}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={onDone}
          className="mt-8 cursor-pointer bg-[#8B1E24] px-7 py-3 text-[12px] font-medium tracking-[0.08em] text-[#F7F3EC] transition-colors hover:bg-[#6E151A]"
        >
          Return to Page
        </button>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: "32px" }}>
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
        SIKHAY · Connect &amp; Participate
      </p>
      <h3
        id="modal-title"
        className="mt-3 font-serif text-3xl font-medium leading-tight text-[#161210] sm:text-4xl"
      >
        Join the <em>journey.</em>
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[#5C5249]">
        Whether you are a learner, educator, researcher, artist, or community
        advocate, tell us how you would like to engage with SIKHAY.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
        {/* Hidden anti-spam honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="join-website">Leave this field empty</label>
          <input
            id="join-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHoneypot}
            onChange={(e) => setWebsiteHoneypot(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="join-name"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Full Name <span className="text-[#8B1E24]">*</span>
          </label>
          <input
            id="join-name"
            name="fullName"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Juan dela Cruz"
            className="mt-2 w-full border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] placeholder:text-[#5C5249]/50 focus:border-[#8B1E24] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="join-email"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Email Address <span className="text-[#8B1E24]">*</span>
          </label>
          <input
            id="join-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.org"
            className="mt-2 w-full border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] placeholder:text-[#5C5249]/50 focus:border-[#8B1E24] focus:outline-none"
          />
          <p className="mt-1.5 text-[12px] leading-snug text-[#5C5249]/85">
            Please enter a personal @gmail.com address so you can access our
            SIKHAY Google Classroom smoothly.
          </p>
        </div>

        <div>
          <label
            htmlFor="join-grade-role"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Current Grade Level or Role
          </label>
          <select
            id="join-grade-role"
            name="gradeOrRole"
            value={gradeOrRole}
            onChange={(e) => setGradeOrRole(e.target.value)}
            className="mt-2 w-full cursor-pointer border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] focus:border-[#8B1E24] focus:outline-none"
          >
            {GRADE_OR_ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="join-online-access"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Online Session Access
          </label>
          <select
            id="join-online-access"
            name="onlineAccess"
            value={onlineAccess}
            onChange={(e) => setOnlineAccess(e.target.value)}
            className="mt-2 w-full cursor-pointer border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] focus:border-[#8B1E24] focus:outline-none"
          >
            {ONLINE_ACCESS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="join-social"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Facebook / Messenger Profile Link (Optional)
          </label>
          <input
            id="join-social"
            name="socialLink"
            type="url"
            maxLength={300}
            value={socialLink}
            onChange={(e) => setSocialLink(e.target.value)}
            placeholder="https://www.facebook.com/your.profile"
            className="mt-2 w-full border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] placeholder:text-[#5C5249]/50 focus:border-[#8B1E24] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="join-interest"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Branch or Program of Interest
          </label>
          <select
            id="join-interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-2 w-full cursor-pointer border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] focus:border-[#8B1E24] focus:outline-none"
          >
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="join-concentration"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Initial Concentration <span className="text-[#8B1E24]">*</span>
          </label>
          <select
            id="join-concentration"
            name="initialConcentration"
            required
            value={initialConcentration}
            onChange={(e) => setInitialConcentration(e.target.value)}
            className="mt-2 w-full cursor-pointer border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] focus:border-[#8B1E24] focus:outline-none"
          >
            <option value="" disabled>
              Select an initial concentration
            </option>
            {INITIAL_CONCENTRATION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[12px] leading-snug text-[#5C5249]/85">
            Choose what sparks your curiosity right now—you can freely shift
            concentrations anytime.
          </p>
        </div>

        <div>
          <label
            htmlFor="join-message"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5249]"
          >
            Tell us about your curiosity or goals
          </label>
          <textarea
            id="join-message"
            name="message"
            rows={3}
            maxLength={1500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share what you hope to learn, create, or contribute."
            className="mt-2 w-full resize-none border-0 border-b border-[#C8BEB2] bg-transparent py-2.5 text-[15px] text-[#161210] placeholder:text-[#5C5249]/50 focus:border-[#8B1E24] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-[13px] font-medium text-[#8B1E24]">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
          <p className="text-xs text-[#5C5249]">
            Or write directly to{" "}
            <a
              href={OFFICIAL_MAILTO}
              className="text-[#8B1E24] underline decoration-[#8B1E24]/35 underline-offset-2 hover:text-[#6E151A]"
            >
              {OFFICIAL_EMAIL}
            </a>
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="cursor-pointer bg-[#8B1E24] px-7 py-3 text-[12px] font-medium tracking-[0.08em] text-[#F7F3EC] transition-colors hover:bg-[#6E151A] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {submitting ? "Submitting..." : "Send Inquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function ModalDrawer({
  modal,
  onClose,
  onOpenJoin,
  onOpenCatalogue,
}: ModalDrawerProps) {
  if (!modal) return null;

  if (modal.type === "join") {
    return (
      <ModalShell onClose={onClose} labelledBy="modal-title">
        <JoinForm
          preselect={modal.preselect}
          preselectConcentration={modal.preselectConcentration}
          onDone={onClose}
        />
      </ModalShell>
    );
  }

  if (modal.type === "pillar") {
    const { item } = modal;
    return (
      <ModalShell onClose={onClose} labelledBy="modal-title">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
          <span className="tabular-nums">Pillar {item.number}</span>
          <DiamondGlyph className="h-2 w-2" color="#B8924A" />
          <span>
            {item.tagalogTitle} ({item.title})
          </span>
        </div>

        <h3
          id="modal-title"
          className="mt-3 font-serif text-3xl font-medium text-[#161210] sm:text-4xl"
        >
          {item.branchHeading}
        </h3>
        <p className="mt-1 font-serif text-xl italic text-[#5C5249]">
          {item.subtitle}
        </p>
        {item.branchNote && (
          <p className="mt-1.5 text-xs text-[#5C5249]">{item.branchNote}</p>
        )}

        <div className="mt-6 h-52 overflow-hidden bg-[#1E1714] sm:h-60">
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="mt-2 font-serif text-xs italic text-[#5C5249]">
          {item.caption} · {item.weaveNote}
        </p>

        <p className="mt-6 text-[15px] leading-relaxed text-[#161210]/90">
          {item.description}
        </p>

        <div className="mt-7 border-t border-[#C8BEB2] pt-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C5249]">
            Fields Under This Branch
          </p>
          <ul className="mt-4 space-y-2.5">
            {item.fields.map((field, idx) => (
              <li
                key={field}
                className="flex items-start gap-3 text-[14px] text-[#161210]/90"
              >
                <span className="mt-0.5 font-sans text-xs tabular-nums text-[#8B1E24]">
                  0{idx + 1}.
                </span>
                <span>{field}</span>
              </li>
            ))}
          </ul>
        </div>

        {item.namedConcentrations && item.namedConcentrations.length > 0 && (
          <div className="mt-7 border-t border-[#C8BEB2] pt-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
              Three Thematic Sub-concentrations
            </p>
            <div className="mt-4 space-y-4">
              {item.namedConcentrations.map((conc) => (
                <div key={conc.name} className="border-b border-[#C8BEB2]/60 pb-3.5 last:border-b-0 last:pb-0">
                  <p className="font-serif text-xl font-medium text-[#161210]">
                    {conc.name}{" "}
                    <span className="font-serif text-base font-normal italic text-[#5C5249]">
                      — {conc.tagline}
                    </span>
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#5C5249]">
                    {conc.description}
                  </p>
                  {conc.scopeNote && (
                    <p className="mt-1 text-xs italic text-[#8B1E24]/90">
                      Scope note: {conc.scopeNote}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#C8BEB2] pt-6">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer text-[13px] font-medium text-[#5C5249] transition-colors hover:text-[#161210]"
            >
              Close
            </button>
            {onOpenCatalogue && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCatalogue(pillarIdToBranchId(item.id));
                }}
                className="thread-link thread-link-crimson cursor-pointer text-[12.5px] font-medium text-[#8B1E24]"
              >
                <span>Browse full catalogue</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => onOpenJoin(`${item.filipinoName} (Branch)`)}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#8B1E24] px-6 py-3 text-[12px] font-medium tracking-[0.08em] text-[#F7F3EC] transition-colors hover:bg-[#6E151A]"
          >
            <span>Explore {item.filipinoName}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </ModalShell>
    );
  }

  if (modal.type === "program") {
    const { item } = modal;
    return (
      <ModalShell onClose={onClose} labelledBy="modal-title">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
          <span>Flagship Program {item.index}</span>
          <DiamondGlyph className="h-2 w-2" color="#B8924A" />
          <span>{item.category}</span>
        </div>

        <h3
          id="modal-title"
          className="mt-3 font-serif text-4xl font-medium tracking-wide text-[#161210]"
        >
          {item.acronym}
        </h3>
        <p className="mt-1 font-serif text-xl italic text-[#5C5249]">
          {item.fullName}
        </p>
        {item.motto && (
          <p className="mt-1.5 text-[12px] font-medium tracking-[0.1em] text-[#8B1E24]">
            {item.motto}
          </p>
        )}
        <p className="mt-2 text-xs text-[#5C5249]">{item.branch}</p>

        <p className="mt-6 border-t border-[#C8BEB2] pt-6 text-[15px] leading-relaxed text-[#161210]/90">
          {item.overview}
        </p>

        {item.stageItems && item.stageItems.length > 0 && (
          <div className="mt-7 border-t border-[#C8BEB2] pt-6">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8B1E24]">
              Learner Progression
            </p>
            <SikappTimeline stages={item.stageItems} variant="modal" />
          </div>
        )}

        <div className="mt-7 border-t border-[#C8BEB2] pt-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C5249]">
            Core Objectives
          </p>
          <ul className="mt-4 space-y-2.5">
            {item.objectives.map((obj, idx) => (
              <li
                key={obj}
                className="flex items-start gap-3 text-[14px] text-[#161210]/90"
              >
                <span className="mt-0.5 text-xs tabular-nums text-[#8B1E24]">
                  0{idx + 1}.
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#C8BEB2] pt-6">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[13px] font-medium text-[#5C5249] transition-colors hover:text-[#161210]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onOpenJoin(item.acronym)}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#8B1E24] px-6 py-3 text-[12px] font-medium tracking-[0.08em] text-[#F7F3EC] transition-colors hover:bg-[#6E151A]"
          >
            <span>Inquire About {item.acronym}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </ModalShell>
    );
  }

  const { item } = modal;
  return (
    <ModalShell onClose={onClose} labelledBy="modal-title">
      <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B1E24]">
        <span>{item.category}</span>
        <DiamondGlyph className="h-2 w-2" color="#B8924A" />
        <span>{item.statusLabel}</span>
      </div>
      <h3
        id="modal-title"
        className="mt-3 font-serif text-3xl font-medium leading-tight text-[#161210] sm:text-4xl"
      >
        {item.title}
      </h3>
      <p className="mt-6 border-t border-[#C8BEB2] pt-6 text-[15px] leading-[1.85] text-[#161210]/90">
        {item.body}
      </p>
      <div className="mt-8 flex items-center justify-between border-t border-[#C8BEB2] pt-6">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer text-[13px] font-medium text-[#5C5249] transition-colors hover:text-[#161210]"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => onOpenJoin("Undecided / Exploring All")}
          className="thread-link thread-link-crimson cursor-pointer text-[13px] font-medium text-[#8B1E24]"
        >
          <span>Connect with SIKHAY</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </ModalShell>
  );
}
