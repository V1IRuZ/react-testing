// App.test.jsx

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App component", () => {
  it("renders message well hello mike after submit", async () => {
    const user = userEvent.setup();

    render(<App />);

    const input = screen.getByLabelText(/username/i);
    const button = screen.getByRole("button", { name: /submit/i });
    await user.type(input, "Mike");
    await user.click(button);

    expect(screen.getByText(/well hello mike/i)).toBeInTheDocument();
  });

  it("render no username text, if no value is given", async () => {
    const user = userEvent.setup();

    render(<App />);

    const button = screen.getByRole("button", { name: /submit/i });
    await user.click(button);

    expect(screen.getByText(/no username.../i)).toBeInTheDocument();
  });

  it("renders only maxlenght strings", async () => {
    const user = userEvent.setup();

    render(<App />);

    const input = screen.getByLabelText(/username/i);
    const button = screen.getByRole("button", { name: /submit/i });
    await user.type(input, "HEISENBERGWALTERWHITE");
    await user.click(button);

    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
      "Well Hello HEISENBERG",
    );
  });
});
