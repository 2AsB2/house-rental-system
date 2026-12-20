import { describe, expect, it } from "vitest";
import { layoutRow } from "./row";

const h = (slug: string) => ({ slug });
const shape = (slots: ReturnType<typeof layoutRow<{ slug: string }>>) =>
  slots.map((s) => (s.kind === "parking" ? "P" : `${s.no}:${s.house.slug}`));

describe("layoutRow", () => {
  it("follows the ground order with parking in between", () => {
    const slots = layoutRow([h("c"), h("a"), h("b"), h("d")], ["a", "b", "parking", "c", "d"]);
    expect(shape(slots)).toEqual(["1:a", "2:b", "P", "3:c", "4:d"]);
  });

  it("skips missing houses and appends unlisted ones", () => {
    const slots = layoutRow([h("a"), h("new")], ["a", "gone", "parking"]);
    expect(shape(slots)).toEqual(["1:a", "P", "2:new"]);
  });
});
