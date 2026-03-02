export default function Club({ club, isFavorite, onClick }) {
  return (
    <li data-testid="favorite-li" className={isFavorite && "favorite"}>
      <h1>{club.name} {isFavorite && "😍️"} </h1>
      <p>🏟️ Stadium: {club.stadium}</p>
      <p>🏆️ Trophies: {club.trophies}</p>
      <p>⚽️ Nick name: {club.nickName}</p>
      <div>
        <button className="favorite-btn" onClick={onClick}>
          Favorite 💛️
        </button>
      </div>
    </li>
  );
}
