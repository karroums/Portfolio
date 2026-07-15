// ============================================================
// EDIT THIS FILE — all site content lives here.
// ============================================================

export const site = {
  name: "Salwa Karroum",
  firstName: "Salwa",
  tagline: "Mechanical engineering student, researcher, and builder.",
  pronunciation: "[pronounced: SAL-wah]",
  location: "Beirut, LB · Boston, MA",
  email: "karroum.salwa@outlook.com",
  availability: "open to internships",
  intro:
    "Mechanical Engineering student at Boston University with a Machine Learning concentration — I like it best when theory leaves the whiteboard: CAD that becomes hardware, models that become mechanisms, and research that ends up in a paper. Recently branched into systems security research at Ruhr-University Bochum. Scroll for the full picture.",
  marquee: "mechanical engineering · CAD & prototyping · research · mechatronics · systems security",
  socials: [
    { label: "email", handle: "karroum.salwa@outlook.com", href: "mailto:karroum.salwa@outlook.com" },
    { label: "linkedin", handle: "in/salwa-karroum", href: "https://www.linkedin.com/in/salwa-karroum" },
    { label: "class projects", handle: "karroumsme360.weebly.com", href: "https://karroumsme360.weebly.com/" },
    { label: "old portfolio", handle: "salwakarroum.myportfolio.com", href: "https://salwakarroum.myportfolio.com/" },
  ],
  resumeUrl: "/resume.pdf",
};

// ------------------------------------------------------------
// PRESENCE — powers the live clock + availability dot in the nav.
// Traveling? Just change these. `timezone` uses IANA names
// (e.g. "America/New_York", "Europe/Berlin", "Asia/Beirut").
// Availability window is in *local* (timezone) 24h hours.
// ------------------------------------------------------------
export const presence = {
  timezone: "Asia/Beirut",
  location: "Beirut, Lebanon",
  availableFrom: 8,   // 08:00 local
  availableTo: 17,    // 17:00 local
  availableDays: [1, 2, 3, 4, 5], // 0=Sun … 6=Sat  (Mon–Fri by default)
  statusOpen: "available",
  statusClosed: "away",
};

// ------------------------------------------------------------
// HERO — the intro rendered as a SolidWorks engineering drawing.
// `tb` fills the SolidWorks-style title block in the bottom-right
// corner of the sheet. All jokes editable.
// ------------------------------------------------------------
export const hero = {
  sheetLabel: "DRAWING SHEET · A3 · THIRD-ANGLE PROJECTION",
  // dimension shown under the name
  dimension: "172.00 ±0.01",
  // GD&T-style flag callouts shown under the name
  flags: [
    "⌖ TRUE POSITION: BEIRUT → BOSTON",
    "∥ PARALLELISM: SCHOOL ∥ RESEARCH ∥ HOBBIES",
  ],
  // SolidWorks-style title block (bottom-right of the sheet).
  // Nerd references welcome: the rover in the nav runs rocker-bogie
  // suspension, Opportunity's last transmission was sol 5352, and a
  // slug is the imperial unit of mass nobody asked for.
  tb: {
    company: "ROCKER-BOGIE WORKS · PALE BLUE DOT DIV.",
    title: "ENGINEER, GENERAL PURPOSE (MK. II)",
    subtitle: "MECHANICAL ENGINEERING · ROBOTICS · ML · SPACE SYSTEMS",
    unless: "UNLESS OTHERWISE SPECIFIED:",
    unlessNotes: ["ALL DIMENSIONS ARE IN IDEAS", "BREAK SHARP EDGES (GENTLY)", "FACTOR OF SAFETY: ZIP TIES"],
    approvals: [
      ["DRAWN", "S. KARROUM", "2026"],
      ["CHECKED", "HOPEFULLY", "DAILY"],
      ["ENG APPR.", "OPPORTUNITY", "SOL 5352"],
    ],
    material: "ITERATING",
    finish: "ME SOON",
    size: "A3",
    dwgNo: "AD-ASTRA-01",
    rev: "A",
    scale: "1:1",
    weight: "5.3 SLUGS",
    sheet: "1 OF 1",
  },
};

// ------------------------------------------------------------
// NOTES — the bio as a blueprint spec sheet [label, text]. Lives on
// the About section now (moved off the hero to keep the intro clean).
// ------------------------------------------------------------
export const notes = {
  items: [
    ["Design intent", "leave things a little better than i found them"],
    ["Known defects", "sees every hobby as an elective engineering course"],
    ["Operating conditions", "white padded room"],
    ["Outside the lab", "on a run, behind a camera, or making music. birding somehow managed to sneak into all three"],
  ],
};

