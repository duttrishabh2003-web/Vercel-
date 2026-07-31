export interface EventItem {
  title: string;
  date: string;
  organiser: string;
  purpose: string;
  venue: string;
}

export const events: EventItem[] = [
  {
    title: "Abhijit Chakraborty Memorial Swiss Teams",
    date: "4–5 July 2026",
    organiser: "West Bengal Bridge Association",
    purpose: "Memorial bridge tournament hosted in honour of Abhijit Chakraborty.",
    venue: "Subarnabanik Samaj of Calcutta",
  },
  {
    title: "West Bengal Bridge Association Interstate Trial 2026",
    date: "23–24 May 2026",
    organiser: "West Bengal Bridge Association",
    purpose: "Interstate trial competition in bridge.",
    venue: "Subarnabanik Samaj of Calcutta",
  },
];
