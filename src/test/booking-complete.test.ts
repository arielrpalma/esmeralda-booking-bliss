import { beforeEach, expect, it, vi } from "vitest";
import { trackBookingComplete } from "@/lib/analytics";
import { reportBookingConversion } from "@/lib/google-ads";

vi.mock("@/lib/google-ads", () => ({ reportBookingConversion: vi.fn() }));
const report = vi.mocked(reportBookingConversion);

beforeEach(() => {
  sessionStorage.clear();
  window.dataLayer = [];
  window.fbq = vi.fn();
  report.mockReset();
});

it("does not record a booking while advertising permission is unavailable", async () => {
  report.mockResolvedValue(false);
  await expect(trackBookingComplete("RES-BLOCKED")).resolves.toBe(false);
  expect(window.dataLayer.filter((item) => (item as { event?: string }).event === "booking_complete")).toHaveLength(0);
  expect(sessionStorage.getItem("eap_booking_complete_codes")).toBeNull();
});

it("records each confirmed booking once and keeps its reference out of events", async () => {
  report.mockResolvedValue(true);
  await expect(trackBookingComplete("RES-A")).resolves.toBe(true);
  await expect(trackBookingComplete("RES-A")).resolves.toBe(true);
  await expect(trackBookingComplete("RES-B")).resolves.toBe(true);

  const events = window.dataLayer.filter((item) => (item as { event?: string }).event === "booking_complete");
  expect(events).toHaveLength(2);
  expect(JSON.stringify(events)).not.toContain("RES-A");
  expect(JSON.stringify(events)).not.toContain("RES-B");
  expect(report).toHaveBeenCalledTimes(2);
});
