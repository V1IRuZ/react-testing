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
const isFavorite = true;

describe("Club component", () => {
  it("renders component with data", () => {
    render(<Club isFavorite={isFavorite} club={fakeClub} onClick={vi.fn()} />);

    expect(screen.getByText("hjk 😍️")).toBeInTheDocument();
    expect(screen.getByText(/stadium: toolo/i)).toBeInTheDocument();
    expect(screen.getByText(/nick name: ylpeys/i)).toBeInTheDocument();
  });
});
