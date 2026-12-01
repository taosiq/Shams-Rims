import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

const goTo = (path) => window.history.pushState({}, "", path);

describe("Shams Mobile Wheel Repair site", () => {
  test("home page shows the hero and all four services", () => {
    goTo("/");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/repair\.\s*refinish\.\s*repaint\./i);
    expect(screen.getAllByText("Mobile Rim Repair").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Caliper Painting").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /\(571\) 307-0308/ }).length).toBeGreaterThan(0);
  });

  test("gallery filter narrows the photos", () => {
    goTo("/");
    render(<App />);
    const allCount = screen.getAllByRole("button", { name: /^View larger/ }).length;
    fireEvent.click(screen.getByRole("button", { name: /^Calipers/ }));
    const caliperCount = screen.getAllByRole("button", { name: /^View larger/ }).length;
    expect(caliperCount).toBeGreaterThan(0);
    expect(caliperCount).toBeLessThan(allCount);
  });

  test("contact form pre-selects the service from the URL and validates input", () => {
    goTo("/contact?service=caliper-painting");
    render(<App />);
    expect(screen.getByLabelText("Service")).toHaveValue("Caliper Painting");

    fireEvent.click(screen.getByRole("button", { name: /send my request/i }));
    expect(screen.getByText("Please tell us your name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter a 10-digit phone number.")).toBeInTheDocument();
  });

  test("unknown routes show the 404 page", () => {
    goTo("/does-not-exist");
    render(<App />);
    expect(screen.getByRole("heading", { name: /looks like a flat/i })).toBeInTheDocument();
  });
});
