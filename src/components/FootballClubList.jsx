import { useState } from "react";
import Club from "./Club";

export default function FootBallClubs({ initialData }) {
  const [data, setData] = useState(initialData);
  const [favorite, setFavorite] = useState(null);

  const handleFavorite = (id) => {
    setFavorite(id);
  };

  return (
    <ul className="clubs">
      {data.map((team) => (
        <Club
          club={team}
          key={team.id}
          onClick={() => handleFavorite(team.id)}
          isFavorite={team.id === favorite}
        />
      ))}
    </ul>
  );
}
