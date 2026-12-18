// Places I've written about in Rewind. A memory can reference several (a move, or a trip through a few cities).
// `country` groups them on the route sketch and in the place index.
export const places = [
  // Indonesia
  { id: "palembang", name: "Palembang", region: "Indonesia", country: "Indonesia" },
  { id: "bali", name: "Bali", region: "Indonesia", country: "Indonesia" },
  { id: "jakarta", name: "Jakarta", region: "Indonesia", country: "Indonesia" },
  { id: "lombok", name: "Lombok", region: "Indonesia", country: "Indonesia" },
  { id: "gili-trawangan", name: "Gili Trawangan", region: "Lombok, Indonesia", country: "Indonesia" },
  // Canada
  { id: "toronto", name: "Toronto", region: "Ontario, Canada", country: "Canada" },
  { id: "blue-mountain", name: "Blue Mountain", region: "Ontario, Canada", country: "Canada" },
  { id: "montreal", name: "Montreal", region: "Quebec, Canada", country: "Canada" },
  { id: "banff", name: "Banff", region: "Alberta, Canada", country: "Canada" },
  { id: "vancouver", name: "Vancouver", region: "British Columbia, Canada", country: "Canada" },
  // United Kingdom
  { id: "manchester", name: "Manchester", region: "England, UK", country: "United Kingdom" },
  { id: "brighton", name: "Brighton", region: "England, UK", country: "United Kingdom" },
  { id: "birmingham", name: "Birmingham", region: "England, UK", country: "United Kingdom" },
  { id: "edinburgh", name: "Edinburgh", region: "Scotland, UK", country: "United Kingdom" },
  { id: "london", name: "London", region: "England, UK", country: "United Kingdom" },
  { id: "liverpool", name: "Liverpool", region: "England, UK", country: "United Kingdom" },
  // Elsewhere in Europe
  { id: "switzerland", name: "Switzerland", region: "Europe", country: "Switzerland" },
  { id: "netherlands", name: "Netherlands", region: "Europe", country: "Netherlands" },
  // The Americas
  { id: "cancun", name: "Cancún", region: "Mexico", country: "Mexico" },
  { id: "new-york", name: "New York", region: "New York, USA", country: "United States" },
  { id: "orlando", name: "Orlando", region: "Florida, USA", country: "United States" },
  { id: "cambridge", name: "Cambridge", region: "Massachusetts, USA", country: "United States" },
  { id: "portland-maine", name: "Portland", region: "Maine, USA", country: "United States" },
];

// Where I've lived, in order. Drawn as the "Life, so far." route on Rewind. (Trips aren't homes.)
export const homes = [
  { country: "Indonesia", flag: "id", place: "palembang", until: 2022 },
  { country: "Canada", flag: "ca", place: "toronto", from: 2022, until: 2026 },
  { country: "United States", flag: "us", place: "cambridge", from: 2026 },
];
