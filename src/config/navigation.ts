export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Software",
    href: "/software",
    description: "Sourced profiles across 6 core GTM categories",
  },
  {
    label: "Compare",
    href: "/compare",
    description: "Evidence-backed side-by-side product evaluations",
  },
  {
    label: "Stack Builder",
    href: "/stack-builder",
    description: "Deterministic, budget-aware GTM stack recommendations",
  },
  {
    label: "Workflows",
    href: "/workflows",
    description: "Practical implementation blueprints and failure modes",
  },
  {
    label: "Research",
    href: "/research",
    description: "Empirical GTM benchmarks and India-specific market studies",
  },
];

