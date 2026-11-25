// Everything the site says lives in this file. Change the words, numbers,
// people and jobs here; the pages read from it.

export const site = {
  name: "Tidewell",
  legalName: "Tidewell Materials, Inc.",
  title: "Tidewell | Packaging made from farmed kelp",
  description:
    "Tidewell makes food trays, film and mailers from kelp grown on ocean farms off Maine. Strong enough for a grocery shelf, and gone in a home compost bin in about eight weeks.",
  url: "https://tidewell.example",
  email: "hello@tidewell.example",
  address: "Unit 4, 61 Commercial Street, Portland, ME 04101",
  nav: [
    { label: "Product", href: "/#product" },
    { label: "Traction", href: "/#traction" },
    { label: "Team", href: "/#team" },
    { label: "Jobs", href: "/jobs/" },
  ],
};

export const hero = {
  headline: "Packaging made from kelp, for food that shouldn't come wrapped in plastic",
  lede: "We turn seaweed from Maine's ocean farms into trays, film and mailers that run on the packing lines grocers already have, then break down in a home compost bin.",
  primary: { label: "Request samples", href: "/#contact" },
  secondary: { label: "See the materials", href: "/#product" },
  note: "Seed stage. Pilots running with grocers and meal-kit companies in New England.",
};

export const problem = {
  title: "The problem",
  lede: "Most food packaging is used for minutes and lasts for centuries. The compostable options that exist mostly need an industrial facility that most towns don't have.",
  points: [
    {
      title: "Thin plastic barely gets recycled",
      body: "Clamshells, produce film and padded mailers are too light, too dirty or too mixed to recycle well, so most of it is landfilled or burned.",
    },
    {
      title: "\"Compostable\" often means a factory",
      body: "Many plant-based plastics only break down at industrial temperatures. In a backyard bin or the ocean they behave a lot like plastic.",
    },
    {
      title: "Switching can't mean new machines",
      body: "Grocers and packers won't replace lines that cost millions. A new material has to run on the equipment they already own.",
    },
  ],
};

export const product = {
  title: "The materials",
  lede: "Three formats so far, all made from the same kelp base. No plastic binders and no PFAS coatings.",
  items: [
    {
      name: "Tidewell Tray",
      use: "Produce, bakery and deli trays",
      specs: [
        ["Holds", "Up to 1.2 lb of produce"],
        ["Shelf life", "14 days chilled"],
        ["Home compost", "About 8 weeks"],
      ],
    },
    {
      name: "Tidewell Film",
      use: "Wraps and flow-pack film",
      specs: [
        ["Thickness", "40 to 80 microns"],
        ["Heat seals", "On standard flow-wrappers"],
        ["Home compost", "About 4 weeks"],
      ],
    },
    {
      name: "Tidewell Mailer",
      use: "Padded mailers for e-commerce",
      specs: [
        ["Sizes", "6 x 9 in to 12 x 15 in"],
        ["Padding", "Kelp foam, 3 mm"],
        ["Home compost", "About 10 weeks"],
      ],
    },
  ],
  process: [
    { step: "Grown", body: "Sugar kelp is grown on lines off the Maine coast from November to May. It needs no fresh water, feed or fertilizer." },
    { step: "Dried", body: "Harvested kelp is dried at our partner's plant in Brunswick and milled into a fine powder." },
    { step: "Formed", body: "We mix the powder with plant fibers and form it into sheets, trays and foam in Portland." },
  ],
};

// Sample numbers for the template. Replace them with your own, or remove the section.
export const traction = {
  title: "Traction",
  note: "Sample figures for this template",
  stats: [
    { value: "14", label: "pilot customers, from a two-store grocer to a regional meal-kit company" },
    { value: "212,000", label: "trays and mailers shipped since our first pilot in March" },
    { value: "9.6 t", label: "of plastic packaging replaced, at today's order volume over a year" },
  ],
  quote: {
    text: "The trays went on our existing wrapper with one change to the sealing temperature. Customers ask where they can buy them.",
    who: "Operations lead at a pilot grocer (sample)",
  },
};

export const team = {
  title: "Team",
  lede: "Seven people in Portland, Maine, with backgrounds in materials science, packaging lines and the kelp farms we buy from.",
  people: [
    { name: "Ruth Okonkwo", role: "Co-founder, CEO", bio: "Ran packaging operations for a regional grocery chain for nine years." },
    { name: "Elias Brandt", role: "Co-founder, CTO", bio: "Materials scientist. PhD work on seaweed polymers." },
    { name: "Marisol Duarte", role: "Head of manufacturing", bio: "Brought three food packaging lines from pilot to full production." },
    { name: "Owen Tallis", role: "Kelp supply", bio: "Third-generation lobsterman who started farming kelp in 2019." },
  ],
};

// Placeholder backers. Put your real investors here, or remove the section.
export const investors = {
  title: "Backed by",
  note: "Placeholder names for this template",
  names: ["Harborline Ventures", "Northfield Climate Fund", "Cove Street Capital", "Angel investors from food and packaging"],
};

export type Job = {
  slug: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  youll: string[];
  youHave: string[];
};

export const jobs: Job[] = [
  {
    slug: "process-engineer",
    title: "Process engineer",
    team: "Manufacturing",
    location: "Portland, ME, on site",
    type: "Full time",
    summary: "Take our tray line from 4,000 to 40,000 units a day without losing what makes the material work.",
    youll: [
      "Own forming and drying on the tray line, from settings to maintenance schedules",
      "Run trials when a customer's packing line needs something new",
      "Write down what works so the next shift can do it too",
    ],
    youHave: [
      "Three or more years in food, paper or packaging manufacturing",
      "Comfort with a wrench as well as a spreadsheet",
      "A habit of measuring before changing things",
    ],
  },
  {
    slug: "materials-scientist",
    title: "Materials scientist",
    team: "Research",
    location: "Portland, ME, on site",
    type: "Full time",
    summary: "Make our film stronger and our mailer foam lighter, using only what grows in the sea and on land.",
    youll: [
      "Design and run formulation experiments for film and foam",
      "Test compost breakdown with our university partner",
      "Turn lab results into recipes the line can make",
    ],
    youHave: [
      "A degree in materials science, chemistry or chemical engineering",
      "Hands-on work with biopolymers, cellulose or alginates",
      "Patience with materials that change with the seasons",
    ],
  },
  {
    slug: "account-manager",
    title: "Account manager, grocery",
    team: "Sales",
    location: "Remote, US East Coast",
    type: "Full time",
    summary: "Turn pilots into standing orders with grocers across New England and the Mid-Atlantic.",
    youll: [
      "Look after our pilot customers week to week",
      "Visit stores and packing rooms to see how the trays are used",
      "Bring back what buyers need so we build the right thing next",
    ],
    youHave: [
      "Experience selling to grocery buyers or category managers",
      "A driver's license and a liking for road trips up the coast",
      "Plain, honest writing",
    ],
  },
];

export const contact = {
  title: "Get in touch",
  lede: "Samples, pilots, investing or press. Tell us a little about what you pack and we'll reply within two working days.",
  topics: ["Request samples", "Start a pilot", "Investing", "Press", "Something else"],
};
