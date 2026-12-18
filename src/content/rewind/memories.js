/**
 * Rewind memories. Add an object here to publish a memory; years appear automatically.
 *
 * Required: id (stable, used as the #anchor and as the photo folder name), year, title, caption,
 *           places (ids from places.js).
 * Optional:
 *   month (1–12) or season ("spring" | "summer" | "fall" | "winter"); otherwise shown as the year.
 *   order        sort hint inside a year when no month/season is known (acts like a month number)
 *   place        display label (defaults to the place names)
 *   card         short label for the postcard shown when there's no photo or drawing (defaults to the first place)
 *   illustration id from src/content/illustrations.js
 *   galleryOnly  true: hide this memory until it has photos
 *   story        a longer personal paragraph (string or array of strings)
 *   relatedStory an Ask topic id; the memory links to /ask/<id>/ and that page links back
 *   song         { title, artist, href }
 *   highlight    a boxed side note inside the memory: { title, text, period?, illustration? };
 *                its drawing sketches itself in when the box scrolls into view
 *
 * Photos are not listed here. Put them in photos-inbox/<memory id>/ and run `npm run photos`:
 * that strips location data, resizes them and writes src/content/rewind/photos.js.
 */
export const memories = [
  // 2022
  {
    id: "high-school-graduation",
    year: 2022,
    month: 6,
    places: ["palembang"],
    title: "High school graduation",
    caption: "My last day with my high school class, caps in the air. Two months later I was on a plane to Toronto.",
  },
  {
    id: "bali-with-family",
    year: 2022,
    month: 7,
    places: ["bali"],
    title: "Bali with my family",
    caption: "One last trip with my family before I moved to the other side of the world.",
  },
  {
    id: "moving-to-toronto",
    year: 2022,
    month: 8,
    places: ["palembang", "toronto"],
    place: "Indonesia → Toronto",
    title: "Leaving Indonesia",
    caption: "Somewhere between home and Toronto, with the sun coming up on a new chapter.",
    illustration: "boarding-pass",
    relatedStory: "journey",
  },
  {
    id: "starting-uoft",
    year: 2022,
    season: "fall",
    places: ["toronto"],
    title: "Starting at U of T",
    caption: "A new city, new friends and a new degree: my first year at U of T, studying computer science and data science.",
    illustration: "notebook",
    relatedStory: "education",
  },

  // 2023
  {
    id: "uk-with-my-sisters",
    year: 2023,
    month: 1,
    places: ["manchester", "brighton", "birmingham", "edinburgh", "london"],
    card: "United Kingdom",
    title: "The UK with my sisters",
    caption: "Five cities with my sisters, from Manchester’s Chinatown to the Christmas angels over Regent Street. I even got a selfie at Old Trafford, Barça fan and all. We live on different continents, so time together like this counts.",
  },
  {
    id: "cs-and-data-science",
    year: 2023,
    season: "fall",
    places: ["toronto"],
    title: "Second year",
    caption: "Second year at U of T, and the year Toronto went from new city to home base. I got to see campus in every season: fall on front campus, snow on the ground, cherry blossoms outside Robarts, and nights out with friends in between.",
    relatedStory: "education",
  },
  {
    id: "first-ski-trip",
    year: 2023,
    month: 12,
    places: ["blue-mountain"],
    title: "My first ski trip",
    caption: "My first time on skis, at Blue Mountain in Ontario. Growing up in Indonesia, snow was never part of the plan. By December I was at the bottom of a busy ski hill with everyone else, under a big blue sky.",
  },

  // 2024
  {
    id: "uk-sisters-graduation",
    year: 2024,
    month: 6,
    places: ["manchester", "edinburgh", "london", "liverpool"],
    place: "United Kingdom",
    card: "United Kingdom",
    title: "Back to the UK",
    caption: "A year after our first trip, I was back in the UK, this time for my first sister’s graduation at the University of Manchester. The whole family showed up in batik, a little bit of Indonesia in Manchester. Afterwards we did another lap of the country: the castle in Edinburgh, Tower Bridge in London and, new this time, Anfield in Liverpool. Graduations are a good excuse to get everyone in one place, and I’ll take that excuse every time.",
  },
  {
    id: "bang-jamin-internship",
    year: 2024,
    season: "summer",
    places: ["jakarta"],
    title: "A summer of insurance APIs",
    caption: "Back home in Indonesia for the summer, writing code that cut insurance policy processing from two hours to 15 minutes.",
    illustration: "policy-document",
    relatedStory: "bang-jamin",
  },
  {
    id: "lombok-and-gili",
    year: 2024,
    month: 8,
    places: ["lombok", "gili-trawangan"],
    title: "Lombok and Gili Trawangan",
    caption: "Island time with my family in Lombok and Gili Trawangan, between my internship and the new school year. Underwater, we swam right up to a sea turtle.",
  },
  {
    id: "uoft-life-2024",
    year: 2024,
    order: 9,
    places: ["toronto"],
    title: "U of T life",
    caption: "A big year at U of T: our team placed third at DataFest, and between lectures there was always time to cook with friends.",
    highlight: {
      title: "Teaching assistant",
      period: "2024–2026",
      text: "This was also the year I started as a TA, running probability, statistics and data science tutorials for groups of 25 to 50 students. Explaining something to a room is a good test of whether you really understand it.",
      illustration: "chalkboard",
    },
    illustration: "chalkboard",
    relatedStory: "teaching",
  },
  {
    id: "montreal",
    year: 2024,
    month: 12,
    places: ["montreal"],
    title: "Montreal",
    caption: "A December trip to Montreal, Canada’s other big city: the blue ceiling of Notre-Dame, the city from above, and a Chinese garden in the snow.",
  },

  // 2025
  {
    id: "manchester-and-europe",
    year: 2025,
    month: 6,
    places: ["manchester", "switzerland", "netherlands"],
    title: "Another graduation, then Europe",
    caption: "Two years, two graduations, and I made it to both. This time it was my second sister in Manchester, and yes, the family wore batik again. Afterwards we kept going through Switzerland and the Netherlands, from mountain lakes to windmills. Watching both of my sisters graduate, it hit me that my own was only a year away.",
  },
  {
    id: "rbc-internship",
    year: 2025,
    season: "summer",
    places: ["toronto"],
    title: "A summer at RBC",
    caption: "My summer at RBC in Toronto, automating IT compliance checks and building risk dashboards. Some of what I remember most happened away from my desk, though: a packed theatre for the T&O Global Town Hall, and T&O Summerfest, out in the sun with downtown towers all around. A bank that size runs on a huge amount of data, but it’s the people who make it feel like a place you belong.",
    illustration: "skyline",
    relatedStory: "rbc",
  },
  {
    id: "uoft-life-2025",
    year: 2025,
    order: 9,
    places: ["toronto"],
    title: "U of T life",
    caption: "Looking back, this was my last full year in Toronto. Most of what I’d keep from it wasn’t big or planned: a picnic in the park, the CN Tower from the waterfront, a Raptors game with friends. Funny how those are the moments that end up feeling like home.",
    highlight: {
      title: "Research",
      period: "2025–2026",
      text: "This was also the year I started research with Professor Yang Xu and sport scientists, looking at how NHL scouts describe players. I built an LLM pipeline to read 839 scouting reports, but most of the work wasn’t the model. It was checking it, comparing its labels with the sport scientists’ own before trusting anything. The paper, with me as first author, is now under review.",
      illustration: "hockey-puck",
    },
    illustration: "hockey-puck",
    relatedStory: "hockey-research",
  },
  {
    id: "cancun",
    year: 2025,
    month: 10,
    places: ["cancun"],
    title: "Cancún with friends",
    caption: "Cancún with friends in October: out on a catamaran, up close to the pyramid at Chichén Itzá, swimming in a cenote, and one very neon night out. A trip like this is only as good as the people you go with, and this group made it easy.",
  },
  {
    id: "new-york",
    year: 2025,
    month: 12,
    places: ["new-york"],
    title: "New York with friends",
    caption: "One last trip before my final semester at U of T. New York in December is cold, crowded and lit up everywhere, and we tried to see as much of it as we could, from Radio City to a Broadway show. A good way to close out the year before the last stretch.",
  },

  // 2026
  {
    id: "orlando",
    year: 2026,
    month: 2,
    places: ["orlando"],
    title: "Orlando with friends",
    caption: "A February trip to Orlando with friends, squeezed into my last few months at U of T. We spent it at the theme parks: the castle, a whole land of Minions, and a pharaoh who was happy to pose with us. Turns out you’re never too old for theme parks, especially with the right people.",
  },
  {
    id: "graduation",
    year: 2026,
    month: 6,
    places: ["toronto"],
    title: "Graduation",
    caption: "Four years after landing in Toronto, I graduated from U of T in Computer Science and Data Science. My family came all the way from Indonesia for it, and I got one last round of photos with the friends who made those four years what they were. Four years feel long while you’re in them, and short the moment they’re over.",
    illustration: "tassel",
    relatedStory: "education",
  },
  {
    id: "banff-and-vancouver",
    year: 2026,
    month: 7,
    places: ["banff", "vancouver"],
    title: "Banff and Vancouver",
    caption: "Our family graduation trip: Lake Louise, snowy peaks around Banff, then the waterfront in Vancouver. One last big look at Canada before I moved to the US, and a reminder of how much of this country I still hadn’t seen.",
  },
  {
    id: "moving-to-cambridge",
    year: 2026,
    month: 8,
    places: ["toronto", "cambridge"],
    place: "Toronto → Cambridge, MA",
    title: "Leaving Toronto",
    caption: "Four years in Toronto, packed up. Next stop: Cambridge, Massachusetts, and MIT.",
    illustration: "route",
    relatedStory: "journey",
  },
  {
    id: "around-mit",
    year: 2026,
    order: 8.5,
    places: ["cambridge"],
    place: "Cambridge, MA",
    title: "Starting at MIT",
    caption: "Orientation day at MIT, and suddenly I was the new kid again, this time starting the Master of Business Analytics at MIT Sloan. Then came the first semester: packed lecture halls, a fall hike, a few nights out, and the Great Dome in the background of it all. Somewhere in there, Cambridge started to feel less like a new city and more like mine.",
    relatedStory: "education",
  },
  {
    id: "portland-maine",
    year: 2026,
    month: 9,
    places: ["portland-maine"],
    place: "Portland, Maine",
    title: "Portland, Maine",
    caption: "A few weeks into life in Cambridge, a group of us headed up to Portland, Maine: the Old Port, the lighthouse on the coast, and a sunset by the water. New city, new friends, and somehow it already felt like we’d known each other longer than we had.",
  },
  {
    id: "gordian-analytics-lab",
    year: 2026,
    season: "fall",
    places: ["cambridge"],
    place: "Cambridge, MA",
    title: "The dishwasher problem",
    caption: "Our Analytics Lab team spent the fall with Gordian on a deceptively simple question: what’s missing from this estimate?",
    illustration: "dishwasher",
    relatedStory: "gordian",
  },
  {
    id: "scout-hackathon",
    year: 2026,
    month: 12,
    places: ["cambridge"],
    place: "Cambridge, MA",
    title: "Teaching an agent to bargain",
    caption: "At MIT’s deep learning hackathon, our team built an agent that haggles over secondhand furniture, and placed second out of 30.",
    illustration: "standing-desk",
    relatedStory: "scout",
  },
];
