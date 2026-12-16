import { act, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import FloatingBookingBar from "@/components/FloatingBookingBar";

function PathProbe() {
  return <span data-testid="current-path">{useLocation().pathname}</span>;
}

function renderBookingBar() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<><FloatingBookingBar /><PathProbe /></>} />
        <Route path="/gracias" element={<PathProbe />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    disconnect() {}
  });
  if (!customElements.get("hotel-booking")) {
    customElements.define("hotel-booking", class extends HTMLElement {
      connectedCallback() {
        const root = this.attachShadow({ mode: "open" });
        const field = document.createElement("button");
        field.id = "fd";
        root.appendChild(field);
      }
    });
  }
});

afterEach(() => {
  sessionStorage.clear();
  vi.unstubAllGlobals();
});

it("opens the vendor date picker when a Motoviajeros booking CTA is activated", async () => {
  const { container, unmount } = renderBookingBar();
  const field = container.querySelector("hotel-booking")?.shadowRoot?.querySelector<HTMLElement>("#fd");
  if (!field) throw new Error("Vendor date field not mounted");
  const onClick = vi.fn();
  field.addEventListener("click", onClick);
  act(() => { window.dispatchEvent(new Event("motoviajeros:open-booking")); });
  await waitFor(() => expect(onClick).toHaveBeenCalledTimes(1));
  unmount();
  act(() => { window.dispatchEvent(new Event("motoviajeros:open-booking")); });
  await new Promise((resolve) => setTimeout(resolve, 10));
  expect(onClick).toHaveBeenCalledTimes(1);
});

it("opens the thank-you page only for a confirmation from the vendor frame", async () => {
  const { container } = renderBookingBar();
  const widget = container.querySelector("hotel-booking");
  const frame = document.createElement("iframe");
  widget?.shadowRoot?.appendChild(frame);
  const data = {
    type: "booking:confirmed",
    payload: {
      code: "RES-TEST-123",
      guest: { name: "Test Guest", email: "guest@example.com", phone: "123" },
      total: 123456,
    },
  };

  act(() => {
    window.dispatchEvent(new MessageEvent("message", { origin: "https://example.com", data, source: frame.contentWindow }));
  });
  expect(screen.getByTestId("current-path")).toHaveTextContent("/");
  expect(sessionStorage.getItem("eap_booking_confirmation")).toBeNull();

  act(() => {
    window.dispatchEvent(new MessageEvent("message", { origin: "https://app.multiapart.com", data, source: frame.contentWindow }));
  });
  await waitFor(() => expect(screen.getByTestId("current-path")).toHaveTextContent("/gracias"));
  const saved = sessionStorage.getItem("eap_booking_confirmation") ?? "";
  expect(saved).toContain("RES-TEST-123");
  expect(saved).not.toContain("guest@example.com");
  expect(saved).not.toContain("123456");
});
