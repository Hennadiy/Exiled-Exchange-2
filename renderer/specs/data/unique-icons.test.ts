import { beforeEach, describe, expect, it } from "vitest";
import { init, ITEM_BY_REF, ITEMS_ITERATOR } from "@/assets/data";
import type { BaseType } from "@/assets/data";
import { fillUniqueIcon } from "@/assets/data/unique-icons";
import { setupTests } from "@specs/vitest.setup";

describe("unique icons", () => {
  beforeEach(async () => {
    setupTests();
    await init("en");
  });

  it("every unique an unidentified Diamond can be has an icon", () => {
    const uniques = Array.from(ITEMS_ITERATOR('"Diamond"')).filter(
      (item) => item.unique?.base === "Diamond",
    );
    expect(uniques.map((item) => item.refName)).toContain(
      "Pale Sovereign's Demand",
    );
    for (const item of uniques) expect(item.icon).toMatch(/^https:.*\.png$/);
  });

  it("fills icons for lookups by name", () => {
    const [item] = ITEM_BY_REF("UNIQUE", "Duskblight")!;
    expect(item.icon).toMatch(/^https:.*\.png$/);
  });

  it("keeps the icon from the item data when there is one", () => {
    const item = {
      namespace: "UNIQUE",
      refName: "Pale Sovereign's Demand",
      unique: { base: "Diamond" },
      icon: "https://example.com/upstream.png",
    } as BaseType;
    expect(fillUniqueIcon(item).icon).toBe("https://example.com/upstream.png");
  });
});
