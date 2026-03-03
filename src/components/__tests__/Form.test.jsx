import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Form from "../Form";
import userEvent from "@testing-library/user-event";

describe("Form", () => {
  it("renders label tect", () => {
    render(<Form />);

    expect(screen.getByLabelText("Username")).toBeInTheDocument();
  });

  it("input receives typing", async () => {
    const user = userEvent.setup();
    render(<Form />);

    const input = screen.getByLabelText("Username");
    await user.type(input, "test");

    expect(input).toHaveValue("test");
  });

  it("renders button", () => {
    render(<Form />);

    expect(screen.getByRole("button", { name: /submit/i }));
  });

  it("input has input class", () => {
    render(<Form />);

    const input = screen.getByLabelText(/username/i);
    expect(input).toHaveClass("name-input");
  });
});
