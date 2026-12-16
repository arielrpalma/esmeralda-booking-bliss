const STORAGE_KEY = "eap_booking_confirmation";
const MAX_AGE_MS = 2 * 60 * 60 * 1000;

export type BookingConfirmation = {
  code: string;
  confirmedAt: number;
};

export function saveBookingConfirmation(code: string): BookingConfirmation {
  const confirmation = { code: code.trim(), confirmedAt: Date.now() };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(confirmation));
  return confirmation;
}

export function readBookingConfirmation(): BookingConfirmation | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
    if (
      typeof value?.code !== "string" ||
      !value.code.trim() ||
      typeof value?.confirmedAt !== "number" ||
      Date.now() - value.confirmedAt > MAX_AGE_MS
    ) return null;
    return { code: value.code, confirmedAt: value.confirmedAt };
  } catch {
    return null;
  }
}

export function clearBookingConfirmation(code: string): void {
  if (readBookingConfirmation()?.code === code) sessionStorage.removeItem(STORAGE_KEY);
}
