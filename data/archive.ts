export interface ArchiveItem {
  id: string;
  year: string;
  title: string;
  category: string;
  source: string;
  image: string;
  description: string;
}

export const archiveItems: ArchiveItem[] = [
  {
    id: "1",
    year: "TO BE DOCUMENTED",
    title: "Interior gathering space",
    category: "PHOTOGRAPHS",
    source: "Reference image provided",
    image: "/images/interior.png",
    description:
      "A view of the indoor auditorium used for community gatherings, programmes and events.",
  },
  {
    id: "2",
    year: "TO BE DOCUMENTED",
    title: "Building signage",
    category: "PHOTOGRAPHS",
    source: "Reference image provided",
    image: "/images/sign.png",
    description:
      "Exterior signage of the Subarnabanik Samaj of Calcutta listing community services.",
  },
  {
    id: "3",
    year: "ARCHIVAL GAP",
    title: "Community records",
    category: "DOCUMENTS",
    source: "ARCHIVE PLACEHOLDER",
    image: "",
    description:
      "Historical documents, registers and records relating to the Samaj are yet to be digitised.",
  },
  {
    id: "4",
    year: "2026",
    title: "Abhijit Chakraborty Memorial Swiss Teams",
    category: "EVENTS",
    source: "West Bengal Bridge Association",
    image: "",
    description:
      "Bridge event organised by the West Bengal Bridge Association, hosted at the Samaj.",
  },
  {
    id: "5",
    year: "ARCHIVAL GAP",
    title: "Community portraits",
    category: "PEOPLE",
    source: "ARCHIVE PLACEHOLDER",
    image: "",
    description:
      "Photographs of community members, leaders and families to be collected and preserved.",
  },
  {
    id: "6",
    year: "ARCHIVAL GAP",
    title: "Event poster collection",
    category: "POSTERS",
    source: "ARCHIVE PLACEHOLDER",
    image: "",
    description:
      "Posters and invitations from past cultural and social events.",
  },
  {
    id: "7",
    year: "ARCHIVAL GAP",
    title: "Historical records",
    category: "HISTORICAL RECORDS",
    source: "ARCHIVE PLACEHOLDER",
    image: "",
    description:
      "Official records and minutes awaiting archival documentation.",
  },
  {
    id: "8",
    year: "ARCHIVAL GAP",
    title: "Community memories",
    category: "MEMORIES",
    source: "ARCHIVE PLACEHOLDER",
    image: "",
    description:
      "Stories, recollections and oral histories contributed by the community.",
  },
];
