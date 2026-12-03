import { expect, test } from "bun:test";
import { routeMeta } from "../../src/seo/routeMeta";

test("Guarida is excluded from search indexing and sitemap entries", () => {
  expect(routeMeta.find((route) => route.path === "/guarida")?.noindex).toBe(true);
  expect(routeMeta.filter((route) => !route.noindex).map((route) => route.path)).not.toContain("/guarida");
});