export const about = {
  heading: "hi, i'm Salwa.",
  // the big lead line — segments marked "hot" get the accent treatment
  intro: [
    ["plain", "I'm a "],
    ["hot", "4th-year Mechanical Engineering student at Boston University"],
    ["plain", " with an ML concentration, graduating "],
    ["hot", "Fall 2027"],
    ["plain", ". Started at Wentworth, picked up two research posts there, and spent this summer doing "],
    ["hot", "systems-security research in Germany"],
    ["plain", " — I build robots for class and photograph birds for fun."],
  ],
  // the big line shown as you scroll out of the section
  outro: ["thanks for clicking in —", "welcome to the rabbit hole"],
};

// ------------------------------------------------------------
// PLAYER CARD — the vital stats as an RPG character sheet, plus
// the XP bar with career milestones. All numbers are vibes.
// ------------------------------------------------------------
export const player = {
  level: 20, // years on this server
  name: "SALWA_K.EXE",
  class: "MECH ENGINEER · ML SPEC",
  status: "open to party invites (internships)",
  stats: [
    ["CAD", 92],
    ["PROTOTYPING", 88],
    ["RESEARCH", 86],
    ["CODE", 81],
    ["WILL", 99],
  ],
  bio: "4th-year Mechanical Engineering major at Boston University (ML concentration), graduating Fall 2027. Started at Wentworth, picked up two research posts there, and spent this summer doing systems-security research in Germany. Builds robots for class, photographs birds for fun.",
  save: "SAVE DATA: Beirut ⇄ Boston · BU M.E. '27 · GPA 3.78 · EN / AR / FR",
  xp: {
    pct: 82, // current fill of the bar
    xpNow: "82,400",
    xpMax: "100,000",
    next: "B.S. UNLOCK — FALL 2027",
    milestones: [
      { pct: 3, year: "2023", label: "spawned @ Wentworth" },
      { pct: 30, year: "2024", label: "research skill tree unlocked" },
      { pct: 48, year: "2024", label: "transferred servers → BU" },
      { pct: 66, year: "2026", label: "first internship" },
      { pct: 82, year: "2026", label: "paper published", current: true },
      { pct: 100, year: "2027", label: "??? — graduation", locked: true },
    ],
  },
};

export const now = {
  lastSync: "summer 2026",
  items: [
    { label: "building", title: "personal side projects", detail: "mechatronics + software, on the bench this summer" },
    { label: "researching", title: "RISC-V trusted execution", detail: "systems security @ Ruhr-University Bochum" },
    { label: "learning", title: "systems & low-level security", detail: "QEMU, enclaves, RISC-V internals" },
    { label: "publishing", title: "graphene exfoliation study", detail: "manuscript under peer review at AIP Advances" },
  ],
};

// type: "education" | "experience"
export const education = [
  {
    years: "2024 — present",
    code: "BU",
    org: "Boston University",
    title: "B.S. Mechanical Engineering — ML Concentration",
    blurb:
      "GPA 3.78 · Dean's List. Coursework in mechanics of materials, dynamics, electromechanical design, manufacturing processes, instrumentation, and fluid dynamics. Expected Fall 2027.",
    tags: ["Dynamics", "Electromechanical Design", "Instrumentation"],
  },
  {
    years: "2022 — 2024",
    code: "WIT",
    org: "Wentworth Institute of Technology",
    title: "Mechanical Engineering (transferred to BU)",
    blurb:
      "GPA 3.96. Foundation in design, manufacturing, and materials — plus two undergraduate research appointments before transferring.",
    tags: ["Honors", "Research"],
  },
];

