// Package prices for international patients, in US dollars (2026, per patient).
// `t` is the plain name shown to patients; keep it free of jargon such as "unilateral".
export type Joint = "Knee" | "Hip";
export type Price = { joint: Joint; both: boolean; robotic: boolean; t: string; usd: number };

export const prices: readonly Price[] = [
  { joint: "Knee", both: false, robotic: false, t: "One knee replacement", usd: 4000 },
  { joint: "Knee", both: true, robotic: false, t: "Both knees replaced", usd: 6000 },
  { joint: "Knee", both: false, robotic: true, t: "One knee replacement, robotic-assisted", usd: 4500 },
  { joint: "Knee", both: true, robotic: true, t: "Both knees replaced, robotic-assisted", usd: 6800 },
  { joint: "Hip", both: false, robotic: false, t: "One hip replacement", usd: 5200 },
  { joint: "Hip", both: true, robotic: false, t: "Both hips replaced", usd: 8500 },
  { joint: "Hip", both: false, robotic: true, t: "One hip replacement, robotic-assisted", usd: 5700 },
  { joint: "Hip", both: true, robotic: true, t: "Both hips replaced, robotic-assisted", usd: 9500 },
];

export const findPrice = (joint: Joint, both: boolean, robotic: boolean) =>
  prices.find((p) => p.joint === joint && p.both === both && p.robotic === robotic)!;

export const usd = (n: number) => `USD ${n.toLocaleString("en-US")}`;

// What the package covers. Taken only from what the clinic already publishes:
// "the planned operation and hospital stay", details confirmed in the written estimate,
// and flights, visas, hotel and food outside the package.
// CONFIRM with Dr. Anand's team before adding anything to `included`.
export const inclusions = {
  included: [
    "Your planned operation, done by Dr. Sumit Anand",
    "Your planned hospital stay after surgery",
    "A written estimate in US dollars before you book travel",
  ],
  confirmed: [
    "Room type and number of nights in hospital",
    "The implant: make and type",
    "Tests before surgery, including the physician check",
    "Medicines and physiotherapy in hospital",
    "How extra nights or extra treatment are charged",
  ],
  excluded: [
    "Flights and visa fees",
    "Hotel or apartment after you leave hospital",
    "Food and day-to-day costs during your stay",
  ],
};

// Flight routes drawn on the globe (labels are countries patients may travel from).
export const intlRoutes: { label: string; from: [number, number] }[] = [
  { label: "USA", from: [-74.0, 40.7] },
  { label: "United Kingdom", from: [-0.13, 51.5] },
  { label: "Uzbekistan", from: [69.24, 41.3] },
];
