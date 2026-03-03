import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FootBallClubs from "../FootballClubList.jsx";

let mockId = 0;

vi.mock("../Club.jsx", () => ({
  default: ({ onClick, club, isFavorite }) => (
    <div key={club.id}>
      <button onClick={() => onClick(mockId)}>Favorite</button>
      <p>
        {club.name} {isFavorite && "IS BEST"}
      </p>
    </div>
  ),
}));

const fakeClubs = [
  { name: "Bears FC", stadium: "The Den", trophies: 24, nickName: "bears", id: 0 },
  { name: "Panthers FC", stadium: "Cat Cave", trophies: 15, nickName: "cats", id: 1 },
  { name: "Dogs FC", stadium: "The Pit", trophies: 8, nickName: "hounds", id: 2 },
];

describe("FootballClubList Component", () => {
  it("renders 3 clubs", () => {
    render(<FootBallClubs initialData={fakeClubs} />);

    expect(screen.getAllByRole("button", { name: "Favorite" }).length).toBe(3);
  });

  it("changes favorite team", async () => {
    const user = userEvent.setup();
    mockId = 1;
    render(<FootBallClubs initialData={fakeClubs} />);

    const button = screen.getAllByRole("button", { name: "Favorite" })[1];

    await user.click(button);

    expect(screen.getByText("Panthers FC IS BEST")).toBeInTheDocument();
    expect(screen.queryByText("Bears FC IS BEST")).not.toBeInTheDocument();
    expect(screen.queryByText("Dogs FC IS BEST")).not.toBeInTheDocument();
  });
});
