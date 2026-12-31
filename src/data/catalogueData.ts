export type BranchId = "siyentipikong-pilipino" | "sikhay-tanglaw" | "sikhay-muna";

export type AvailabilityStatus = "ACTIVE" | "DEVELOPING" | "PLANNED";

export type ParticipationModelId =
  | "guided-academic"
  | "open-creative"
  | "community";

export interface ParticipationModel {
  id: ParticipationModelId;
  index: string;
  title: string;
  branchScope: string;
  summary: string;
  details: string[];
  note: string;
}

export interface ConcentrationEntry {
  id: string;
  name: string;
  overview: string;
  status: AvailabilityStatus;
  statusQualification?: string;
  participationModel: ParticipationModelId;
  isInitialPriority?: boolean;
  connectedSubConcentrations?: string[];
  joinPreselectInterest?: string;
  joinPreselectConcentration?: string;
  activitiesOverride?: string[];
  outputsOverride?: string[];
  participantsOverride?: string;
  mentorAvailabilityOverride?: string;
  recognitionOverride?: string;
  limitationsOverride?: string[];
  extraNote?: string;
}

export interface FieldGroup {
  id: string;
  number: string;
  name: string;
  description: string;
  concentrations: ConcentrationEntry[];
}

export interface SubConcentrationEntry {
  id: string;
  name: string;
  tagline: string;
  description: string;
  possibleExpressions: string[];
  connectedConcentrations: string[];
  scopeNote?: string;
}

export interface CatalogueBranch {
  id: BranchId;
  roman: string;
  name: string;
  displayHeading: string;
  pillarTagalog: string;
  pillarEnglish: string;
  description: string;
  branchNote?: string;
  participationNote?: string;
  fields: FieldGroup[];
  subConcentrations?: SubConcentrationEntry[];
  priorityHighlights?: {
    title: string;
    field: string;
    summary: string;
  }[];
  priorityStatusNote?: string;
}

export const HIERARCHY_TIERS = [
  {
    level: "01",
    tier: "Branch",
    definition: "A major permanent division of SIKHAY uniting related disciplines.",
    example: "SIKHAY Tanglaw",
  },
  {
    level: "02",
    tier: "Field",
    definition: "A broad academic, creative, or practical discipline within a branch.",
    example: "Literary and Language Arts",
  },
  {
    level: "03",
    tier: "Concentration",
    definition: "A more specific area of interest explored within a field.",
    example: "Poetry",
  },
  {
    level: "04",
    tier: "Sub-concentration",
    definition: "A narrower thematic direction connecting across concentrations, where applicable.",
    example: "SIPHAYO · MARAHUYO · ALPAS",
  },
] as const;

export const PARTICIPATION_MODELS: ParticipationModel[] = [
  {
    id: "guided-academic",
    index: "01",
    title: "Guided Academic Learning",
    branchScope: "Siyentipikong Pilipino · SIKAPP",
    summary:
      "Structured exploration and specialized learning supported by appropriately qualified contributors and suitable supervision.",
    details: [
      "Introductory sessions, reading guides, and research-literacy discussions",
      "Age-appropriate, non-clinical educational activities within approved scope",
      "Examples include Psychology, Nursing, Medical Laboratory Science, and Healthcare Extension Studies",
    ],
    note: "Participation depends on confirmed delivery arrangements, qualified contributors, and program readiness.",
  },
  {
    id: "open-creative",
    index: "02",
    title: "Open Creative Participation",
    branchScope: "SIKHAY Tanglaw",
    summary:
      "Independent creation and voluntary submission of original works without requiring a dedicated mentor or formal course enrollment.",
    details: [
      "Open to voluntary original submissions—notably Poetry and Media Arts",
      "Editorial review considers fit, quality, cultural respect, and safeguarding",
      "Accurate creator attribution and full permission prior to any publication",
    ],
    note: "Copyright remains strictly with the creator; publication with SIKHAY never transfers ownership.",
  },
  {
    id: "community",
    index: "03",
    title: "Community Participation",
    branchScope: "SIKHAY M.U.N.A.",
    summary:
      "Volunteer and community-based initiatives introduced once coordinators, safeguarding, resources, and implementation plans are ready.",
    details: [
      "Planned priority areas: Community Outreach, Youth Leadership, and Community Development",
      "Structured around dignity, coexistence, solidarity, and responsible action",
      "Separate from SIKAPP pre-college academic enrollment",
    ],
    note: "Currently Planned: M.U.N.A. does not yet have a volunteer team or open enrollment capacity.",
  },
];

export const AVAILABILITY_LEGEND: {
  status: AvailabilityStatus;
  label: string;
  description: string;
}[] = [
  {
    status: "ACTIVE",
    label: "Active",
    description:
      "Currently available, with actual activities, appropriate contributors, and capacity to accept participants.",
  },
  {
    status: "DEVELOPING",
    label: "Developing",
    description:
      "Being organized, with contributors, resources, or activities still being prepared.",
  },
  {
    status: "PLANNED",
    label: "Planned",
    description:
      "Recognized as a future area within the SIKHAY framework, not yet available for participation.",
  },
];

