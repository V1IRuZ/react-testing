import { describe, it, expect } from "vitest";
import { screen, render } from "@testing-library/react";
import Message from "../Message";

describe("Message Component", () => {
  it("renders hello message with received value", () => {
    render(<Message username={"John"} />);

    expect(screen.getByText("Well Hello John")).toBeInTheDocument();
  });

  it('renders "No username..." if no value is given', () => {
    render(<Message username={""} />)

    expect(screen.queryByText("Well Hello John")).not.toBeInTheDocument();
    expect(screen.getByText("No Username...")).toBeInTheDocument();
  })
});
