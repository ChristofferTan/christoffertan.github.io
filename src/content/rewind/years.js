/**
 * Optional per-year cover and extras. A year with memories but no entry here still gets a page.
 * Every field except title/intro is optional and hidden when absent:
 *   cover: { illustration, style: "ticket" | "notebook" | "document" | "sketch" | "contact", photo? }
 *          photo: "<memory id>#<n>" uses that memory's nth photo (1 = the first) instead of the drawing,
 *          on the Rewind page and at the top of the year. Must be a memory from the same year.
 *   stats: [{ label, value }]       songs: [{ title, artist, href }]
 *   lessons: [string]               reflection: string
 *   postcards: [{ place, text }]    (place = id from places.js)
 */
export const years = {
  2022: {
    title: "Indonesia to Toronto",
    intro: "The year I said goodbye to home: high school ended, one last trip with my family, then a flight to Toronto.",
    cover: { illustration: "boarding-pass", style: "ticket", photo: "moving-to-toronto#1" },
  },
  2023: {
    title: "The UK and Toronto",
    intro: "Finding my feet: time with my sisters in the UK, a second year in Toronto, and my first time on skis.",
    cover: { illustration: "notebook", style: "notebook", photo: "cs-and-data-science#1" },
  },
  2024: {
    title: "The UK, Jakarta and Lombok",
    intro: "A year of firsts: my first sister’s graduation, a summer working back in Indonesia, and my first time teaching a room full of students.",
    cover: { illustration: "policy-document", style: "document", photo: "uk-sisters-graduation#2" },
  },
  2025: {
    title: "Europe, Toronto and beyond",
    intro: "My last full year in Toronto, and I tried to make it count: another graduation, a summer at RBC, the start of my research, and trips with friends.",
    cover: { illustration: "hockey-puck", style: "sketch", photo: "manchester-and-europe#2" },
  },
  2026: {
    title: "Toronto to Cambridge",
    intro: "Goodbyes and beginnings: graduating from U of T, one last look at Canada, and starting over in Cambridge.",
    cover: { illustration: "tassel", style: "contact", photo: "graduation#2" },
  },
};
