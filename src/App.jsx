

import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([0]);
  const [open, setOpen] = useState(false);

  function handleIncrement() {
    const newCount = count + Number(step);

    setCount((prev) => prev + Number(step));
    setHistory((prev) => [...prev, newCount].slice(-5));
  }

  function handleDecrement() {
    const newCount = Math.max(0, count - Number(step));

    if (newCount !== count) {
      setCount((prev) => Math.max(0, prev - Number(step)));
      setHistory((prev) => [...prev, newCount].slice(-5));
    }
  }

  function handleReset() {
    setCount(0);
    setHistory((prev) => [...prev, 0].slice(-5));
  }

  return (
    <div>
      <h1>Counter App</h1>

      <h2>Count: {count}</h2>

      <div className="buttons">
        <button onClick={handleIncrement}>+</button>

        <button onClick={handleDecrement} disabled={count === 0}>
          -
        </button>

        <button onClick={handleReset}>Reset</button>
      </div>

      <br />

      <label>Step Size: </label>

      <input
        type="number"
        min="1"
        value={step}
        onChange={(e) =>
          setStep(Math.max(1, Number(e.target.value)))
        }
      />

      <br />

      <button onClick={() => setOpen(!open)}>
        {open ? "Hide History" : "Show History"}
      </button>

      {open && (
        <div>
          <h2>History</h2>

          <ul>
            {history.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
