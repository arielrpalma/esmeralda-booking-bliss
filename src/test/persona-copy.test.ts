import { expect, it } from "vitest";
import { personaList } from "@/content/personas";

// Collect every guest-facing string of a landing, including SEO metadata.
const textOf = (value: unknown): string =>
  typeof value === "string"
    ? value
    : Array.isArray(value)
      ? value.map(textOf).join(" ")
      : value && typeof value === "object"
        ? Object.values(value).map(textOf).join(" ")
        : "";

it.each(personaList.map((p) => [p.slug, p] as const))("%s landing never calls the apart a hotel", (_slug, persona) => {
  expect(textOf(persona)).not.toMatch(/hotel/i);
});

it.each(personaList.map((p) => [p.slug, p] as const))("%s landing never promises an invoice before the payment clears", (_slug, persona) => {
  const visible = textOf({ ...persona, testimonials: persona.testimonials.filter((t) => t.verified) });
  expect(visible).not.toMatch(/factura[^.]*(en el momento|al toque|al instante)/i);
});
