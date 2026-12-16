// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  stage: { n: "Musicals, plays, operas and ballets", count: 3648, min: 3, person: 0, f: ["Writer", "Composer"] },
  venue: { n: "Theatres and opera houses", count: 431, min: 10, person: 0, f: ["Located in", "Architect"] },
  company: { n: "Theatre and ballet companies", count: 47, min: 8, person: 0, f: ["Based in"] },
  playwright: { n: "Playwrights", count: 1899, min: 18, person: 1, f: ["Notable work", "Movement"] },
  actor: { n: "Stage actors", count: 3454, min: 22, person: 1, f: ["Notable work"] },
  singer: { n: "Opera singers", count: 352, min: 18, person: 1, f: ["Voice type"] },
  dancer: { n: "Ballet dancers and choreographers", count: 284, min: 15, person: 1, f: ["Notable work"] },
  director: { n: "Theatre directors", count: 876, min: 12, person: 1, f: ["Notable work"] }
};
