import { useState } from "react";

export default function Form({ setUsername }) {
  const [inputVal, setInputVal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsername(inputVal);
    setInputVal("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          className="name-input"
          maxLength={10}
          onChange={(e) => setInputVal(e.target.value)}
        />
      </div>
      <div>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
}
