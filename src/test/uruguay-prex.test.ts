import { expect, it } from "vitest";
import { personas } from "@/content/personas";
import { faqs } from "@/components/FaqSection";

// Business rule: guests from Uruguay can pay in Uruguayan pesos through Prex,
// and the Ruta 9 landing must speak to travelers passing toward or back from
// the north of Argentina, Cuyo and Chile. These strings are the only place
// where that promise is made, so they are pinned here.

const ruta9 = personas.ruta9;
const ruta9Text = JSON.stringify(ruta9);

it("Ruta 9 landing offers Prex Uruguay as a payment option", () => {
  expect(ruta9Text).toContain("Prex Uruguay");
});

it("Ruta 9 landing addresses travelers from Uruguay and toward Cuyo, Chile and the north", () => {
  expect(ruta9.subtitle).toMatch(/Uruguay/);
  expect(ruta9.subtitle).toMatch(/Cuyo/);
  expect(ruta9.subtitle).toMatch(/Chile/);
  expect(ruta9.subtitle).toMatch(/norte argentino/);
});

it("home FAQ answers the Uruguayan peso payment question with Prex", () => {
  const prexFaq = faqs.find((f) => /pesos uruguayos/i.test(f.q));
  expect(prexFaq).toBeDefined();
  expect(prexFaq?.a).toContain("Prex Uruguay");
});
