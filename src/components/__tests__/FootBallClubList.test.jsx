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
  { name: "hjk", stadium: "toolo", trophies: 24, nickName: "ylpeys", id: 0 },
  { name: "kups", stadium: "kuopio", trophies: 15, nickName: "mahti", id: 1 },
  { name: "tps", stadium: "turku", trophies: 8, nickName: "hunajata", id: 2 },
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

    expect(screen.getByText("kups IS BEST")).toBeInTheDocument();
    expect(screen.queryByText("hjk IS BEST")).not.toBeInTheDocument();
    expect(screen.queryByText("tps IS BEST")).not.toBeInTheDocument();
  });
});
