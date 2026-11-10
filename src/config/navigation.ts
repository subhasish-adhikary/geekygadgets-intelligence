export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Software",
    href: "/software",
    description: "Planned product profiles across six core GTM categories (Phase 2)",
  },
  {
    label: "Compare",
    href: "/compare",
    description: "Planned side-by-side product evaluations (Phase 3)",
  },
  {
    label: "Stack Builder",
    href: "/stack-builder",
    description: "Planned deterministic GTM stack recommendations (Phase 4)",
  },
  {
    label: "Workflows",
    href: "/workflows",
    description: "Planned implementation blueprints and failure modes (Phase 5)",
  },
  {
    label: "Research",
    href: "/research",
    description: "Planned GTM benchmarks and India-specific market studies (Phase 6)",
  },
];

