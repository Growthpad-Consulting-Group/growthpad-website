// Knowledge base content. Add a category or an article here and the
// /knowledge-base index, search, and /knowledge-base/[slug] pages pick it up.

export type KnowledgeBaseSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type KnowledgeBaseArticle = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  updated: string; // ISO date, e.g. "2026-12-08"
  sections: KnowledgeBaseSection[];
  related?: string[]; // slugs of other articles
};

export const knowledgeBaseCategories = [
  {
    name: "Getting started",
    description: "The first steps to working with Growthpad.",
  },
  {
    name: "Our services",
    description: "What we offer and how our practice areas fit together.",
  },
  {
    name: "Partners and suppliers",
    description: "Tenders, supplier registration and partnership opportunities.",
  },
  {
    name: "Careers",
    description: "How to find and apply for roles at Growthpad.",
  },
] as const;

export const knowledgeBaseArticles: KnowledgeBaseArticle[] = [
  {
    slug: "how-to-start-a-project",
    title: "How to start a project with Growthpad",
    summary:
      "What happens from your first message to the kick-off of a new engagement.",
    category: "Getting started",
    updated: "2026-12-08",
    sections: [
      {
        heading: "1. Tell us about your goals",
        paragraphs: [
          "Start by sharing your goals and the challenge you are trying to solve. You can do this through our contact page. A short description is enough at this stage.",
        ],
      },
      {
        heading: "2. Initial conversation",
        paragraphs: [
          "We follow up to understand your context, audience, timelines and budget range, and to see whether our practice areas are a good fit.",
        ],
      },
      {
        heading: "3. Project planning",
        paragraphs: [
          "We typically begin project planning within a week of initial contact. Planning sets out scope, deliverables, milestones and who is involved on both sides.",
        ],
      },
    ],
    related: ["practice-areas-overview"],
  },
  {
    slug: "practice-areas-overview",
    title: "An overview of our practice areas",
    summary:
      "The areas Growthpad works in and the kinds of questions each one answers.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "Growthpad works across the practice areas below. Most projects draw on more than one, and we agree the mix during planning.",
        ],
      },
      {
        heading: "Strategic Communication, Demand Generation and Adoption",
        paragraphs: [
          "Build the trust and demand that move people to act.",
        ],
      },
      {
        heading: "Performance Marketing",
        paragraphs: [
          "Plan, buy and optimise paid and digital media against clear business results.",
        ],
      },
      {
        heading: "Pan-African Communication",
        paragraphs: [
          "Coordinate communication across many African markets through a trusted local network.",
        ],
      },
      {
        heading: "Event Management",
        paragraphs: [
          "Plan and run summits, workshops, expos and conferences from concept to delivery.",
        ],
      },
      {
        heading: "Digital Products, Data and Service Design",
        paragraphs: [
          "Design digital services that organisations can implement and users can adopt.",
        ],
      },
      {
        heading: "Learning and Evidence Systems",
        paragraphs: [
          "Build the systems that help people learn and organisations improve.",
        ],
      },
      {
        heading: "MEL System Development",
        paragraphs: [
          "Design monitoring, evaluation and learning systems that turn programme data into decisions.",
        ],
      },
      {
        heading: "Learning Management Systems",
        paragraphs: [
          "Set up and run learning platforms that deliver, track and report on training.",
        ],
      },
      {
        heading: "Market and Audience Intelligence",
        paragraphs: [
          "Resolve the market question before you commit the budget.",
        ],
      },
    ],
    related: [
      "how-to-start-a-project",
      "strategic-communication",
      "performance-marketing",
      "pan-african-communication",
      "event-management",
      "mel-system-development",
      "learning-management-systems",
    ],
  },
  {
    slug: "training-programmes",
    title: "Training and learning programmes",
    summary:
      "How our learning work fits into the Learning and Evidence Systems practice area.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "We design learning programmes that help teams build skills and improve performance. Our programmes are tied to evidence, so you can see what is working and adjust.",
        ],
      },
    ],
    related: ["practice-areas-overview"],
  },
  {
    slug: "finding-and-responding-to-tenders",
    title: "Finding and responding to tenders",
    summary:
      "Where we publish procurement opportunities and how to express interest.",
    category: "Partners and suppliers",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Where to look",
        paragraphs: [
          "Active procurement opportunities and supplier registration details are published on our tenders page. Check it regularly, as openings change.",
        ],
      },
      {
        heading: "What to prepare",
        bullets: [
          "Your organisation's profile and contact details",
          "Relevant experience and references",
          "Any documents the individual tender asks for",
        ],
      },
    ],
    related: ["partnership-opportunities"],
  },
  {
    slug: "partnership-opportunities",
    title: "Partnership opportunities",
    summary:
      "How organisations can work with Growthpad to extend reach and deliver impact.",
    category: "Partners and suppliers",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "We work with partners to extend our reach and deliver more impact. Our partner page explains the programme and how to get involved.",
        ],
      },
    ],
    related: ["finding-and-responding-to-tenders"],
  },
  {
    slug: "applying-for-a-role",
    title: "Applying for a role",
    summary:
      "How to find open roles and send an application to Growthpad.",
    category: "Careers",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Open roles",
        paragraphs: [
          "Open roles are listed on our careers page. Each listing includes a description of the role and how to apply.",
        ],
      },
      {
        heading: "No suitable role listed?",
        paragraphs: [
          "You can still send a general application through the careers page. We keep strong profiles in mind as new roles open.",
        ],
      },
    ],
    related: ["how-to-start-a-project"],
  },
  {
    slug: "strategic-communication",
    title: "Strategic communication, demand generation and adoption",
    summary:
      "How we help organisations launch products, grow participation and strengthen reputation.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "Growthpad helps organisations launch products, increase programme participation and strengthen institutional reputation. Audience insight, narrative, creative, media, stakeholder engagement and measurement are coordinated around a defined behaviour or decision.",
        ],
      },
      {
        heading: "Typical work",
        bullets: [
          "Audience insight and segmentation",
          "Communication and adoption strategies",
          "Narrative and message development",
          "Demand-generation campaigns",
          "Creative and content development",
          "Media and influencer coordination",
          "Stakeholder engagement and reputation communication",
          "Campaign measurement and improvement",
        ],
      },
      {
        paragraphs: [
          "For regulated or sensitive work, we also build in approval workflows, referral journeys, privacy safeguards and responsible measurement.",
        ],
      },
    ],
    related: ["performance-marketing", "practice-areas-overview"],
  },
  {
    slug: "performance-marketing",
    title: "Performance marketing",
    summary:
      "Digital media planning, buying and optimisation aimed at measurable business results.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "We help medium to large organisations get the most from digital media. Our teams plan, buy and optimise campaigns across digital channels, social media and influencers, with a focus on results you can measure.",
        ],
      },
      {
        heading: "Typical work",
        bullets: [
          "Digital media planning and buying",
          "Social media and digital channel campaigns",
          "Influencer partnerships",
          "Campaign optimisation and reporting",
        ],
      },
    ],
    related: ["strategic-communication", "practice-areas-overview"],
  },
  {
    slug: "pan-african-communication",
    title: "Pan-African communication",
    summary:
      "Coordinated communication across many African markets through a trusted local network.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "Growthpad is a founding member of the Pan African Agency Network (PAAN). PAAN is an alliance of over 200 firms in at least 23 African countries.",
          "Through PAAN, clients get local expertise and coordinated work across many markets. They do not need to find and manage a separate partner in each country.",
        ],
      },
    ],
    related: ["strategic-communication", "partnership-opportunities"],
  },
  {
    slug: "event-management",
    title: "Event management",
    summary:
      "Planning and delivery for summits, workshops, expos and conferences.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "We design and curate corporate events for summits, workshops, expos and conferences. Our work covers logistics, design, audiovisual production, event management, vendor contracting, multimedia, and marketing and communication. Technology sits at the heart of how we run events.",
        ],
      },
      {
        heading: "Typical work",
        bullets: [
          "Event concept and design",
          "Logistics and vendor contracting",
          "Audiovisual and multimedia production",
          "Event marketing and communication",
        ],
      },
    ],
    related: ["practice-areas-overview", "how-to-start-a-project"],
  },
  {
    slug: "mel-system-development",
    title: "MEL system development",
    summary:
      "Designing monitoring, evaluation and learning systems for programmes and organisations.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "We design digital monitoring, evaluation, learning and adaptation (MELA) systems. These connect field data, reporting and dashboards so that management decisions are based on evidence and programmes can adapt as they run.",
        ],
      },
      {
        heading: "Typical work",
        bullets: [
          "Digital MEL and MELA architecture",
          "Field-data and reporting systems",
          "Dashboards and decision tools",
          "Learning loops and programme adaptation",
        ],
      },
    ],
    related: ["learning-management-systems", "practice-areas-overview"],
  },
  {
    slug: "learning-management-systems",
    title: "Learning management systems",
    summary:
      "Learning platforms, multimedia and pedagogy that train teams and track outcomes.",
    category: "Our services",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "Our learning management offering combines our learning management system (LMS), multimedia production, artificial intelligence and pedagogy. Together these help organisations train their teams and monitor the outcomes of learning.",
        ],
      },
      {
        heading: "Typical work",
        bullets: [
          "Learning needs analysis",
          "Instructional and course design",
          "E-learning production",
          "Learning management system set-up and support",
          "Learning progress and outcome reporting",
        ],
      },
    ],
    related: ["training-programmes", "mel-system-development"],
  },
];

export function getArticle(slug: string) {
  return knowledgeBaseArticles.find((article) => article.slug === slug);
}
