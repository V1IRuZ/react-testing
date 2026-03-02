import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Club from "../Club";
import userEvent from "@testing-library/user-event";

const fakeClub = {
  name: "hjk",
  stadium: "toolo",
  trophies: 24,
  nickName: "ylpeys",
  id: 0,
};

let isFavorite = true;
const onClick = vi.fn();

describe("Club component", () => {
  it("renders component with data", () => {
    render(<Club isFavorite={isFavorite} club={fakeClub} onClick={onClick} />);

    expect(screen.getByText("hjk 😍️")).toBeInTheDocument();
    expect(screen.getByText(/stadium: toolo/i)).toBeInTheDocument();
    expect(screen.getByText(/nick name: ylpeys/i)).toBeInTheDocument();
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
    expect(screen.queryByText("hjk 😍️")).not.toBeInTheDocument();
  });
});
