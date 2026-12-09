import { expect, test } from "bun:test";
import { routeMeta } from "../../src/seo/routeMeta";

test("Restaurantes retains link-only access without search or sitemap inclusion", () => {
  expect(routeMeta.find((route) => route.path === "/restaurantes")?.noindex).toBe(true);
  expect(routeMeta.filter((route) => !route.noindex).map((route) => route.path)).not.toContain("/restaurantes");
});
