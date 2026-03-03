import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Club from "../Club";
import userEvent from "@testing-library/user-event";

const fakeClub = {
  name: "Fake fc",
  stadium: "stadium123",
  trophies: 24,
  nickName: "ballers",
  id: 0,
};

let isFavorite = true;
const onClick = vi.fn();

describe("Club component", () => {
  it("renders component with data", () => {
    render(<Club isFavorite={isFavorite} club={fakeClub} onClick={onClick} />);

    expect(screen.getByText("Fake fc 😍️")).toBeInTheDocument();
    expect(screen.getByText(/stadium: stadium123/i)).toBeInTheDocument();
    expect(screen.getByText(/trophies: 24/i)).toBeInTheDocument();
    expect(screen.getByText(/nick name: ballers/i)).toBeInTheDocument();
  });

  it("calls the the button", async () => {
    const user = userEvent.setup();

    render(<Club isFavorite={isFavorite} club={fakeClub} onClick={onClick} />);

    const button = screen.getByRole("button", { name: /favorite/i });
    await user.click(button);

    expect(onClick).toHaveBeenCalled();
  });

  it("renders class", () => {
    render(<Club isFavorite={isFavorite} club={fakeClub} onClick={onClick} />);

    expect(screen.getByTestId("favorite-li")).toHaveClass("favorite");
  });

  it("doesnt render favorite", () => {
    isFavorite = false;

    render(<Club isFavorite={isFavorite} club={fakeClub} onClick={onClick} />);

    expect(screen.queryByTestId("favorite-li")).not.toHaveClass("favorite");
    expect(screen.queryByText("Fake fc 😍️")).not.toBeInTheDocument();
  });
});
