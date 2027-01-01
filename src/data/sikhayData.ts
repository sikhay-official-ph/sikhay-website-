import heroLoomImg from "../assets/images/sikhay_hero_loom_1798641128834.jpg";
import storyHandsImg from "../assets/images/sikhay_story_hands_1798641131104.jpg";
import pillarKnowledgeImg from "../assets/images/sikhay_pillar_knowledge_1798641130890.jpg";
import pillarCreativityImg from "../assets/images/sikhay_pillar_creativity_1798641131324.jpg";
import pillarHumanityImg from "../assets/images/sikhay_pillar_humanity_1798641131910.jpg";



export interface NamedConcentration {
  name: string;
  tagline: string;
  description: string;
  scopeNote?: string;
}

export interface PillarItem {
  id: string;
  number: string;
  roman: string;
  tagalogTitle: string;
  title: string;
  filipinoName: string;
  branchHeading: string;
  branchNote?: string;
  subtitle: string;
  summary: string;
  pillarDefinition: string;
  description: string;
  fields: string[];
  namedConcentrations?: NamedConcentration[];
  weaveNote: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface SikappStageItem {
  numeral: string;
  title: string;
  timing: string;
  focus: string;
}

export interface ProgramItem {
  id: string;
  index: string;
  category: string;
  acronym: string;
  fullName: string;
  motto?: string;
  branch: string;
  summary: string;
  overview: string;
  stages?: string[];
  stageItems?: SikappStageItem[];
  objectives: string[];
}

export interface DispatchItem {
  id: string;
  index: string;
  category: string;
  statusLabel: string;
  title: string;
  summary: string;
  body: string;
}

export const OFFICIAL_EMAIL = "sikhay.official.ph@gmail.com";
export const OFFICIAL_MAILTO = `mailto:${OFFICIAL_EMAIL}`;

export const INSTITUTIONAL_DISCLAIMER =
  "SIKHAY is an independent nonprofit educational and community initiative, not a college or university. It does not award college credits, academic units, degrees, diplomas, professional licenses, or formal professional qualifications. Its programs are supplementary and non-credit-bearing and do not replace formal education.";

export const KKK_FOOTNOTE =
  "A Note on the Three Pillars: Kaalaman, Kalikhaan, at Kaisahan deliberately echoes the historic KKK—reimagining the Filipino struggle for liberation not on the battlefield, but at the loom and in the classroom, where accessible education becomes our modern path to freedom.";

export const HERO_IMAGE = heroLoomImg;
export const STORY_IMAGE = storyHandsImg;

export const MARQUEE_WORDS = [
  "SIKHAY",
  "PAMANA",
  "SINING",
  "KULTURA",
  "INABEL",
  "HABLON",
  "T'NALAK",
  "YAKAN",
  "KAALAMAN",
  "KALIKHAAN",
  "KAISAHAN",
];

export const GRADE_OR_ROLE_OPTIONS = [
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "Other Secondary Learner",
  "College Student / Mentor",
  "Educator / Partner",
    "Executive Officer / Core Team",

] as const;

export const INTEREST_OPTIONS = [
  "SIKAPP — Academic Pathways Program",
  "SIKAT — Research & Inquiry",
  "Siyentipikong Pilipino (Branch)",
  "SIKHAY Tanglaw (Branch)",
  "SIKHAY M.U.N.A. (Branch)",
  "Undecided / Exploring All",
] as const;

export const INITIAL_CONCENTRATION_OPTIONS = [
  "Psychology Concentrator",
  "Nursing Concentrator",
  "Medical Laboratory Science Concentrator",
  "Healthcare Extension Studies Concentrator",
  "Poetry Contributor",
  "Media Arts Contributor",
  "General Explorer (Will choose after orientation)",
] as const;

export const PILLARS: PillarItem[] = [
  {
    id: "knowledge",
    number: "01",
    roman: "I.",
    tagalogTitle: "Kaalaman",
    title: "Knowledge",
    filipinoName: "Siyentipikong Pilipino",
    branchHeading: "Branch 1 — Siyentipikong Pilipino",
    subtitle: "Science, research, and evidence-based inquiry",
    pillarDefinition:
      "The pursuit of truth through science, research, evidence-based inquiry, and intellectual development.",
    summary:
      "The pursuit of truth through science, research, evidence-based inquiry, and intellectual development.",
    description:
      "Siyentipikong Pilipino is the permanent branch dedicated to scientific inquiry, research literacy, and evidence-based learning across five core fields—encouraging Filipino learners to ask enduring questions and turn evidence into understanding.",
    fields: [
      "Medical and Health Sciences",
      "Biological and Natural Sciences",
      "Behavioral Science and Neuroscience",
      "Physical and Applied Sciences",
      "Scientific Research and Knowledge Development",
    ],
    weaveNote: "Inspired by the measured symmetry of the Ilocano Inabel loom.",
    image: pillarKnowledgeImg,
    imageAlt:
      "Open botanical sketchbook, antique brass magnifying lens, and wooden fountain pen on a dark narra wood desk",
    caption: "Fig. 02 — Archival study and quiet inquiry.",
  },
  {
    id: "creativity",
    number: "02",
    roman: "II.",
    tagalogTitle: "Kalikhaan",
    title: "Creativity",
    filipinoName: "SIKHAY Tanglaw",
    branchHeading: "Branch 2 — SIKHAY Tanglaw",
    subtitle: "Light, guidance, artistic craft, and cultural heritage",
    pillarDefinition:
      "The expression of identity, imagination, artistic craft, and Filipino cultural heritage.",
    summary:
      "The expression of identity, imagination, artistic craft, and Filipino cultural heritage.",
    description:
      "SIKHAY Tanglaw embodies light, guidance, artistic expression, and cultural preservation across six creative and heritage fields. Within Tanglaw, learners may also explore three thematic sub-concentrations: Siphayo, Marahuyo, and Alpas.",
    fields: [
      "Fine and Visual Arts",
      "Literary and Language Arts",
      "Performing Arts",
      "Architecture and Spatial Design",
      "Design and Creative Media",
      "Cultural and Heritage Studies",
    ],
    namedConcentrations: [
      {
        name: "Siphayo",
        tagline: "Emotional & Personal Creative Expression",
        description:
          "Emotional and personal creative expression through poetry, reflective writing, and visual storytelling.",
        scopeNote:
          "Non-clinical creative concentration; does not provide therapy or clinical diagnosis.",
      },
      {
        name: "Marahuyo",
        tagline: "Filipino Beauty & Cultural Appreciation",
        description:
          "Appreciation of Filipino beauty, landscapes, architecture, and cultural heritage.",
      },
      {
        name: "Alpas",
        tagline: "Hope, Resilience & Creative Empowerment",
        description:
          "Hope, resilience, and creative empowerment—moving beyond limitations despite adversity.",
      },
    ],
    weaveNote: "Guided by the vivid diamond geometry of Yakan bunga sama textiles.",
    image: pillarCreativityImg,
    imageAlt:
      "Handwoven Filipino textiles in deep crimson, terracotta rust, antique gold, and raw abaca cream draped across a stone plinth",
    caption: "Fig. 03 — Woven heritage in crimson, ochre, and abaca.",
  },
  {
    id: "humanity",
    number: "03",
    roman: "III.",
    tagalogTitle: "Kaisahan",
    title: "Humanity & Unity",
    filipinoName: "SIKHAY M.U.N.A.",
    branchHeading: "Branch 3 — SIKHAY M.U.N.A. (MUNdo NAtin)",
    subtitle: "Compassion, coexistence, solidarity, and civic leadership",
    pillarDefinition:
      "Compassion, coexistence, civic responsibility, and collective solidarity (pakikipagkapwa).",
    summary:
      "Compassion, coexistence, civic responsibility, and collective solidarity (pakikipagkapwa).",
    description:
      'Drawn from the Tagalog phrase MUNdo NAtin ("Our World"), SIKHAY M.U.N.A. is dedicated to humanitarian awareness, coexistence, compassion, solidarity, and civic leadership across five community-centered fields.',
    fields: [
      "Humanities and Cultural Understanding",
      "Social Sciences and Community Studies",
      "Humanitarian and Community Service",
      "Leadership, Civic Engagement, and Advocacy",
      "Community Development and Social Empowerment",
    ],
    weaveNote: "Echoing the interconnected strands and shared purpose of T'nalak.",
    image: pillarHumanityImg,
    imageAlt:
      "Hands sharing an open journal beside woven abaca baskets and ceramic teacups on a sunlit heritage wooden table",
    caption: "Fig. 04 — Dialogue, stewardship, and shared growth.",
  },
];

export const FLAGSHIP_PROGRAMS: ProgramItem[] = [
  {
    id: "sikapp",
    index: "01",
    category: "Pre-College Exploration",
    acronym: "SIKAPP",
    fullName: "SIKHAY Academic Pathways Program",
    motto: "Discover. Develop. Apply. Contribute.",
    branch: "Cross-Branch Initiative · Grades 10–12",
    summary:
      "A supplementary, non-credit-bearing pre-college exploration program (designed primarily for Grades 10–12) guiding learners through exploration, development, integration, and alumni mentorship.",
    overview:
      "SIKAPP helps secondary learners explore academic disciplines, understand possible college and career pathways, and develop foundational readiness—complementing formal schooling without replacing it or awarding academic credit.",
    stages: [
      "I. Exploration (Grade 10 / Entry)",
      "II. Development (Grade 11)",
      "III. Integration (Grade 12)",
      "IV. Alumni Continuity (Graduates returning as mentors)",
    ],
    stageItems: [
      {
        numeral: "I",
        title: "Exploration",
        timing: "Grade 10 / Entry",
        focus: "Explore, participate, and discover academic fields.",
      },
      {
        numeral: "II",
        title: "Development",
        timing: "Grade 11",
        focus: "Study, collaborate, and build foundational readiness.",
      },
      {
        numeral: "III",
        title: "Integration",
        timing: "Grade 12",
        focus: "Research, create, present, and apply learning.",
      },
      {
        numeral: "IV",
        title: "Alumni Continuity",
        timing: "Post-Completion",
        focus: "Graduates returning as mentors and contributors.",
      },
    ],
    objectives: [
      "Introduce learners to diverse fields across Siyentipikong Pilipino, SIKHAY Tanglaw, and SIKHAY M.U.N.A.",
      "Guide students toward informed, curiosity-driven academic choices before college",
      "Build a cycle where graduates return as mentors to guide incoming learners",
    ],
  },
  {
    id: "sikat",
    index: "02",
    category: "Research & Knowledge Translation",
    acronym: "SIKAT",
    fullName: "Scientific Inquiry, Knowledge, Application, and Translation",
    motto: "Question. Investigate. Apply. Translate.",
    branch: "Cross-Branch Initiative · Science, Culture & Community",
    summary:
      "Our research, inquiry, and knowledge-sharing initiative—turning questions into systematic investigation, real-world application, and accessible educational materials across science, culture, and community studies.",
    overview:
      "SIKAT fosters a culture of careful questioning and generous scholarship across disciplines. Findings are not left behind closed doors—they are applied to real situations and translated into materials people and communities can understand and use.",
    objectives: [
      "Develop scientific and interdisciplinary inquiry rooted in evidence",
      "Connect academic questions with practical and community applications",
      "Translate research findings into clear, accessible educational materials",
    ],
  },
];

export const DISPATCHES: DispatchItem[] = [
  {
    id: "founding-charter",
    index: "01",
    category: "Announcement",
    statusLabel: "Open Record",
    title: "Introducing the SIKHAY digital home",
    summary:
      "Our editorial archive brings together the three pillars (Kaalaman, Kalikhaan, Kaisahan), permanent branches, and flagship programs in one calm space.",
    body:
      "SIKHAY brings together its guiding philosophy, three permanent branches (Siyentipikong Pilipino, SIKHAY Tanglaw, and SIKHAY M.U.N.A.), and cross-branch flagship programs (SIKAPP and SIKAT). Confirmed project updates and community stories will be published here as they are verified.",
  },
  {
    id: "verified-updates",
    index: "02",
    category: "News & Activities",
    statusLabel: "Forthcoming",
    title: "Stories, milestones, and community dispatches",
    summary:
      "Verified announcements, completed activities, and reflections from our branches will appear here as they are confirmed.",
    body:
      "In keeping with our commitment to honesty and careful documentation, this section publishes only verified activities, completed workshops, and confirmed organizational milestones. Educators, partners, or storytellers wishing to collaborate may reach us at sikhay.official.ph@gmail.com.",
  },
  {
    id: "partnerships",
    index: "03",
    category: "Partnerships",
    statusLabel: "Open Call",
    title: "Collaborating with schools, artists, and communities",
    summary:
      "We welcome thoughtful conversations with educators, researchers, cultural workers, and civic partners.",
    body:
      "Meaningful work rarely happens in isolation. SIKHAY invites institutions, educators, creative collectives, and community advocates to explore aligned educational programs, joint research dialogues, and cultural showcases rooted in shared dignity. Write to sikhay.official.ph@gmail.com for partnership inquiries.",
  },
];
