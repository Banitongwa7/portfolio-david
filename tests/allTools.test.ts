import { describe, expect, it } from "vitest";
import AllTools from "@/data/AllTools";

const repeated = (values: string[]) => values.filter((value, i) => values.indexOf(value) !== i);

// Search results cut titles at about 60 characters and descriptions at about
// 155; much shorter ones waste the room.
describe("search titles and descriptions of the tools", () => {
  it.each(AllTools)("$name fits in a search result", ({ seo }) => {
    expect(seo.title.length).toBeGreaterThanOrEqual(40);
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.description.length).toBeGreaterThanOrEqual(110);
    expect(seo.description.length).toBeLessThanOrEqual(155);
  });

  it("are different for every tool", () => {
    expect(repeated(AllTools.map(({ seo }) => seo.title))).toEqual([]);
    expect(repeated(AllTools.map(({ seo }) => seo.description))).toEqual([]);
  });
});
