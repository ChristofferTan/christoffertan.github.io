/**
 * Ask topics: answers I wrote myself. Nothing here is generated at runtime.
 *
 * Writing style: short sentences, plain words, first person. Lead with the answer.
 * Put extra detail in `details` (collapsed by default), one short paragraph each.
 *
 * id          stable slug; the page lives at /ask/<id>/
 * question    representative question (suggestion chips and shared pages)
 * summary     the answer, ideally 2–4 short sentences
 * opening     optional line shown above an interactive demo
 * demo        "negotiation" | "kitchen" | "scouting"
 * block       a list rendered from other content modules:
 *             "work" | "projects" | "earlier" | "experience" | "education" | "skills" | "contact" | "places" | "years" | "resume"
 * details     "More" toggles [{ title, body: [paragraphs], facet? }]
 * facets      short follow-up answers: role | testing | memory
 * followUps   other topics to suggest next. Same-topic facets are already on the page (details + memory link),
 *             so they are reached by typing ("how did you test it?"), not by chips.
 * memory      Rewind memory id (two-way link)
 * match       phrases (strong, entity-like), generic phrases and weighted terms for the local matcher
 */
export const topics = [
  {
    id: "intro",
    title: "The short version",
    question: "Give me the 30-second intro.",
    summary: [
      "I’m Christoffer, from Palembang, Indonesia.",
      "I studied computer science and data science at the University of Toronto. Now I’m doing a Master of Business Analytics at MIT Sloan.",
      "I like building things people can actually use, mostly with data and AI.",
    ],
    followUps: ["work", "journey", "outside-work"],
    match: {
      phrases: ["30 second", "thirty second", "who are you", "about you", "about yourself", "introduce yourself", "intro", "introduction", "tell me about you", "elevator pitch", "tldr", "summary"],
      terms: { christoffer: 2, chris: 2, yourself: 3, background: 2, bio: 3 },
    },
  },
  {
    id: "work",
    title: "What I’ve worked on",
    question: "What have you worked on?",
    summary: ["Here are the main ones. Tap any of them for the story."],
    block: "work",
    followUps: ["scout", "gordian", "experience"],
    match: {
      phrases: ["what have you worked on", "what have you built", "what have you made", "portfolio"],
      generic: ["worked on", "work on", "your work"],
      terms: { work: 2, built: 1, build: 1, highlight: 2, recent: 1 },
    },
  },
  {
    id: "scout",
    title: "I taught an AI to bargain",
    kicker: "Scout · MIT hackathon · Dec 2026",
    question: "Can I negotiate against your agent?",
    illustration: "standing-desk",
    opening: "My bot is selling a standing desk for $350. You’ve got three rounds to haggle. How low can you get it?",
    demo: "negotiation",
    summary: [
      "That seller is a tiny, flipped-around version of Scout, the agent my team built at MIT’s deep learning hackathon. The real one haggles for the buyer. We came second out of 30 teams.",
      "Buying secondhand furniture is mostly scrolling and haggling. Scout does both: it finds listings, ranks them for the buyer, and bargains with sellers in a practice marketplace. I worked on the bargaining.",
      "Once an agent can spend money, the hard question is when it should stop pushing and take the deal.",
    ],
    details: [
      {
        title: "My part",
        facet: "role",
        body: ["I helped build the negotiation tools, the things Scout reaches for while it’s going back and forth with a seller. Finding and ranking listings was the rest of the team’s work."],
      },
      {
        title: "How we tested it",
        facet: "testing",
        body: ["A bargaining agent is only useful if it’s hard to fool, so we tried to fool it first. We red-teamed it on purpose and wrote test cases for the awkward situations a real seller might throw at it."],
      },
      {
        title: "About the seller above",
        body: ["It’s a simple stand-in I wrote for this page so you can get a feel for it. It follows fixed rules: it takes any offer of $250 or more, never goes below $200, and gives up after three rounds. It isn’t the real agent."],
      },
    ],
    tools: ["Python"],
    links: [{ label: "Try the original demo", href: "https://relist-agent.vercel.app/" }],
    memory: "scout-hackathon",
    facets: {
      role: {
        question: "What did you personally do?",
        text: ["I helped build the negotiation tools, the things Scout reaches for while it’s going back and forth with a seller. The rest of the agent was a team effort."],
      },
      testing: {
        question: "How did you test it?",
        text: ["A bargaining agent is only useful if it’s hard to fool, so we tried to fool it first: red-teaming on purpose, plus test cases for the awkward situations."],
      },
      memory: { question: "Show me the memory", text: ["It’s the last thing that happened in my 2026."] },
    },
    followUps: ["gordian", "hockey-research", "projects"],
    match: {
      phrases: ["scout", "relist", "negotiate", "negotiation", "bargain", "haggle", "your agent", "ai agent", "standing desk", "deep learning hackathon", "mit hackathon", "hackathon", "secondhand", "second hand", "furniture", "marketplace"],
      terms: { agent: 3, sell: 2, seller: 2, buyer: 2, desk: 2, offer: 2, price: 1, hackathon: 3, deal: 2 },
    },
  },
  {
    id: "gordian",
    title: "The $1,500 dishwasher",
    kicker: "MIT Sloan × Gordian · Fall 2026",
    question: "What might be missing from a construction estimate?",
    illustration: "dishwasher",
    opening: "A kitchen job is priced at $4,000 and should cost $3,000 to build. Something it needs isn’t on the estimate. Can you spot it?",
    demo: "kitchen",
    summary: [
      "Estimates are long, and it only takes one forgotten item to turn a profitable job into a loss. That’s the problem my Analytics Lab team at MIT Sloan worked on with Gordian this fall.",
      "We built a model that reads an estimate and points out what might be missing, like a second pair of eyes for the estimator. We projected it could help catch about $90M in missed costs a year. That’s an estimate, not money already saved.",
    ],
    details: [
      {
        title: "How it works",
        body: ["It doesn’t try to rewrite the estimate. It does one thing: it ranks the items that aren’t there by how likely they are to be missing. Under the hood it’s a gradient-boosted ranker. The estimator only has to glance at the top of the list."],
      },
      {
        title: "How we tested it",
        facet: "testing",
        body: ["We couldn’t wait years to see what it saves, so we tested the part we could: can it find things? We hid one line from an estimate and checked whether the model put it back in its top 10. That shows it can find things. It doesn’t prove savings."],
      },
      {
        title: "My part",
        facet: "role",
        body: ["I was one of the team, working in Python. Every week we walked Gordian’s Senior Director of Estimating Products and Principal Product Manager through where we’d got to. We finished with a prototype."],
      },
    ],
    tools: ["Python", "Git"],
    memory: "gordian-analytics-lab",
    facets: {
      role: {
        question: "What was your part?",
        text: ["I was one of the team, working in Python. Every week we walked Gordian’s estimating leads through where we’d got to, and we finished with a prototype."],
      },
      testing: {
        question: "How did you test it?",
        text: ["We hid one line from an estimate and checked whether the model put it back in its top 10. That tells you it can find things. It doesn’t prove savings."],
      },
      memory: { question: "Show me the memory", text: ["This was my first semester in Cambridge."] },
    },
    followUps: ["hockey-research", "scout", "discount-policy"],
    match: {
      phrases: ["gordian", "analytics lab", "construction", "dishwasher", "missing item", "missing items", "estimate", "estimating", "contractor", "kitchen", "omitted cost", "90m", "recommendation system"],
      terms: { ranker: 3, recommend: 2, missing: 2, cost: 1, sponsor: 2, materials: 2, equipment: 2 },
    },
  },
  {
    id: "hockey-research",
    title: "What do hockey scouts see?",
    kicker: "U of T research · 2025–2026",
    question: "What do hockey scouts look for?",
    illustration: "hockey-puck",
    opening: "Here’s a made-up line from a scouting report. Tap a phrase to see what kind of trait it describes.",
    demo: "scouting",
    summary: [
      "Scouts mostly describe players in words, not numbers. With Professor Yang Xu and sport scientists at U of T, we studied that language: what scouts notice, and how they put it.",
      "Reading 839 reports by hand doesn’t scale, so I built a pipeline that uses an LLM to pull out the traits and judgments. That let us see how the language shifts over time and from one position to another.",
    ],
    details: [
      {
        title: "How accurate is it?",
        facet: "testing",
        body: ["Before trusting any of it, we checked the pipeline against the sport scientists’ own labels. They matched 83% of the time. That’s about labeling text well, not predicting who makes it in the NHL."],
      },
      {
        title: "Where the paper is",
        body: ["I’m the first author. We submitted it to the Journal of Sports Sciences in May 2026, and it’s under review (as of December 2026)."],
      },
    ],
    tools: ["Python", "LLMs"],
    memory: "uoft-life-2025",
    facets: {
      role: {
        question: "What did you personally build?",
        text: ["I built the LLM pipeline that reads the 839 scouting reports and pulls out traits and judgments. I’m also the first author on the paper, which is under review."],
      },
      testing: {
        question: "How did you check the labels?",
        text: ["Before trusting it, we compared the pipeline’s labels with the sport scientists’. They matched 83% of the time. That’s about labeling, not predicting careers."],
      },
      memory: { question: "Show me the memory", text: ["This started in 2025."] },
    },
    followUps: ["teaching", "gordian", "education"],
    match: {
      phrases: ["hockey", "nhl", "scouting report", "scouting reports", "hockey scout", "sport scientist", "sports science", "journal of sports sciences", "yang xu", "research assistant", "your research", "83"],
      terms: { scouts: 3, research: 3, paper: 2, manuscript: 3, llm: 2, annotation: 2, trait: 2, publication: 2 },
    },
  },
  {
    id: "rbc",
    title: "A summer at RBC",
    kicker: "Royal Bank of Canada · Summer 2025",
    question: "What did you do at RBC?",
    illustration: "skyline",
    summary: [
      "In summer 2025 I was a data science intern at RBC in Toronto.",
      "IT compliance checks meant a lot of manual review. I used NLP to automate part of one: it flags unauthorized assets, and it cut that review time by about 73%.",
      "I also built a live dashboard, so 45 teams could see 1,550 asset risks in one place instead of chasing them down.",
    ],
    details: [
      {
        title: "Beyond the main project",
        body: ["I made IT risk visuals for the 2,400-person Tech Infrastructure group. And I was one of 10 interns, out of 75, picked to present recommendations to the SVP."],
      },
    ],
    tools: ["Python", "SQL"],
    memory: "rbc-internship",
    facets: { memory: { question: "Show me the memory", text: ["That was summer 2025."] } },
    followUps: ["bang-jamin", "hockey-research", "experience"],
    match: {
      phrases: ["rbc", "royal bank", "royal bank of canada", "compliance", "it risk", "bank"],
      terms: { banking: 3, dashboard: 2, nlp: 1, asset: 2, risk: 2, svp: 2 },
    },
  },
  {
    id: "bang-jamin",
    title: "Insurance, but faster",
    kicker: "Bang Jamin · Jakarta · Summer 2024",
    question: "What did you do in Jakarta?",
    illustration: "policy-document",
    summary: [
      "In summer 2024 I was back in Indonesia, interning as a software engineer at Bang Jamin in Jakarta.",
      "Issuing one insurance policy used to take two hours. I connected several insurers’ APIs, and it dropped to 15 minutes.",
      "I also built the platform 1,300 car dealers use to issue policies and handle claims. It’s the kind of software nobody notices when it works, which is the point.",
    ],
    details: [
      {
        title: "Day to day",
        body: ["I worked alongside the frontend and QA engineers. Most days meant fixing 2–5 bugs, mostly on the backend."],
      },
    ],
    tools: ["JavaScript", "TypeScript", "SQL", "REST APIs"],
    memory: "bang-jamin-internship",
    facets: { memory: { question: "Show me the memory", text: ["That was summer 2024."] } },
    followUps: ["rbc", "teaching", "experience"],
    match: {
      phrases: ["bang jamin", "bangjamin", "jakarta", "insurance", "insurer", "insurers", "auto dealer", "car dealer", "policy generation", "claims", "software engineer intern", "indonesia internship"],
      terms: { api: 2, backend: 2, dealer: 2, typescript: 1 },
    },
  },
  {
    id: "teaching",
    title: "Teaching tutorials",
    kicker: "U of T · 2024–2026",
    question: "Did you teach at U of T?",
    illustration: "chalkboard",
    summary: [
      "Yes. From 2024 to 2026 I was a teaching assistant at U of T, running tutorials on probability, statistics and data science in Python and R.",
      "Groups were 25 to 50 students. Explaining something to a room full of people is a good test of whether you really understand it.",
    ],
    memory: "uoft-life-2024",
    facets: { memory: { question: "Show me the memory", text: ["I started teaching in 2024."] } },
    followUps: ["education", "hockey-research", "experience"],
    match: {
      phrases: ["teaching assistant", "teach", "taught", "tutorial", "tutorials", " ta "],
      terms: { teach: 3, teaching: 3, student: 2, statistics: 2, probability: 2, tutor: 3 },
    },
  },
  {
    id: "discount-policy",
    title: "Who should get a discount?",
    kicker: "MIT machine learning project · 2026",
    question: "Who should get a discount?",
    illustration: "price-tag",
    summary: [
      "A software company was handing out discounts and tech support. But not every customer needs the same nudge, so who should get which?",
      "For an MIT machine learning project, we used optimal policy trees in Julia to decide. The nice thing about a tree is that you can read it: it says who gets what, and why.",
      "On past data, our plan’s estimated profit per customer was 31% higher than the original campaign’s.",
    ],
    details: [
      {
        title: "Fine print",
        body: ["That’s an estimate on historical data, not real revenue."],
      },
    ],
    tools: ["Julia"],
    followUps: ["texas-power", "skills", "projects"],
    match: {
      phrases: ["discount", "discounts", "policy tree", "policy trees", "optimal policy", "prescriptive", "technical support"],
      terms: { customer: 2, campaign: 2, profit: 2, julia: 1, machine: 1, learning: 1 },
    },
  },
  {
    id: "texas-power",
    title: "How would you power Texas?",
    kicker: "MIT optimization project · 2026",
    question: "How would you power Texas?",
    illustration: "power-line",
    summary: [
      "Texas runs its own power grid. For an MIT optimization project, we tried planning one week of it.",
      "Our model covers 8 zones, 679 generators and 177 batteries. It decides which plants run and when batteries charge, trying to keep both costs and emissions down without breaking the battery limits.",
    ],
    details: [
      {
        title: "The tricky part",
        body: ["Cheap power isn’t always clean power. And a battery charged on Monday changes what’s possible on Tuesday, so the model has to plan the whole week at once. We built it in Julia with Gurobi."],
      },
    ],
    tools: ["Julia", "Gurobi"],
    followUps: ["discount-policy", "skills", "projects"],
    match: {
      phrases: ["texas", "ercot", "power grid", "electricity", "energy", "battery", "batteries", "dispatch", "gurobi", "emissions"],
      terms: { optimization: 3, optimize: 3, generator: 2, grid: 2, power: 2 },
    },
  },
  {
    id: "projects",
    title: "Projects",
    question: "Show me all your projects.",
    summary: ["Everything in one place. The top five have stories, and you can play with some of them."],
    block: "projects",
    followUps: ["scout", "gordian", "earlier-work"],
    match: {
      phrases: ["all projects", "all your projects", "side project", "side projects", "project list", "list of projects"],
      generic: ["projects", "project"],
      terms: { project: 3, github: 1, demo: 1 },
    },
  },
  {
    id: "earlier-work",
    title: "Earlier work",
    question: "What did you build before MIT?",
    summary: ["Mostly projects from U of T. I’ve linked the code or report when it’s public."],
    block: "earlier",
    followUps: ["projects", "skills", "education"],
    match: {
      phrases: ["earlier work", "before mit", "older projects", "old projects", "coursework", "course project", "class project", "scriptorium", "a11ymoly", "accessibility", "meal planner", "meal master", "twitter", "lda", "topic model", "bike share", "bikeshare", "dr mario", "mips", "nba", "fertility", "food preference"],
      terms: { course: 2, undergrad: 2, school: 1 },
    },
  },
  {
    id: "experience",
    title: "Experience",
    question: "Where have you worked?",
    summary: ["Here’s where I’ve worked so far. Tap one for the story."],
    block: "experience",
    followUps: ["rbc", "bang-jamin", "gordian"],
    match: {
      phrases: ["where have you worked", "work experience", "worked at"],
      generic: ["experience", "internship", "jobs", "career", "employment"],
      terms: { intern: 3, job: 3, role: 2, company: 2, employer: 2 },
    },
  },
  {
    id: "education",
    title: "School",
    question: "Where did you study?",
    illustration: "tassel",
    summary: [
      "In 2022 I moved to Toronto to study computer science and data science at U of T, and those four years went by faster than I expected.",
      "Now I’m in Cambridge doing a Master of Business Analytics at MIT Sloan. It’s a long way from where I started, and some days I’m still a little surprised to be here.",
    ],
    block: "education",
    memory: "graduation",
    facets: { memory: { question: "Show me the memory", text: ["I graduated from U of T in June 2026."] } },
    followUps: ["journey", "teaching", "outside-work"],
    match: {
      phrases: ["mit sloan", "sloan", "university of toronto", "uoft", "u of t", "business analytics", "mban", "gpa", "grades", "degree", "courses", "coursekata", "data hackathon", "hackathon", "graduate", "graduation", "where did you study", "school", "university", "college", "student association", "indonesian student association", "head of events"],
      terms: { study: 3, studied: 3, master: 2, bachelor: 2, bsc: 3, class: 1, club: 2, mit: 1, hackathon: 3 },
    },
  },
  {
    id: "skills",
    title: "Tools I use",
    question: "What tools do you use?",
    summary: ["Python is home base. Most of my work is data and machine learning, but I like building the app around a model too, so people can actually use it."],
    block: "skills",
    followUps: ["projects", "languages", "texas-power"],
    match: {
      phrases: ["skills", "tech stack", "tools do you use", "programming languages", "what languages do you code", "python", "sql", "julia", "javascript", "typescript", "react", "tableau", "aws", "docker", "java", "c++"],
      terms: { skill: 3, tool: 2, stack: 2, framework: 2, code: 1, program: 2, library: 1 },
    },
  },
  {
    id: "languages",
    title: "Languages",
    question: "What languages do you speak?",
    summary: ["Indonesian is my first language. I also speak English and some basic Chinese."],
    followUps: ["skills", "journey", "outside-work"],
    match: {
      phrases: ["languages do you speak", "speak", "spoken language", "indonesian", "bahasa", "chinese", "mandarin", "english", "native language"],
      terms: { language: 2, fluent: 3 },
    },
  },
  {
    id: "journey",
    title: "Palembang to MIT",
    question: "How did you get from Palembang to MIT?",
    illustration: "boarding-pass",
    summary: [
      "I’m from Palembang, Indonesia. In 2022 I moved to Toronto to study at U of T.",
      "My summers took me to Jakarta for Bang Jamin, then to RBC in Toronto. I also taught tutorials and started research on hockey scouting.",
      "I graduated in June 2026 and started at MIT Sloan in Cambridge that same year.",
    ],
    block: "years",
    memory: "moving-to-toronto",
    facets: { memory: { question: "Show me the memory", text: ["It starts in 2022, with the move."] } },
    followUps: ["education", "outside-work", "rewind"],
    match: {
      phrases: ["palembang", "from palembang", "to mit", "get to mit", "your journey", "your story", "where are you from", "grow up", "grew up", "hometown", "moved to toronto", "move to toronto", "why toronto", "why mit", "indonesia"],
      terms: { journey: 3, path: 2, moved: 2, move: 2, origin: 2, from: 1 },
    },
  },
  {
    id: "outside-work",
    title: "Outside the laptop",
    question: "What do you do outside work?",
    summary: [
      "I like getting to know a city through its food.",
      "I play racquet sports like badminton and pickleball, and I’m an FC Barcelona fan.",
      "At MIT I’m in the Pickleball Club, the AI/ML Club and the Southeast Asia Society. At U of T I ran events for the Indonesian Student Association: 20 of them, for 250 members.",
    ],
    followUps: ["travel", "languages", "rewind"],
    match: {
      phrases: ["outside work", "outside the laptop", "free time", "spare time", "for fun", "hobby", "hobbies", "weekend", "weekends", "badminton", "pickleball", "racquet", "barcelona", "barca", "fc barcelona", "football", "soccer", "food", "eat", "favorite food", "restaurant", "sport", "sports"],
      terms: { fun: 2, hobby: 3, interest: 1, life: 1, enjoy: 2, club: 1 },
    },
  },
  {
    id: "travel",
    title: "Places",
    question: "Where have you travelled?",
    summary: ["Mostly trips with my family and friends. Here’s everywhere I’ve written about in Rewind, by country. Tap a city to see the memory."],
    block: "places",
    followUps: ["rewind", "journey", "outside-work"],
    match: {
      phrases: ["travel", "traveled", "where have you been", "places", "cities", "city", "countries", "trip", "trips", "visited", "where do you live", "where are you based", "based", "vacation", "holiday", "bali", "lombok", "gili", "united kingdom", "uk", "england", "london", "manchester", "liverpool", "edinburgh", "brighton", "birmingham", "europe", "switzerland", "netherlands", "mexico", "cancun", "new york", "orlando", "portland", "maine", "montreal", "banff", "vancouver", "ski", "skiing", "blue mountain"],
      terms: { travel: 4, place: 3, visit: 3, abroad: 2, live: 2 },
    },
  },
  {
    id: "rewind",
    title: "Rewind",
    question: "Show me Rewind.",
    summary: ["Rewind is my album, one page for every year since 2022. You don’t need to chat to look around."],
    block: "years",
    followUps: ["travel", "journey", "outside-work"],
    match: {
      phrases: ["rewind", "album", "photos", "photo", "memories", "memory", "year by year", "timeline"],
      terms: { year: 2, life: 1, personal: 2 },
    },
  },
  {
    id: "contact",
    title: "Say hi",
    question: "How can I reach you?",
    summary: ["Email is easiest: tanchris@mit.edu. I’m on GitHub and LinkedIn too."],
    block: "contact",
    followUps: ["resume", "intro", "work"],
    match: {
      phrases: ["contact", "reach you", "email", "e mail", "get in touch", "linkedin", "github", "hire you", "hiring", "message you", "connect"],
      terms: { reach: 3, mail: 2, social: 2, recruit: 2 },
    },
  },
  {
    id: "resume",
    title: "Résumé",
    question: "Can I see your résumé?",
    summary: ["Sure. It’s one page, as a PDF."],
    block: "resume",
    followUps: ["experience", "contact", "skills"],
    match: {
      phrases: ["resume", "cv", "curriculum vitae", "pdf"],
      terms: { download: 2 },
    },
  },
];

// Curated entry points (not visitor history).
export const suggestions = ["intro", "work", "scout", "journey", "outside-work"];
export const stories = ["scout", "gordian", "hockey-research", "journey"];
export const explore = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
export const fallbackOptions = ["intro", "work", "scout"];