export const experience = [
  {
    years: "Jun 2026",
    code: "RUB",
    org: "Ruhr-University Bochum — Chair for Information Security (HGI)",
    title: "Research Intern",
    blurb:
      "At the Ruhr-University Bochum. under Prof. Dr. Ghassan Karame (supervised by Annika Wilde), reproduced and extended a paper on securing the SDLC in IoT RISC-V trusted execution environments — building the measurement environment, benchmarking a VisionFive2 board against QEMU, implementing monotonic-counter freeing, and investigating PMP register allocation for concurrent enclave updates.",
    tags: ["RISC-V", "TEE / Enclaves", "QEMU", "Systems Security"],
  },
  {
    years: "Sep — Dec 2024",
    code: "WIT",
    org: "Wentworth Institute of Technology",
    title: "Undergraduate Materials Researcher",
    blurb:
      "Experimental research on graphene exfoliation from kish graphite and HOPG, evaluating oxygen plasma, atmospheric plasma, and corona pretreatments on yield. Quantified few-layer flake distributions via optical microscopy. Manuscript under peer review at AIP Advances.",
    tags: ["Graphene", "Plasma Treatment", "Microscopy"],
  },
  {
    years: "Mar — Sep 2024",
    code: "WIT",
    org: "Wentworth Institute of Technology",
    title: "Undergraduate Engineering Researcher",
    blurb:
      "Modeled auxetic geometries in SolidWorks and ran FEA for stress distribution and energy absorption. Correlated simulation with physical testing of elastomers and composites; fabricated and iterated prototypes via additive manufacturing.",
    tags: ["SolidWorks", "FEA", "Prototyping"],
  },
];

// ------------------------------------------------------------
// PROJECTS — a little file explorer. Each folder opens to show
// its files. `ext` is the fake filename extension shown on the
// file card (jokes encouraged: .sldasm, .ino, .pdf, .wip …).
// Clicking a file opens a README popup: `details` is the longer
// write-up shown there, `links` are the themed buttons.
// The /projects catalog page also renders every item as a CAD
// viewport tile — add `image: "/projects/whatever.png"` to any
// item (drop files in /public/projects/) to replace the
// wireframe placeholder with a real screenshot/render.
// ------------------------------------------------------------
export const projectFolders = [
  {
    id: "class-projects",
    label: "class_projects",
    note: "coursework builds — BU + Wentworth",
    items: [
      {
        year: "Fall 2025",
        kind: "dynamics & controls",
        title: "Motion Control Car",
        ext: ".ino",
        blurb:
          "Modeled tipping dynamics of an unsupported vertical load with multibody simulation, then built a motorized prototype with closed-loop control (Arduino, PWM, PID) for minimum-time transport while staying stable.",
        details:
          "The brief: move a tall, unsupported load across a course as fast as possible without letting it tip. I started in simulation — a multibody model of the cart + load to find the acceleration envelope that keeps the load upright — then translated that into a motion profile and built the cart around it. Closed-loop control on an Arduino (PWM drive, PID on wheel speed) kept the real hardware tracking the planned profile even as battery voltage sagged between runs.",
        tags: ["Arduino", "PID", "Multibody Sim"],
        links: [],
      },
      {
        year: "Fall 2025",
        kind: "mechatronics",
        title: "2.5-DOF Cartesian Motion System",
        ext: ".sldasm",
        blurb:
          "Designed and built a Cartesian gantry from 8020 extrusion and custom 3D-printed parts — prismatic joints, multi-axis kinematics, and synchronized joystick-driven stepper control on Arduino.",
        details:
          "A ground-up gantry build: 8020 extrusion frame, custom 3D-printed carriages and joints, and stepper drive on each axis. The interesting part was the control side — synchronizing two axes from a joystick input so diagonal moves feel natural, and handling the kinematics of the half-DOF (a constrained third axis) without a real motion controller. Everything runs on a bare Arduino.",
        tags: ["8020", "Steppers", "Kinematics"],
        links: [],
      },
      {
        year: "archive",
        kind: "coursework",
        title: "University Class Projects",
        ext: ".url",
        blurb:
          "A running archive of my engineering coursework and design builds — CAD, analysis, and fabrication assignments.",
        details:
          "The full archive of coursework builds lives on a separate site — CAD models, drawings, analysis write-ups, and fabrication photos from BU and Wentworth classes.",
        tags: ["CAD", "SolidWorks", "Design"],
        links: [{ label: "open the archive ↗", href: "https://karroumsme360.weebly.com/" }],
      },
    ],
  },
  {
    id: "research",
    label: "internship_+_research",
    note: "lab work that left the whiteboard",
    items: [
      {
        year: "Summer 2026",
        kind: "systems security",
        title: "RISC-V Trusted Execution",
        ext: ".c",
        blurb:
          "Reproduced and extended a paper on securing the SDLC in IoT RISC-V TEEs at Ruhr-University Bochum — benchmarking a VisionFive2 board against QEMU, monotonic-counter freeing, PMP register allocation for concurrent enclave updates.",
        details:
          "At the Horst-Görtz Institute (HGI) under Prof. Dr. Ghassan Karame, supervised by Annika Wilde. The project reproduced a published system for securing the software development lifecycle in IoT RISC-V trusted execution environments, then pushed past it: building the measurement environment from scratch, benchmarking real silicon (VisionFive2) against QEMU emulation, implementing freeing of monotonic counters, and investigating PMP register allocation so multiple enclaves can update concurrently.",
        tags: ["RISC-V", "QEMU", "Enclaves"],
        links: [{ label: "read the internship report ↗", href: "/pdfs/RUB_Internship.pdf" }],
      },
      {
        year: "2024",
        kind: "materials science",
        title: "Graphene Exfoliation Study",
        ext: ".pdf",
        blurb:
          "Plasma + corona pretreatments on kish graphite and HOPG, quantifying few-layer flake yield via optical microscopy. Manuscript under peer review at AIP Advances.",
        details:
          "Experimental materials research on getting more few-layer graphene out of mechanical exfoliation. We compared oxygen plasma, atmospheric plasma, and corona discharge pretreatments on kish graphite and HOPG, then quantified the flake-thickness distributions under optical microscopy to measure which treatment actually shifts the yield. The manuscript is under peer review at AIP Advances.",
        tags: ["Graphene", "Plasma", "Microscopy"],
        links: [{ label: "check out the paper ↗", href: "/pdfs/graphene.pdf" }],
      },
      {
        year: "2024",
        kind: "computational design",
        title: "Auxetic Structures FEA",
        ext: ".sldprt",
        blurb:
          "Modeled auxetic geometries in SolidWorks, ran FEA for stress and energy absorption, and correlated simulation with physical testing of 3D-printed elastomer prototypes.",
        details:
          "Auxetics are structures with negative Poisson's ratio — squeeze them and they contract sideways instead of bulging. I modeled candidate geometries in SolidWorks, ran FEA for stress distribution and energy absorption, then 3D-printed elastomer prototypes and load-tested them to see how well simulation tracked reality. Iterated the geometry based on where the two disagreed.",
        tags: ["FEA", "SolidWorks", "3D Printing"],
        links: [],
      },
    ],
  },
  {
    id: "summer-builds",
    label: "summer_builds",
    note: "personal bench projects — in progress",
    items: [
      {
        year: "soon",
        kind: "personal builds",
        title: "Summer 2026 side projects",
        ext: ".wip",
        blurb:
          "Currently on the bench — personal mechatronics and software projects I'm building on the side. Check back soon.",
        details:
          "Actively in progress — personal mechatronics and software builds happening on the bench this summer. This file will fill up as things ship.",
        tags: ["in progress"],
        links: [],
      },
    ],
  },
];

