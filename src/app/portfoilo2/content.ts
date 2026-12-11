export const foundationFeatures = [
  {
    title: "Centralized Knowledge",
    description:
      "Bring all your disparate assets, guidelines, and strategic documents into one cohesive, searchable environment.",
  },
  {
    title: "Contextual Intelligence",
    description:
      "Our AI understands the nuances of your brand, providing contextual recommendations and surfacing relevant assets.",
  },
  {
    title: "Seamless Distribution",
    description:
      "Ensure every team member and external partner has access to the latest, approved brand materials instantly.",
  },
];

export const teams = ["Strategy", "Marketing", "Design", "Sales"] as const;
export type Team = (typeof teams)[number];
type TeamCard = { title: string; description: string; artwork: string };
export const teamCards: Record<Team, TeamCard[]> = {
  Strategy: [
    {
      title: "Campaign Briefs",
      description: "Generate comprehensive briefs aligned with brand strategy.",
      artwork: "campaign",
    },
    {
      title: "Social Assets",
      description: "Ensure visual consistency across all channels.",
      artwork: "social",
    },
    {
      title: "Sales Decks",
      description: "Empower reps with up-to-date, on-brand messaging.",
      artwork: "sales",
    },
    {
      title: "Voice Guidelines",
      description: "Codify your brand's unique voice and terminology.",
      artwork: "voice",
    },
  ],
  Marketing: [
    {
      title: "Campaign Planning",
      description: "Connect every campaign to a clear, shared brand strategy.",
      artwork: "campaign",
    },
    {
      title: "Social Content",
      description: "Turn one idea into a consistent story across channels.",
      artwork: "social",
    },
    {
      title: "Launch Kits",
      description: "Bring your next product launch together in one place.",
      artwork: "sales",
    },
    {
      title: "Brand Messaging",
      description: "Keep every message unmistakably yours.",
      artwork: "voice",
    },
  ],
  Design: [
    {
      title: "Creative Direction",
      description: "Start every project with a shared creative foundation.",
      artwork: "campaign",
    },
    {
      title: "Asset Libraries",
      description: "Find the right visual, right when you need it.",
      artwork: "social",
    },
    {
      title: "Design Systems",
      description: "Create a consistent visual language for every touchpoint.",
      artwork: "sales",
    },
    {
      title: "Creative Reviews",
      description: "Keep feedback, context, and approved assets together.",
      artwork: "voice",
    },
  ],
  Sales: [
    {
      title: "Pitch Narratives",
      description: "Tell a compelling story with approved brand messaging.",
      artwork: "campaign",
    },
    {
      title: "Customer Stories",
      description: "Bring the right proof to every conversation.",
      artwork: "social",
    },
    {
      title: "Presentation Decks",
      description: "Build your next pitch from current, approved materials.",
      artwork: "sales",
    },
    {
      title: "Product Messaging",
      description: "Give every team member a clear, confident voice.",
      artwork: "voice",
    },
  ],
};
