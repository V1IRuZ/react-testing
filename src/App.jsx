import { useState } from "react";
import "./App.css";
import Form from "./components/Form.jsx";
import Message from "./components/Message.jsx";
import FootBallClubs from "./components/FootballClubList";
import clubsData from "./data/data.js";

const App = () => {
  const [username, setUsername] = useState(null);

  const [heading, setHeading] = useState("Magnificent Monkeys");

  const clickHandler = () => {
    setHeading("Radical Rhinos");
  };

  return (
    <div className="container">
      <Form setUsername={setUsername} />
      <Message username={username} />
      <button type="button" onClick={clickHandler}>
        Click Me
      </button>
      <h1>{heading}</h1>
      <FootBallClubs initialData={clubsData} />
    </div>
  );
};

export default App;
