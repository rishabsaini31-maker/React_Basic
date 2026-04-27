import React, { useState } from "react";

function Welcome() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const handleClick = () => {
    setCount(count + 1);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <h1>Welcome to React Learning!</h1>
      <p>This is a simple React component for beginners.</p>

      <div>
        <label htmlFor="name">Enter your name: </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={handleNameChange}
          placeholder="Type your name"
        />
      </div>

      {name && <p>Hello, {name}! 👋</p>}

      <button onClick={handleClick}>Clicked {count} times</button>

      <p>Learn more about React concepts:</p>
      <ul>
        <li>Functional Components</li>
        <li>Hooks (useState)</li>
        <li>Event Handling</li>
        <li>Conditional Rendering</li>
        <li>Lists and Keys</li>
      </ul>
    </div>
  );
}

export default Welcome;