// ------------------------------------------------------------
// TOOLKIT — skills as a bill of materials + certifications as
// QC inspection stamps + languages as calibration labels.
// ------------------------------------------------------------
export const toolkit = {
  bomTitle: "BILL OF MATERIALS — AD-ASTRA-01 REV A",
  legend: "★ critical items — daily drivers, long-lead, do not substitute",
  // hot: true marks the skills that should pop (★ + amber highlight)
  groups: [
    { area: "design & CAD", items: [
      { name: "SolidWorks", hot: true }, { name: "Fusion 360" }, { name: "AutoCAD" }, { name: "KiCad" },
    ]},
    { area: "analysis & computing", items: [
      { name: "MATLAB", hot: true }, { name: "Python", hot: true }, { name: "C#" }, { name: "FEA", hot: true }, { name: "Stress Analysis" }, { name: "Git" },
    ]},
    { area: "manufacturing & lab", items: [
      { name: "CNC Mill & Turn", hot: true }, { name: "Injection Molding" }, { name: "Sheet Metal" }, { name: "Laser Cutting" }, { name: "Welding" }, { name: "3D Printing", hot: true }, { name: "ASME Drafting" }, { name: "Instron" }, { name: "HAAS" },
    ]},
    { area: "systems & security", items: [
      { name: "RISC-V", hot: true }, { name: "QEMU" }, { name: "Trusted Execution" }, { name: "Linux" },
    ]},
  ],
  stamps: [
    { title: "SolidWorks CSWA", org: "Dassault Systèmes", short: "CSWA", tone: "amber" },
    { title: "Microsoft Office Specialist", org: "Microsoft", short: "MOS", tone: "blue" },
    { title: "Published-track Research", org: "AIP Advances", short: "AIP", tone: "red" },
  ],
  languages: [
    { name: "English", level: "native", pct: 100 },
    { name: "Arabic", level: "native", pct: 100 },
    { name: "French", level: "working", pct: 60 },
  ],
};

