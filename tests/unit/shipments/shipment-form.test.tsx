import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ShipmentForm } from "@/components/shipper/shipment-form";

afterEach(cleanup);

describe("shipment form demo readiness", () => {
  it("labels shipment times as GMT and disables browser autofill", () => {
    const { container } = render(<ShipmentForm />);
    const form = container.querySelector("form");

    expect(form?.getAttribute("autocomplete")).toBe("off");
    expect(screen.getByLabelText("Ready from (GMT)")).toBeTruthy();
    expect(screen.getByLabelText("Deliver by (GMT)")).toBeTruthy();
    expect(screen.getByLabelText("Pickup").getAttribute("autocomplete")).toBe("off");
    expect(screen.getByLabelText("Destination").getAttribute("autocomplete")).toBe("off");
  });
});