export const CATALOGUE_BRANCHES: CatalogueBranch[] = [
  {
    id: "siyentipikong-pilipino",
    roman: "I.",
    name: "Siyentipikong Pilipino",
    displayHeading: "Branch 1 — Siyentipikong Pilipino",
    pillarTagalog: "Kaalaman",
    pillarEnglish: "Knowledge",
    description:
      "Siyentipikong Pilipino promotes scientific curiosity, research, academic inquiry, evidence-informed learning, and exploration of scientific and health-related disciplines.",
    fields: [
      {
        id: "medical-health-sciences",
        number: "01",
        name: "Medical and Health Sciences",
        description:
          "Explores the scientific, clinical, and practical dimensions of human health, healthcare delivery, disease, prevention, and medical advancement.",
        concentrations: [
          {
            id: "medicine-and-clinical-sciences",
            name: "Medicine and Clinical Sciences",
            overview:
              "Explores human health, disease processes, clinical knowledge, medical research, and the scientific foundations of medical practice.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "nursing",
            name: "Nursing",
            overview:
              "Introduces nursing knowledge, patient-centered care, health promotion, patient safety, and the responsibilities of the nursing profession.",
            status: "ACTIVE",
            statusQualification:
              "Identified offering — confirm actual delivery arrangements and qualified guidance.",
            participationModel: "guided-academic",
            joinPreselectInterest: "Siyentipikong Pilipino (Branch)",
            joinPreselectConcentration: "Nursing Concentrator",
            activitiesOverride: [
              "Guided introductory sessions on nursing roles and patient-centered care concepts",
              "Case-based reading discussions on health promotion and patient safety",
              "Academic pathway briefings exploring nursing degrees and allied health careers",
              "Research-literacy exercises examining introductory nursing literature",
            ],
            outputsOverride: [
              "Reflective learning journal documenting key concepts and career insights",
              "Introductory health-promotion brief or educational infographic",
              "Curated pathway comparison note for prospective pre-nursing learners",
            ],
            limitationsOverride: [
              "Educational exploration only—does not constitute formal nursing education, clinical placement, or licensure preparation.",
              "Participants do not perform clinical procedures or provide direct patient care under SIKHAY.",
              "Confirm actual delivery arrangements and qualified contributor guidance prior to cohort sessions.",
            ],
          },
          {
            id: "medical-laboratory-science",
            name: "Medical Laboratory Science (MedTech)",
            overview:
              "Explores laboratory-based investigation of diseases through clinical chemistry, hematology, microbiology, immunology, and related diagnostic sciences.",
            status: "ACTIVE",
            statusQualification:
              "Identified offering — confirm actual delivery arrangements and qualified guidance.",
            participationModel: "guided-academic",
            joinPreselectInterest: "Siyentipikong Pilipino (Branch)",
            joinPreselectConcentration: "Medical Laboratory Science Concentrator",
            activitiesOverride: [
              "Introductory conceptual modules on diagnostic sciences (clinical chemistry, hematology, microbiology, immunology)",
              "Biosafety and laboratory ethics awareness discussions",
              "Scientific literature reviews introducing diagnostic reasoning and quality control",
              "Academic orientation covering Medical Technology degree pathways in the Philippines",
            ],
            outputsOverride: [
              "Structured concept digest explaining a diagnostic science subfield",
              "Short literature-based poster or science-communication summary",
              "Personal learning portfolio reflecting academic preparedness",
            ],
            limitationsOverride: [
              "Does not grant laboratory certification, diagnostic authority, or hands-on clinical lab accreditation.",
              "Confirm actual delivery arrangements and qualified contributor guidance prior to cohort sessions.",
            ],
          },
          {
            id: "healthcare-extension-studies",
            name: "Healthcare Extension Studies",
            overview:
              "Focuses on foundational bedside care, basic health education, patient comfort, hygiene, health awareness, and introductory care principles in appropriate educational settings.",
            status: "ACTIVE",
            statusQualification:
              "Identified offering — foundational educational exposure only; no clinical authorization.",
            participationModel: "guided-academic",
            joinPreselectInterest: "Siyentipikong Pilipino (Branch)",
            joinPreselectConcentration: "Healthcare Extension Studies Concentrator",
            extraNote:
              "Foundational educational exposure only—not clinical placement, nursing training, nursing qualification, or authorization to perform clinical procedures.",
            activitiesOverride: [
              "Introductory educational discussions on hygiene, basic health education, and patient comfort",
              "Health-awareness communication exercises tailored for community settings",
              "Guided reflection on empathy, dignity, and ethical boundaries in healthcare",
              "Orientation to formal healthcare education pathways and scope of practice",
            ],
            outputsOverride: [
              "Plain-language health education pamphlet or community awareness note",
              "Foundational care principles reflection essay",
              "SIKAPP learning portfolio entry documenting educational exposure",
            ],
            limitationsOverride: [
              "Strictly foundational educational exposure—NOT nursing training, clinical placement, nursing qualification, or authorization to perform clinical procedures.",
              "All activities remain strictly within contributors’ qualifications and approved non-clinical educational scope.",
              "Does not award academic credits, caregiving licenses, or healthcare certifications.",
            ],
          },
          {
            id: "public-health",
            name: "Public Health",
            overview:
              "Studies population health, disease prevention, health promotion, community health, and social factors influencing health.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "oncology-and-cancer-research",
            name: "Oncology and Cancer Research",
            overview:
              "Explores cancer biology, prevention, diagnostic research, treatment developments, and scientific investigation of cancer.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "cellular-biology-and-regenerative-medicine",
            name: "Cellular Biology and Regenerative Medicine",
            overview:
              "Studies cells, tissue development, cellular processes, stem cells, tissue repair, and emerging regenerative approaches.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "health-research-and-emerging-therapies",
            name: "Health Research and Emerging Therapies",
            overview:
              "Introduces health-related research, emerging therapeutic approaches, medical innovation, and evaluation of new healthcare developments.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
        ],
      },
      {
        id: "biological-natural-sciences",
        number: "02",
        name: "Biological and Natural Sciences",
        description:
          "Studies living organisms, biological systems, ecosystems, and the natural processes that sustain life.",
        concentrations: [
          {
            id: "molecular-and-cellular-biology",
            name: "Molecular and Cellular Biology",
            overview:
              "Studies biological processes at molecular and cellular levels, including cell structure, function, and communication.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "microbiology",
            name: "Microbiology",
            overview:
              "Explores microorganisms such as bacteria, fungi, viruses, and other microscopic life forms.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "genetics",
            name: "Genetics",
            overview:
              "Studies heredity, genes, genetic variation, and biological transmission of characteristics.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "ecology-and-environmental-science",
            name: "Ecology and Environmental Science",
            overview:
              "Examines ecosystems, environmental relationships, biodiversity, and human impacts on nature.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "botany-and-plant-biology",
            name: "Botany and Plant Biology",
            overview:
              "Studies plants, their structures, functions, development, and ecological importance.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "human-biology",
            name: "Human Biology",
            overview:
              "Explores the structure, function, development, and biological systems of the human body.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "biodiversity-and-conservation",
            name: "Biodiversity and Conservation",
            overview:
              "Examines biological diversity, species preservation, conservation practices, and ecological sustainability.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
        ],
      },
      {
        id: "behavioral-science-neuroscience",
        number: "03",
        name: "Behavioral Science and Neuroscience",
        description:
          "Explores human behavior, mental processes, cognition, brain function, and the biological and social influences shaping human experiences.",
        concentrations: [
          {
            id: "psychology",
            name: "Psychology",
            overview:
              "Explores behavior, mental processes, emotions, cognition, development, personality, and human experiences. Neuroscience may be explored as a specialized focus within this concentration.",
            status: "ACTIVE",
            statusQualification:
              "Identified offering (with optional neuroscience focus) — confirm actual delivery arrangements and qualified guidance.",
            participationModel: "guided-academic",
            joinPreselectInterest: "Siyentipikong Pilipino (Branch)",
            joinPreselectConcentration: "Psychology Concentrator",
            extraNote:
              "Neuroscience may be explored as a specialized focus within this Psychology concentration.",
            activitiesOverride: [
              "Introductory sessions on Psychology as a scientific discipline (and distinctions from Psychiatry and Neuroscience)",
              "Guided discussions on human behavior, cognition, emotion, and biological foundations of the nervous system",
              "Research-literacy workshops introducing ethical, non-clinical literature review",
              "College-pathway explorations covering Psychology, Behavioral Science, and Neuroscience degrees",
            ],
            outputsOverride: [
              "Ethical, non-clinical literature summary or observation reflection",
              "Presentation explaining a psychological or neuroscience concept clearly",
              "Individual learning portfolio documenting reflections and explorations",
            ],
            limitationsOverride: [
              "Strictly educational and non-clinical—learners must not conduct clinical assessments, diagnose people, or provide therapy.",
              "Confirm actual delivery arrangements and qualified contributor guidance prior to cohort sessions.",
            ],
          },
          {
            id: "behavioral-science",
            name: "Behavioral Science",
            overview:
              "Examines behavior through interdisciplinary perspectives, including psychology, sociology, and related social sciences.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "neuroscience",
            name: "Neuroscience",
            overview:
              "Explores the nervous system, brain structure and function, neural communication, cognition, and biological foundations of behavior.",
            status: "DEVELOPING",
            statusQualification:
              "Currently being organized as a dedicated track; learners may begin exploring neuroscience as a specialized focus within the Active Psychology concentration.",
            participationModel: "guided-academic",
            extraNote:
              "While standalone Neuroscience programming is Developing, interested learners may explore neuroscience immediately as a focus within Psychology.",
          },
          {
            id: "cognitive-science",
            name: "Cognitive Science",
            overview:
              "Studies thinking, memory, perception, learning, language, and other processes involved in human cognition.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "developmental-psychology",
            name: "Developmental Psychology",
            overview:
              "Examines psychological and behavioral development throughout the human lifespan.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "social-psychology",
            name: "Social Psychology",
            overview:
              "Explores how social environments, relationships, groups, and cultural influences affect human thoughts and behavior.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "mental-health-research",
            name: "Mental Health Research",
            overview:
              "Introduces scientific investigation of mental health, psychological well-being, and factors associated with mental health experiences.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
            limitationsOverride: [
              "Research literacy and awareness only—does not provide psychotherapy, psychological assessment, diagnosis, or clinical treatment.",
            ],
          },
        ],
      },
      {
        id: "physical-applied-sciences",
        number: "04",
        name: "Physical and Applied Sciences",
        description:
          "Investigates principles governing matter, energy, natural phenomena, mathematical systems, and their applications in technology and scientific development.",
        concentrations: [
          {
            id: "physics",
            name: "Physics",
            overview:
              "Studies matter, energy, motion, forces, and fundamental principles governing the physical universe.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "chemistry",
            name: "Chemistry",
            overview:
              "Explores the composition, properties, structure, and transformations of matter.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "applied-mathematics",
            name: "Applied Mathematics",
            overview:
              "Uses mathematical concepts and methods to investigate and solve practical and scientific problems.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "materials-science",
            name: "Materials Science",
            overview:
              "Studies properties, development, and applications of materials used in science, engineering, and technology.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "biotechnology",
            name: "Biotechnology",
            overview:
              "Explores applications of biological systems and organisms in developing technologies and practical solutions.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "scientific-technology",
            name: "Scientific Technology",
            overview:
              "Examines scientific instruments, technological applications, and innovations supporting research and scientific advancement.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
        ],
      },
      {
        id: "scientific-research-knowledge-development",
        number: "05",
        name: "Scientific Research and Knowledge Development",
        description:
          "Focuses on methods, processes, and communication practices involved in producing, evaluating, organizing, and sharing scientific knowledge.",
        concentrations: [
          {
            id: "research-methodology",
            name: "Research Methodology",
            overview:
              "Introduces research design, scientific inquiry, research ethics, and methods of investigation.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "experimental-research",
            name: "Experimental Research",
            overview:
              "Explores controlled investigations, experimentation, observation, and evaluation of scientific hypotheses.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "data-analysis-and-statistics",
            name: "Data Analysis and Statistics",
            overview:
              "Studies organization, interpretation, and statistical analysis of research data.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
          {
            id: "literature-review-and-evidence-synthesis",
            name: "Literature Review and Evidence Synthesis",
            overview:
              "Examines how existing research is located, evaluated, compared, and synthesized into meaningful knowledge.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "science-communication",
            name: "Science Communication",
            overview:
              "Focuses on presenting scientific information clearly and accurately to different audiences.",
            status: "DEVELOPING",
            participationModel: "guided-academic",
          },
          {
            id: "interdisciplinary-research",
            name: "Interdisciplinary Research",
            overview:
              "Encourages integration of multiple academic disciplines to investigate complex questions and problems.",
            status: "PLANNED",
            participationModel: "guided-academic",
          },
        ],
      },
    ],
  },
  {
    id: "sikhay-tanglaw",
    roman: "II.",
    name: "SIKHAY Tanglaw",
    displayHeading: "Branch 2 — SIKHAY Tanglaw",
    pillarTagalog: "Kalikhaan",
    pillarEnglish: "Creativity",
    description:
      "SIKHAY Tanglaw celebrates creative expression, Filipino cultural heritage, artistic exploration, imagination, and preservation and interpretation of cultural identity. It provides opportunities to create, perform, document, and share artistic works.",
    participationNote:
      "Tanglaw may welcome independent creative contributors without requiring formal mentorship or enrollment in a structured course. Individuals may voluntarily submit original work for editorial consideration and possible publication. Permission, attribution, copyright ownership, and safeguarding must be respected.",
    fields: [
      {
        id: "fine-visual-arts",
        number: "01",
        name: "Fine and Visual Arts",
        description:
          "Explores visual creativity through traditional and contemporary artistic practices, communicating ideas, emotions, experiences, and cultural perspectives through visual forms.",
        concentrations: [
          {
            id: "painting",
            name: "Painting",
            overview:
              "Expresses ideas and experiences through color, composition, texture, and visual storytelling.",
            status: "PLANNED",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "MARAHUYO", "ALPAS"],
          },
          {
            id: "drawing-and-illustration",
            name: "Drawing and Illustration",
            overview:
              "Develops visual representations through drawing, sketching, and illustrative techniques.",
            status: "PLANNED",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "MARAHUYO", "ALPAS"],
          },
          {
            id: "sculpture",
            name: "Sculpture",
            overview:
              "Explores three-dimensional artistic expression through form, material, and spatial composition.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "photography",
            name: "Photography",
            overview:
              "Uses photographic images to document, interpret, and creatively communicate subjects and experiences.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "MARAHUYO"],
          },
          {
            id: "digital-illustration",
            name: "Digital Illustration",
            overview:
              "Creates visual artworks using digital drawing and illustration tools.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "MARAHUYO", "ALPAS"],
          },
          {
            id: "traditional-filipino-visual-arts",
            name: "Traditional Filipino Visual Arts",
            overview:
              "Explores Filipino visual traditions, indigenous artistic practices, and culturally rooted artistic expressions.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["MARAHUYO"],
          },
        ],
      },
      {
        id: "literary-language-arts",
        number: "02",
        name: "Literary and Language Arts",
        description:
          "Encourages written and oral creative expression through literature, poetry, storytelling, language, and exploration of human experiences and cultural narratives.",
        concentrations: [
          {
            id: "poetry",
            name: "Poetry",
            overview:
              "Creates and shares poems using imagery, language, rhythm, emotion, and personal or cultural expression.",
            status: "ACTIVE",
            statusQualification:
              "Open creative participation — voluntary original submissions reviewed under submission and publication guidelines.",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "ALPAS"],
            joinPreselectInterest: "SIKHAY Tanglaw (Branch)",
            joinPreselectConcentration: "Poetry Contributor",
            activitiesOverride: [
              "Independent drafting and refinement of original poetry in English, Filipino, or regional languages",
              "Voluntary submission of original poems for editorial consideration",
              "Optional thematic exploration under SIPHAYO (emotional expression) or ALPAS (hope and resilience)",
            ],
            outputsOverride: [
              "Original poems considered for curated digital publication with full creator attribution",
              "Thematic anthology contributions respecting author permission and copyright",
            ],
            mentorAvailabilityOverride:
              "No dedicated mentor or formal course enrollment required. Editorial review applies prior to publication.",
            recognitionOverride:
              "Accurate author attribution and publication credit (non-academic, voluntary creative recognition).",
            limitationsOverride: [
              "Copyright remains strictly with the creator; publication with SIKHAY does not transfer ownership.",
              "Distinct from structured SIKAPP enrollment—submissions are subject to editorial, permission, and safeguarding guidelines.",
            ],
          },
          {
            id: "creative-writing",
            name: "Creative Writing",
            overview:
              "Explores original written works, including fiction, nonfiction, imaginative narratives, and reflective compositions.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "ALPAS"],
          },
          {
            id: "filipino-literature",
            name: "Filipino Literature",
            overview:
              "Studies and creates literary works connected to Filipino experiences, identities, traditions, and literary heritage.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["MARAHUYO"],
          },
          {
            id: "storytelling",
            name: "Storytelling",
            overview:
              "Communicates experiences, ideas, and narratives through oral, written, and creative storytelling.",
            status: "DEVELOPING",
            participationModel: "open-creative",
          },
          {
            id: "literary-criticism",
            name: "Literary Criticism",
            overview: "Explores interpretation, analysis, and appreciation of literary works.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "translation-and-language-arts",
            name: "Translation and Language Arts",
            overview:
              "Explores language, translation, linguistic expression, and communication of literary and cultural meaning.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "oral-literature",
            name: "Oral Literature",
            overview:
              "Preserves and explores traditional narratives, oral histories, folk stories, and spoken literary traditions.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
        ],
      },
      {
        id: "performing-arts",
        number: "03",
        name: "Performing Arts",
        description:
          "Explores artistic expression through movement, performance, music, and presentation of stories and cultural experiences before an audience.",
        concentrations: [
          {
            id: "traditional-filipino-dance",
            name: "Traditional Filipino Dance",
            overview:
              "Preserves and presents traditional dances representing Filipino communities and cultural heritage.",
            status: "PLANNED",
            participationModel: "open-creative",
            connectedSubConcentrations: ["MARAHUYO"],
          },
          {
            id: "contemporary-dance",
            name: "Contemporary Dance",
            overview:
              "Explores modern movement, choreography, and innovative forms of dance expression.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "theater-and-acting",
            name: "Theater and Acting",
            overview:
              "Develops dramatic expression, character interpretation, stage performance, and theatrical storytelling.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "music-and-performance",
            name: "Music and Performance",
            overview:
              "Explores musical creativity, performance, and artistic communication through sound.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "choreography",
            name: "Choreography",
            overview:
              "Develops and organizes movement sequences and dance compositions.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "performance-production",
            name: "Performance Production",
            overview:
              "Explores preparation, coordination, and presentation of artistic performances.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
        ],
      },
      {
        id: "architecture-spatial-design",
        number: "04",
        name: "Architecture and Spatial Design",
        description:
          "Explores design and organization of physical spaces, structures, and environments, considering functionality, aesthetics, cultural identity, and human experiences.",
        concentrations: [
          {
            id: "architecture",
            name: "Architecture",
            overview:
              "Explores design and conceptual development of buildings and built environments.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "interior-design",
            name: "Interior Design",
            overview:
              "Examines arrangement, functionality, and visual character of interior spaces.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "landscape-design",
            name: "Landscape Design",
            overview: "Explores planning and design of outdoor environments and landscapes.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "heritage-architecture",
            name: "Heritage Architecture",
            overview:
              "Studies architectural traditions, historical structures, and preservation of built cultural heritage.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "community-and-public-space-design",
            name: "Community and Public Space Design",
            overview:
              "Explores design of shared environments that support public interaction and community life.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "sustainable-spatial-design",
            name: "Sustainable Spatial Design",
            overview:
              "Examines environmentally responsible approaches to designing spaces and built environments.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
        ],
      },
      {
        id: "design-creative-media",
        number: "05",
        name: "Design and Creative Media",
        description:
          "Focuses on visual communication, digital creativity, multimedia production, and use of artistic and technological tools to communicate ideas and stories.",
        concentrations: [
          {
            id: "graphic-design",
            name: "Graphic Design",
            overview:
              "Creates visual communication materials using typography, composition, imagery, and design principles.",
            status: "DEVELOPING",
            participationModel: "open-creative",
          },
          {
            id: "media-arts",
            name: "Media Arts",
            overview:
              "Explores creative expression through digital media, visual storytelling, multimedia, and contemporary artistic technologies.",
            status: "ACTIVE",
            statusQualification:
              "Open creative participation — voluntary original submissions reviewed under submission and publication guidelines.",
            participationModel: "open-creative",
            connectedSubConcentrations: ["SIPHAYO", "ALPAS"],
            joinPreselectInterest: "SIKHAY Tanglaw (Branch)",
            joinPreselectConcentration: "Media Arts Contributor",
            activitiesOverride: [
              "Independent creation of original digital art, visual essays, short reels, or multimedia storytelling",
              "Voluntary submission of creative media works for editorial review and curation",
              "Optional thematic participation linking with SIPHAYO (personal expression) or ALPAS (resilience and empowerment)",
            ],
            outputsOverride: [
              "Original digital visuals, short multimedia narratives, or creative storytelling pieces",
              "Curated publication features with explicit creator permission and attribution",
            ],
            mentorAvailabilityOverride:
              "No dedicated mentor or formal course enrollment required. Editorial review applies prior to publication.",
            recognitionOverride:
              "Accurate creator attribution and publication credit (non-academic, voluntary creative recognition).",
            limitationsOverride: [
              "Copyright remains strictly with the creator; publication with SIKHAY never transfers ownership.",
              "Distinct from structured SIKAPP enrollment—submissions are subject to editorial, permission, and safeguarding guidelines.",
            ],
          },
          {
            id: "multimedia-arts",
            name: "Multimedia Arts",
            overview:
              "Combines visual, audio, digital, and interactive media to create integrated artistic works.",
            status: "DEVELOPING",
            participationModel: "open-creative",
          },
          {
            id: "film-and-video-production",
            name: "Film and Video Production",
            overview:
              "Explores visual storytelling through filming, editing, production, and video creation.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "animation",
            name: "Animation",
            overview:
              "Creates moving visual narratives through traditional or digital animation methods.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "digital-media",
            name: "Digital Media",
            overview:
              "Explores creation and communication of content through digital platforms and media formats.",
            status: "DEVELOPING",
            participationModel: "open-creative",
          },
          {
            id: "creative-communication",
            name: "Creative Communication",
            overview:
              "Uses creative approaches to communicate ideas, messages, and narratives to different audiences.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["ALPAS"],
          },
        ],
      },
      {
        id: "cultural-heritage-studies",
        number: "06",
        name: "Cultural and Heritage Studies",
        description:
          "Explores Filipino identity, traditions, cultural practices, historical narratives, and heritage preservation.",
        concentrations: [
          {
            id: "philippine-cultural-heritage",
            name: "Philippine Cultural Heritage",
            overview:
              "Studies and celebrates traditions, customs, values, and cultural expressions of Filipino communities.",
            status: "DEVELOPING",
            participationModel: "open-creative",
          },
          {
            id: "indigenous-and-traditional-arts",
            name: "Indigenous and Traditional Arts",
            overview:
              "Explores traditional artistic knowledge, practices, and cultural expressions of indigenous and local communities.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "cultural-documentation",
            name: "Cultural Documentation",
            overview:
              "Records and preserves cultural practices, stories, artistic expressions, and community traditions.",
            status: "DEVELOPING",
            participationModel: "open-creative",
            connectedSubConcentrations: ["MARAHUYO"],
          },
          {
            id: "philippine-history-and-identity",
            name: "Philippine History and Identity",
            overview:
              "Examines historical experiences and their relationship to Filipino identity and society.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "heritage-preservation",
            name: "Heritage Preservation",
            overview:
              "Promotes awareness and preservation of tangible and intangible cultural heritage.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
          {
            id: "cultural-interpretation",
            name: "Cultural Interpretation",
            overview:
              "Communicates and interprets cultural meanings, practices, and historical narratives for broader understanding.",
            status: "PLANNED",
            participationModel: "open-creative",
          },
        ],
      },
    ],
    subConcentrations: [
      {
        id: "siphayo",
        name: "SIPHAYO",
        tagline: "Emotional and Personal Expression",
        description:
          "Provides a creative space for expressing human experiences, emotions, reflections, and personal narratives through artistic and literary forms.",
        possibleExpressions: [
          "Reflective poetry and personal essays",
          "Visual art inspired by human experiences",
          "Stories exploring identity and relationships",
          "Creative mental-health awareness",
        ],
        connectedConcentrations: [
          "Poetry",
          "Creative Writing",
          "Visual Arts",
          "Photography",
          "Media Arts",
        ],
        scopeNote:
          "This is creative expression, not clinical assessment, diagnosis, or therapy.",
      },
      {
        id: "marahuyo",
        name: "MARAHUYO",
        tagline: "Filipino Beauty and Cultural Appreciation",
        description:
          "Celebrates the beauty, identity, traditions, artistic expressions, and cultural heritage of the Philippines.",
        possibleExpressions: [
          "Heritage photography and documentation of local traditions",
          "Traditional dance and performance",
          "Cultural illustrations",
          "Filipino literature and storytelling",
        ],
        connectedConcentrations: [
          "Traditional Filipino Dance",
          "Filipino Literature",
          "Photography",
          "Traditional Filipino Visual Arts",
          "Cultural Documentation",
        ],
      },
      {
        id: "alpas",
        name: "ALPAS",
        tagline: "Hope, Resilience, and Creative Empowerment",
        description:
          "Explores hope, freedom, perseverance, resilience, and the human capacity to overcome challenges through creative expression.",
        possibleExpressions: [
          "Poetry about hope",
          "Stories of personal and community resilience",
          "Art exploring freedom and social challenges",
          "Creative empowerment campaigns and works encouraging positive change",
        ],
        connectedConcentrations: [
          "Poetry",
          "Creative Writing",
          "Visual Arts",
          "Media Arts",
          "Creative Communication",
        ],
      },
    ],
  },
  {
    id: "sikhay-muna",
    roman: "III.",
    name: "SIKHAY M.U.N.A.",
    displayHeading: "Branch 3 — SIKHAY M.U.N.A. (MUNdo NAtin)",
    pillarTagalog: "Kaisahan",
    pillarEnglish: "Humanity",
    description:
      'Drawn from the Tagalog phrase MUNdo NAtin ("Our World"), SIKHAY M.U.N.A. is dedicated to humanitarian service, community engagement, social understanding, leadership, and empowerment. It encourages people to understand the world around them, recognize community needs, and contribute to meaningful social initiatives.',
    priorityHighlights: [
      {
        title: "Community Outreach",
        field: "Humanitarian and Community Service",
        summary:
          "Encourages direct engagement through educational, humanitarian, and volunteer initiatives.",
      },
      {
        title: "Youth Leadership",
        field: "Leadership, Civic Engagement, and Advocacy",
        summary:
          "Develops responsible young leaders through communication, collaboration, initiative, and civic participation.",
      },
      {
        title: "Community Development",
        field: "Community Development and Social Empowerment",
        summary:
          "Encourages understanding community needs and participating in meaningful, inclusive, and sustainable initiatives.",
      },
    ],
    priorityStatusNote:
      "Operational status: Planned. M.U.N.A. does not yet have a volunteer team or established operating capacity. These priority areas are not currently open for enrollment until people, safeguards, resources, and activities are in place.",
    fields: [
      {
        id: "humanities-cultural-understanding",
        number: "01",
        name: "Humanities and Cultural Understanding",
        description:
          "Explores human experiences, values, beliefs, traditions, ethics, and cultural identities through humanistic and cultural perspectives.",
        concentrations: [
          {
            id: "philosophy-and-ethics",
            name: "Philosophy and Ethics",
            overview:
              "Examines questions about human existence, values, morality, responsibility, and ethical decision-making.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "anthropology",
            name: "Anthropology",
            overview:
              "Studies human beings, cultures, societies, traditions, and the diversity of human experiences.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "cultural-studies",
            name: "Cultural Studies",
            overview:
              "Explores cultural practices, identities, expressions, and the ways culture influences society.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "philippine-history",
            name: "Philippine History",
            overview:
              "Examines historical events, communities, experiences, and developments that shaped the Philippines.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "human-rights-and-human-dignity",
            name: "Human Rights and Human Dignity",
            overview:
              "Explores human rights principles, equality, dignity, justice, and protection of fundamental human interests.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "religion-and-society",
            name: "Religion and Society",
            overview: "Studies religion as a cultural, historical, and social phenomenon.",
            status: "PLANNED",
            participationModel: "community",
          },
        ],
      },
      {
        id: "social-sciences-community-studies",
        number: "02",
        name: "Social Sciences and Community Studies",
        description:
          "Investigates social relationships, institutions, communities, human behavior in society, and factors influencing social development.",
        concentrations: [
          {
            id: "sociology",
            name: "Sociology",
            overview:
              "Studies social structures, institutions, relationships, inequality, and patterns of human interaction.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "social-anthropology",
            name: "Social Anthropology",
            overview:
              "Examines communities, cultural practices, social relationships, and ways people organize their lives.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "community-studies",
            name: "Community Studies",
            overview:
              "Explores the structure, experiences, needs, and characteristics of communities.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "development-studies",
            name: "Development Studies",
            overview:
              "Examines social, economic, cultural, and institutional processes involved in development.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "social-psychology-muna",
            name: "Social Psychology",
            overview:
              "Explores relationships between individuals and their social environments, groups, and relationships.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "community-research",
            name: "Community Research",
            overview:
              "Introduces ethical methods of understanding community experiences, identifying needs, and examining social issues.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "social-and-cultural-analysis",
            name: "Social and Cultural Analysis",
            overview:
              "Examines social conditions, cultural practices, identities, and relationships shaping contemporary society.",
            status: "PLANNED",
            participationModel: "community",
          },
        ],
      },
      {
        id: "humanitarian-community-service",
        number: "03",
        name: "Humanitarian and Community Service",
        description:
          "Focuses on compassionate action, community assistance, volunteer participation, and initiatives addressing human needs and community welfare.",
        concentrations: [
          {
            id: "humanitarian-assistance",
            name: "Humanitarian Assistance",
            overview:
              "Explores responsible assistance to individuals and communities experiencing hardship or emergencies.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "food-and-basic-needs-support",
            name: "Food and Basic Needs Support",
            overview:
              "Focuses on initiatives that help address access to food, essential supplies, and basic community needs.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "community-outreach",
            name: "Community Outreach",
            overview:
              "Encourages direct engagement with communities through educational, humanitarian, and volunteer initiatives.",
            status: "PLANNED",
            isInitialPriority: true,
            statusQualification:
              "Initial M.U.N.A. priority — Planned status. Not yet open for enrollment until volunteer capacity, safeguards, and resources are established.",
            participationModel: "community",
          },
          {
            id: "volunteer-coordination",
            name: "Volunteer Coordination",
            overview:
              "Explores organization, support, and coordination of individuals participating in volunteer activities.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "disaster-preparedness-and-relief-awareness",
            name: "Disaster Preparedness and Relief Awareness",
            overview:
              "Promotes awareness of disaster preparedness, community resilience, and responsible relief participation.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "community-based-service",
            name: "Community-Based Service",
            overview:
              "Encourages service initiatives developed around identified community needs and local participation.",
            status: "PLANNED",
            participationModel: "community",
          },
        ],
      },
      {
        id: "leadership-civic-engagement-advocacy",
        number: "04",
        name: "Leadership, Civic Engagement, and Advocacy",
        description:
          "Develops responsible leadership, civic awareness, public participation, advocacy, and the ability to represent and work collaboratively with communities.",
        concentrations: [
          {
            id: "youth-leadership",
            name: "Youth Leadership",
            overview:
              "Develops leadership, communication, collaboration, initiative, and responsible decision-making among young people.",
            status: "PLANNED",
            isInitialPriority: true,
            statusQualification:
              "Initial M.U.N.A. priority — Planned status. Not yet open for enrollment until volunteer capacity, safeguards, and resources are established.",
            participationModel: "community",
          },
          {
            id: "civic-engagement",
            name: "Civic Engagement",
            overview:
              "Encourages informed and responsible participation in community and civic life.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "human-rights-advocacy",
            name: "Human Rights Advocacy",
            overview:
              "Promotes awareness, understanding, and responsible advocacy concerning human rights and human dignity.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "community-representation",
            name: "Community Representation",
            overview:
              "Explores responsible representation of community perspectives, experiences, and concerns.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "public-awareness",
            name: "Public Awareness",
            overview:
              "Develops initiatives that communicate important social, educational, and community issues.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "social-responsibility",
            name: "Social Responsibility",
            overview:
              "Examines individual and collective responsibilities toward society and the well-being of others.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "volunteer-leadership",
            name: "Volunteer Leadership",
            overview:
              "Develops the ability to guide, coordinate, and support volunteer groups and community activities.",
            status: "PLANNED",
            participationModel: "community",
          },
        ],
      },
      {
        id: "community-development-social-empowerment",
        number: "05",
        name: "Community Development and Social Empowerment",
        description:
          "Explores ways of strengthening communities through participation, inclusion, education, collaboration, and sustainable initiatives.",
        concentrations: [
          {
            id: "community-development",
            name: "Community Development",
            overview:
              "Explores approaches to improving community well-being through participation, collaboration, and sustainable initiatives.",
            status: "PLANNED",
            isInitialPriority: true,
            statusQualification:
              "Initial M.U.N.A. priority — Planned status. Not yet open for enrollment until volunteer capacity, safeguards, and resources are established.",
            participationModel: "community",
          },
          {
            id: "participatory-development",
            name: "Participatory Development",
            overview:
              "Encourages community members to participate in identifying needs and shaping development activities.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "social-inclusion",
            name: "Social Inclusion",
            overview:
              "Promotes awareness and participation of individuals and groups who may experience barriers to social involvement.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "sustainable-community-initiatives",
            name: "Sustainable Community Initiatives",
            overview:
              "Explores initiatives designed to create lasting and responsible benefits for communities.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "education-and-community-development",
            name: "Education and Community Development",
            overview:
              "Examines the role of education, learning opportunities, and educational access in strengthening communities.",
            status: "PLANNED",
            participationModel: "community",
          },
          {
            id: "social-innovation",
            name: "Social Innovation",
            overview:
              "Explores creative approaches to addressing social problems and developing community-oriented solutions.",
            status: "PLANNED",
            participationModel: "community",
          },
        ],
      },
    ],
  },
];

export interface StandardizedDetail {
  activities: string[];
  outputs: string[];
  intendedParticipants: string;
  mentorAvailability: string;
  participationModelLabel: string;
  participationModelNote: string;
  recognition: string;
  limitations: string[];
}

export function getConcentrationDetails(
  concentration: ConcentrationEntry,
  branch: CatalogueBranch
): StandardizedDetail {
  const defaultByModel: Record<ParticipationModelId, StandardizedDetail> = {
    "guided-academic": {
      activities: [
        "Introductory reading discussions and foundational concept overviews",
        "Research-literacy and evidence-based inquiry exercises",
        "Academic pathway briefings linking the concentration to formal degrees",
      ],
      outputs: [
        "Short reflective brief or literature summary",
        "Introductory presentation or SIKAPP learning-portfolio entry",
      ],
      intendedParticipants:
        "Secondary-level learners (Grades 10–12), curious explorers, and educators interested in supplementary academic exposure.",
      mentorAvailability:
        concentration.status === "ACTIVE"
          ? "Identified offering — confirm actual delivery arrangements and qualified contributor guidance."
          : concentration.status === "DEVELOPING"
          ? "Contributors, resources, and session structure are currently being prepared."
          : "No dedicated contributor assigned yet; recognized as a future area for progressive implementation.",
      participationModelLabel: "Guided Academic Learning",
      participationModelNote:
        "Structured learning supported by appropriately qualified contributors and suitable supervision.",
      recognition:
        "Certificates of participation or completion (non-credit-bearing records of exploration, not academic equivalency).",
      limitations: [
        "Supplementary, non-credit-bearing exploration—does not confer academic units, degrees, licenses, or professional qualifications.",
        "Availability depends on confirmed contributors, safeguarding, and program readiness.",
      ],
    },
    "open-creative": {
      activities: [
        "Independent creation of original artistic, literary, design, or heritage works",
        "Voluntary submission of original pieces for editorial review",
        "Optional thematic alignment with SIPHAYO, MARAHUYO, or ALPAS",
      ],
      outputs: [
        "Original creative contributions considered for editorial curation and digital publication",
        "Cultural documentation pieces, visual works, or written reflections",
      ],
      intendedParticipants:
        "Independent creators, student artists, writers, and cultural enthusiasts—no formal enrollment or mentor required.",
      mentorAvailability:
        concentration.status === "ACTIVE"
          ? "Open creative participation — no dedicated mentor required. Editorial review guides publication."
          : concentration.status === "DEVELOPING"
          ? "Editorial guidelines and publication workflows are being prepared for broader rollout."
          : "Future creative area recognized in the Tanglaw framework; not yet accepting dedicated submissions.",
      participationModelLabel: "Open Creative Participation",
      participationModelNote:
        "Voluntary submission of original work for editorial consideration and possible publication with permission and attribution.",
      recognition:
        "Creator attribution and publication acknowledgment (where works are selected).",
      limitations: [
        "Copyright ownership remains strictly with the creator; publication with SIKHAY does not transfer ownership.",
        "Distinct from formal SIKAPP academic enrollment; safeguarding and permission rules apply to all submissions.",
      ],
    },
    community: {
      activities: [
        "Community-needs awareness and ethical service reflection",
        "Responsible civic participation and collaborative dialogue",
        "Future volunteer-supported outreach once operating capacity is established",
      ],
      outputs: [
        "Community awareness briefs, reflection notes, or planned collaborative initiatives",
        "Future documented volunteer contributions once M.U.N.A. launches operations",
      ],
      intendedParticipants:
        "Learners, youth advocates, educators, and future community volunteers aligned with coexistence and solidarity.",
      mentorAvailability:
        "Planned — M.U.N.A. does not yet have a volunteer team, coordinators, or established operating capacity.",
      participationModelLabel: "Community Participation",
      participationModelNote:
        "Introduced once suitable coordinators, safeguarding protocols, resources, and implementation plans are in place.",
      recognition:
        "Future documentation of verified volunteer participation once activities formally launch.",
      limitations: [
        "Not currently open for enrollment or active volunteer deployment.",
        "Does not substitute for professional social work, emergency response licensing, or formal academic credits.",
      ],
    },
  };

  const base = defaultByModel[concentration.participationModel];

  return {
    activities: concentration.activitiesOverride ?? base.activities,
    outputs: concentration.outputsOverride ?? base.outputs,
    intendedParticipants:
      concentration.participantsOverride ??
      (branch.id === "sikhay-muna"
        ? defaultByModel.community.intendedParticipants
        : base.intendedParticipants),
    mentorAvailability:
      concentration.mentorAvailabilityOverride ?? base.mentorAvailability,
    participationModelLabel: base.participationModelLabel,
    participationModelNote: base.participationModelNote,
    recognition: concentration.recognitionOverride ?? base.recognition,
    limitations: concentration.limitationsOverride ?? base.limitations,
  };
}

export const CATALOGUE_TOTALS = (() => {
  let fields = 0;
  let concentrations = 0;
  let active = 0;
  let developing = 0;
  let planned = 0;
  let subConcentrations = 0;

  for (const branch of CATALOGUE_BRANCHES) {
    fields += branch.fields.length;
    subConcentrations += branch.subConcentrations?.length ?? 0;
    for (const field of branch.fields) {
      concentrations += field.concentrations.length;
      for (const conc of field.concentrations) {
        if (conc.status === "ACTIVE") active += 1;
        else if (conc.status === "DEVELOPING") developing += 1;
        else planned += 1;
      }
    }
  }

  return {
    branches: CATALOGUE_BRANCHES.length,
    fields,
    concentrations,
    subConcentrations,
    active,
    developing,
    planned,
  };
})();