// ------------------------------------------------------------
// HOBBIES — the retro-camera gallery. Starts zoomed into the
// first photo, zooms out into the full contact sheet as you
// scroll, and clicking any shot opens the camera-back view with
// its specs. Replace `src` with your real photos (drop files in
// /public/hobbies/) and fill in the real camera/film/settings.
// ------------------------------------------------------------
export const hobbies = {
  heading: "off the clock.",
  sub: "running, birding, music — and a camera that tags along to all three.",
  gear: ["Fujifilm X-T30 III", "Kodak H35N", "Zenit 120"],
  loaded: "Kodak Ektar 100",
  roll: "SK · ROLL 07",
  hint: "keep scrolling — the roll advances →",
  clickHint: "click a frame for the film notes",
  // bottom strip: instruments as notes on a staff. Swap srcs for real
  // photos in /public/hobbies/ whenever.
  instruments: [
    { src: "/hobbies/inst-1.svg", title: "electric guitar", note: "the loud one" },
    { src: "/hobbies/inst-2.svg", title: "acoustic guitar", note: "the porch one" },
    { src: "/hobbies/inst-3.svg", title: "keyboard", note: "chord cheat codes" },
    { src: "/hobbies/inst-4.svg", title: "voice", note: "always in the bag" },
  ],
  // field notes — latest bird + running odometer (edit freely)
  bird: {
    label: "latest field find",
    name: "Black-capped Chickadee",
    latin: "Poecile atricapillus",
    where: "Boston Common",
    when: "JUN 2026",
    photo: "/hobbies/bird.svg",
  },
  running: {
    miles: 380,
    note: "miles logged in 2026",
  },
  photos: [
    {
      src: "/hobbies/photo-1.svg",
      title: "golden hour long run",
      date: "JUN 2026",
      camera: "Fujifilm X-T30 III",
      lens: "XC 15-45mm",
      film: "digital · Classic Chrome",
      settings: "1/250 · f/5.6 · ISO 400",
      location: "Charles River Esplanade, Boston",
      note: "mile 4 — stopped mid-run because the light was too good to waste.",
    },
    {
      src: "/hobbies/photo-2.svg",
      title: "the bird that started it",
      date: "APR 2026",
      camera: "Fujifilm X-T30 III",
      lens: "XC 50-230mm",
      film: "digital · Velvia",
      settings: "1/500 · f/6.7 · ISO 800",
      location: "Boston Common",
      note: "birding: the hobby that snuck into running, photography, and music.",
    },
    {
      src: "/hobbies/photo-3.svg",
      title: "practice room, midnight",
      date: "MAR 2026",
      camera: "Kodak H35N",
      lens: "22mm fixed · half-frame",
      film: "Kodak Ektar 100",
      settings: "1/100 · f/8 · bulb glow",
      location: "somewhere with bad acoustics",
      note: "music break between problem sets. the strings section of this site is not a coincidence.",
    },
    {
      src: "/hobbies/photo-4.svg",
      title: "matcha, obviously",
      date: "MAY 2026",
      camera: "Kodak H35N",
      lens: "22mm fixed · half-frame",
      film: "Kodak Ektar 100",
      settings: "1/100 · f/8 · window light",
      location: "the good café",
      note: "density: matcha-dependent. see title block.",
    },
    {
      src: "/hobbies/photo-5.svg",
      title: "home, from the corniche",
      date: "JUL 2025",
      camera: "Zenit 120",
      lens: "Helios 44M 58mm f/2",
      film: "Kodak Ektar 100",
      settings: "1/250 · f/8 · sunny 16",
      location: "Beirut, Lebanon",
      note: "true position: beirut → boston. datum A.",
    },
    {
      src: "/hobbies/photo-6.svg",
      title: "lab bench, 2am",
      date: "JUN 2026",
      camera: "Fujifilm X-T30 III",
      lens: "XC 15-45mm",
      film: "digital · Eterna",
      settings: "1/30 · f/3.5 · ISO 3200",
      location: "the bench",
      note: "the side projects section exists because of nights like this.",
    },
  ],
};

// words for the guitar-string banner (one word per string)
export const strings = ["design", "build", "test", "repeat"];
