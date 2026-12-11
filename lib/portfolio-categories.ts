// Portfolio categories, shown as folders on the portfolio page.
//
// `value` is what is stored in Sanity (the case-studies page filters on the
// first four, so they keep their original spelling). Projects without
// categories set in Sanity are sorted into folders by their tags instead.

export type PortfolioCategory = {
  value: string;
  label: string;
  group: "Development" | "Design";
  color: string;
  match: RegExp;
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    value: "Website",
    label: "Websites",
    group: "Development",
    color: "#65A30D",
    match: /\b(website|landing page|web design|web development)\b/i,
  },
  {
    value: "Mobile App",
    label: "Mobile Apps",
    group: "Development",
    color: "#0EA5E9",
    match: /\b(react native|mobile app)/i,
  },
  {
    value: "SaaS",
    label: "SaaS",
    group: "Development",
    color: "#8B5CF6",
    match: /\b(saas|business automation|dashboard)\b/i,
  },
  {
    value: "AI Integration",
    label: "AI",
    group: "Development",
    color: "#F97316",
    match: /\b(ai|openai|chatgpt|gpt|llm)\b/i,
  },
  {
    value: "Blockchain",
    label: "Blockchain",
    group: "Development",
    color: "#14B8A6",
    match: /\b(blockchain|web3|solana|nft|eth|ethereum|smart contract)/i,
  },
  {
    value: "E-commerce",
    label: "E-commerce",
    group: "Development",
    color: "#F43F5E",
    match: /\b(e-?commerce|online store|shop)\b/i,
  },
  {
    value: "UI/UX Design",
    label: "UI/UX Design",
    group: "Design",
    color: "#EC4899",
    match: /\b(figma|ui\/ux|ux & ui|ui design|ux design|prototyp)/i,
  },
];

export function categoriesFor(item: {
  categories?: string[] | null;
  tags?: string[] | null;
}): string[] {
  if (item.categories?.length) return item.categories;
  const tags = item.tags ?? [];
  return PORTFOLIO_CATEGORIES.filter((c) =>
    tags.some((t) => c.match.test(t.trim()))
  ).map((c) => c.value);
}
