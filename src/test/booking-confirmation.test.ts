import { beforeEach, expect, it } from "vitest";
import { clearBookingConfirmation, readBookingConfirmation, saveBookingConfirmation } from "@/lib/booking-confirmation";

beforeEach(() => sessionStorage.clear());

it("reads and clears only the matching pending confirmation", () => {
  saveBookingConfirmation(" RES-1 ");
  expect(readBookingConfirmation()?.code).toBe("RES-1");
  clearBookingConfirmation("RES-OTHER");
  expect(readBookingConfirmation()?.code).toBe("RES-1");
  clearBookingConfirmation("RES-1");
  expect(readBookingConfirmation()).toBeNull();
});

it("rejects malformed or expired confirmations", () => {
  sessionStorage.setItem("eap_booking_confirmation", JSON.stringify({ code: "", confirmedAt: Date.now() }));
  expect(readBookingConfirmation()).toBeNull();
  sessionStorage.setItem("eap_booking_confirmation", JSON.stringify({ code: "RES-OLD", confirmedAt: Date.now() - 3 * 60 * 60 * 1000 }));
  expect(readBookingConfirmation()).toBeNull();
});
