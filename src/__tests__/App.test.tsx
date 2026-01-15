import { describe, it, expect } from "vitest";
import { render, screen } from "./test-utils";
import App from "../App";

describe("App screen", () => {
  it("renders page title", async () => {
    render(<App />);

    expect(await screen.findByRole("heading", { name: /list user/i })).toBeInTheDocument();
  });

  it("shows loading state initially", () => {
    render(<App />);

    expect(screen.getByText(/loading users/i)).toBeInTheDocument();
  });

  it("renders add user button", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: /add user/i })).toBeInTheDocument();
  });
});
