/* =============================================================================
   MARTA SZILAGYI — CV CONTENT
   =============================================================================
   THIS IS THE ONLY FILE YOU EDIT TO UPDATE THE CV.
   You never need to touch index.html or styles.css.

   HOW TO EDIT:
   • Text lives between the "quote marks". Change the words inside the quotes.
   • Keep the quote marks, commas, and brackets exactly where they are.
   • Lines starting with // are notes to you — they are ignored by the page.
   • To reorder jobs/skills, cut a { ... } block and paste it elsewhere in its list.
   • After editing, save the file and refresh the page in your browser.

   TIP: tailor this per job application. Rewrite `tagline`, `about`, and the
   experience bullet points to mirror the language of the job you're applying to.
============================================================================= */

const CV = {

  /* ---- WHO ---- */
  name:      "Marta Szilagyi",
  // Small label above your name. Keep it punchy.
  eyebrow:   "Digital Marketing · Zurich",
  // The one-line pitch — the biggest sentence on the page. Change per job.
  tagline:   "I craft campaigns that convert.",

  /* ---- ABOUT ---- (the short intro paragraph) */
  about:     "Digital marketer with 14+ years turning brand strategy into measurable growth. I've run the full funnel — PPC, paid social, SEO, email and web — for FMCG names like Tabasco, Iglo and Bahlsen, an award-winning agency, a national bank, and now a global enterprise-software company in Zurich. Equally at home in the numbers (ROAS, CPC, CPA, conversion) and the craft (content, copy, design, A/B testing). Two campaigns have won national creative awards.",

  /* ---- HEADLINE STATS ---- (the row of big numbers under the hero) */
  // Keep to 3–4. `value` is the big number, `label` is the small caption.
  stats: [
    { value: "14+",  label: "years in marketing" },
    { value: "11",   label: "premium brands" },
    { value: "2",    label: "national awards" },
    { value: "5",    label: "companies" },
  ],

  /* ---- CONTACT ---- */
  contact: {
    email:    "hello@martaszilagyi.com",        // TODO: put your real email
    phone:    "+41 00 000 00 00",               // TODO: put your real phone (or set to "" to hide)
    location: "Zurich, Switzerland",
    linkedin: "https://linkedin.com/in/martaszilagyi",
  },

  /* ---- PHOTO ---- */
  // Path to your headshot. If the file is missing, the page shows an
  // "MS" monogram instead — nothing breaks.
  photo: "profile-photo-marta.png",

  /* ---- EXPERIENCE ---- (most recent first) */
  // Each job: { company, role, type, dates, location, bullets:[...], award?:{...} }
  // `type` is optional (e.g. "Full-time"). `award` is optional — remove it if none.
  experience: [
    {
      company:  "Scaled Agile, Inc.",
      url:      "https://scaledagile.com",
      role:     "Digital Marketing Assistant",
      type:     "Full-time",
      dates:    "May 2021 — Present",
      length:   "5 yrs 3 mos",
      location: "Zurich, Switzerland",
      bullets: [
        "Content creation (graphics, video editing) for social media, PPC ads, newsletters and other online platforms.",
        "A/B testing of digital campaigns — Facebook ad content and landing pages via Google Optimize — to lift conversion rates.",
        "Managing and producing newsletters, including copywriting and creative content.",
        "Full operational ownership of the bi-monthly RTE Circle online event: multi-step and automated invitations, graphic design, website and all related material.",
        "Coordinating PPC ads and driving high conversion through data-driven decisions.",
      ],
    },
    {
      company:  "MARESI Austria GmbH",
      url:      "https://www.maresi.at",
      role:     "Digital Marketing Manager",
      dates:    "Jan 2016 — Dec 2020",
      length:   "5 yrs",
      location: "Budapest, Hungary",
      bullets: [
        "Brands: Tabasco, Bahlsen, Iglo, Salvequick, NUK, Tante Fanny, Kikkoman, Isostar, Maresi, Shan'shi, Bertolli.",
        "Developed and ran digital strategies for international premium FMCG brands, working with global teams to align local campaigns with brand goals.",
        "Owned budget, ROAS, CPC, CPA and campaign metrics against target KPIs.",
        "Led social strategy and campaigns across Facebook, Instagram, YouTube and Pinterest; ran Google Ads (Search, Video, Display); bought media incl. programmatic.",
        "Designed, relaunched and maintained websites and campaign landing pages; produced monthly newsletters.",
        "Built insight reports for stakeholders and turned them into actionable takeaways.",
      ],
      award: {
        title:  "Hipnozis Award 2020 — Silver",
        detail: "Social Media Solutions / Commercial Campaigns · Shan'shi Expedition Chatbot",
        link:   "http://kreativ.hu/kreativ_online/cikk/hipnozis_2020_dijazottak",
      },
    },
    {
      company:  "Artisan Marketing Agency",
      role:     "PPC Manager",
      dates:    "Apr 2015 — Dec 2015",
      length:   "9 mos",
      location: "Hungary",
      bullets: [
        "Monitored Google Analytics and turned it into concrete action steps.",
        "PPC account management across Google Ads and Facebook.",
        "Measured CPC, CPM, Quality Score, CPA and other campaign metrics.",
        "Implemented lead-generation techniques; ran and evaluated A/B tests.",
        "Optimized landing pages and user funnels.",
      ],
      award: {
        title:  "Golden Effie Winner",
        detail: "Szallas.hu — \"A világ magyarul\" 2015 TV commercial",
        link:   "",
      },
    },
    {
      company:  "OTP Bank",
      url:      "https://www.otpbank.hu",
      role:     "Marketing Assistant",
      dates:    "Oct 2012 — Mar 2015",
      length:   "2 yrs 6 mos",
      location: "Budapest, Hungary",
      bullets: [
        "Managed and monitored Google Ads campaigns; built reports from Google Analytics.",
        "Contributed to marketing budget planning and evaluated campaign effectiveness.",
        "Designed messages and campaigns.",
        "Coordinated and supervised correct use of brand guidelines.",
        "Organized corporate events.",
      ],
    },
    {
      company:  "MOL Magyarország",
      url:      "https://mol.hu",
      role:     "Intern",
      dates:    "Mar 2012 — Oct 2012",
      length:   "8 mos",
      location: "Budapest, Hungary",
      bullets: [],
    },
  ],

  /* ---- SKILLS ---- (grouped) */
  // Each group has a title and a list of skills. The optional number after each
  // skill is its LinkedIn endorsement count — bigger counts show slightly larger.
  // Format: [ "Skill name", endorsementCount ]  (count can be 0 or omitted).
  skills: [
    { group: "Paid & Search", items: [
      ["Google Ads", 1], ["Google Ads Editor", 1], ["Search Engine Marketing (SEM)", 2],
      ["Search Advertising", 3], ["Online Advertising", 2],
    ]},
    { group: "Social", items: [
      ["Social Media", 5], ["Facebook Marketing", 3], ["Facebook Ads", 1], ["Facebook for Business", 1],
      ["Instagram Marketing", 3], ["Instagram Advertising", 1], ["YouTube", 1], ["Pinterest", 1],
    ]},
    { group: "Analytics & Optimization", items: [
      ["Google Analytics", 1], ["Search Engine Optimization (SEO)", 3], ["A/B Testing", 2],
    ]},
    { group: "Content & Web", items: [
      ["Newsletters", 2], ["WordPress", 2], ["Magento", 1], ["Typo3", 1],
      ["Content Management Systems (CMS)", 1], ["Adobe Photoshop", 1], ["Microsoft Office", 0],
    ]},
    { group: "Strategy", items: [
      ["Marketing Strategy", 5], ["Digital Marketing", 4], ["Marketing Communications", 4],
    ]},
  ],

  /* ---- EDUCATION ---- */
  education: [
    { school: "Corvinus University of Budapest", degree: "MSc, Marketing / Marketing Management", dates: "2010 — 2013" },
    { school: "Károly Róbert College",           degree: "BA, Marketing",                          dates: "2006 — 2010" },
  ],

  /* ---- LANGUAGES ---- */
  languages: [
    { name: "Hungarian", level: "Native / bilingual" },
    { name: "English",   level: "Professional" },   // TODO: adjust level if needed
    { name: "German",    level: "Professional" },   // TODO: adjust level if needed
  ],
};
