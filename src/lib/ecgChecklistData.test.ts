import { describe, it, expect } from "vitest";
import { ecgChecklistItems, brugadaWellensComparison } from "./ecgChecklistData";

const itemIds = ecgChecklistItems.map((i) => i.id);

describe("brugadaWellensComparison", () => {
  it("maps each column to a real checklist item", () => {
    expect(brugadaWellensComparison.left.itemId).toBe("brugada_type_1");
    expect(brugadaWellensComparison.right.itemId).toBe("wellens_pattern");
    expect(itemIds).toContain(brugadaWellensComparison.left.itemId);
    expect(itemIds).toContain(brugadaWellensComparison.right.itemId);
  });

  it("lists the distinguishing leads for each pattern", () => {
    expect(brugadaWellensComparison.left.leads).toContain("V1");
    expect(brugadaWellensComparison.right.leads).toContain("V4");
  });

  it("fills every comparison row on both sides", () => {
    expect(brugadaWellensComparison.rows.length).toBeGreaterThan(5);
    brugadaWellensComparison.rows.forEach((row) => {
      expect(row.feature.trim().length).toBeGreaterThan(0);
      expect(row.left.trim().length).toBeGreaterThan(0);
      expect(row.right.trim().length).toBeGreaterThan(0);
    });
  });
});
