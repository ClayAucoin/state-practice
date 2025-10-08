import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [timeout, setTimeout] = useState(3);

  function touchdown() {
    setCount(count + 6);
  }

  function extraPoint() {
    setCount(count + 1);
  }

  function safety() {
    setCount(count + 2);
  }

  function fieldGoal() {
    setCount(count + 3);
  }

  function timeouts() {
    setTimeout(timeout - 1);
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h2>Score: {count}</h2>
      <h2>Timeouts: {timeout}</h2>
      <div className="card">
        <button onClick={touchdown}>Touchdown</button>
        <button onClick={extraPoint}>Extra Point</button>
        <button onClick={fieldGoal}>Field Goal</button>
        <button onClick={safety}>Safety</button>
        <button onClick={timeouts}>Timeout</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
