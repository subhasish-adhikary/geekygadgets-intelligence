import { describe, it, expect } from "vitest";
import { z } from "zod";

describe("Scaffold Smoke & Validation Test", () => {
  const ProductSchema = z.object({
    id: z.string(),
    name: z.string().min(1),
    category: z.string(),
    status: z.enum(["draft", "in_review", "published", "archived"]),
  });

  it("validates a well-formed product record using Zod", () => {
    const raw = {
      id: "prod-1",
      name: "HubSpot CRM",
      category: "crm",
      status: "published",
    };

    const parsed = ProductSchema.safeParse(raw);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.name).toBe("HubSpot CRM");
      expect(parsed.data.status).toBe("published");
    }
  });

  it("rejects an invalid product record with incorrect enum value", () => {
    const invalid = {
      id: "prod-2",
      name: "Test Tool",
      category: "crm",
      status: "invalid_status",
    };

    const parsed = ProductSchema.safeParse(invalid);
    expect(parsed.success).toBe(false);
  });
});

