export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Software",
    href: "/software",
    description: "GTM software directory and synthetic demo profiles across six categories",
  },
  {
    label: "Compare",
    href: "/compare",
    description: "Compare pricing, integrations, and India suitability side by side",
  },
  {
    label: "Stack Builder",
    href: "/stack-builder",
    description: "Deterministic GTM stack audit and optimization roadmap builder",
  },
  {
    label: "Workflows",
    href: "/workflows",
    description: "Explore implementation blueprints, workflow stages, and failure recovery",
  },
  {
    label: "Research",
    href: "/research",
    description: "Planned GTM benchmarks and India-specific market studies (Phase 6)",
  },
];

