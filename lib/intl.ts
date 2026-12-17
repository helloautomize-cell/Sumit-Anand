// Package prices for international patients, in US dollars.
export const prices = [
  { joint: "Knee", sides: "One knee", robotic: false, t: "Unilateral knee replacement", usd: 4000 },
  { joint: "Knee", sides: "Both knees", robotic: false, t: "Bilateral knee replacement", usd: 6000 },
  { joint: "Knee", sides: "One knee", robotic: true, t: "Unilateral robotic knee replacement", usd: 4500 },
  { joint: "Knee", sides: "Both knees", robotic: true, t: "Bilateral robotic knee replacement", usd: 6800 },
  { joint: "Hip", sides: "One hip", robotic: false, t: "Unilateral hip replacement", usd: 5200 },
  { joint: "Hip", sides: "Both hips", robotic: false, t: "Bilateral hip replacement", usd: 8500 },
  { joint: "Hip", sides: "One hip", robotic: true, t: "Unilateral robotic hip replacement", usd: 5700 },
  { joint: "Hip", sides: "Both hips", robotic: true, t: "Bilateral robotic hip replacement", usd: 9500 },
] as const;
