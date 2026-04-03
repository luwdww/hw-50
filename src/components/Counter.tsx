import { useState, useMemo, useCallback } from "react";
import ExpensiveComponent from "./ExpensiveComponent";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  const numbers = useMemo(() => {
    console.log(" Calculating numbers...");
    return Array.from({ length: 5000 }, (_, i) => i + count);
  }, [count]);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div style={{ background: dark ? "#333" : "#fff", padding: "20px" }}>
      <h2>Count: {count}</h2>

      <button onClick={increment}>Increment</button>

      <button onClick={() => setDark((d) => !d)}>
        Toggle Theme
      </button>

      <ExpensiveComponent numbers={numbers} />
    </div>
  );
};

export default Counter;