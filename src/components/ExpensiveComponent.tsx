import React from "react";

interface Props {
  numbers: number[];
}

const ExpensiveComponent = React.memo(({ numbers }: Props) => {
  console.log("ExpensiveComponent render");

  return (
    <div>
      <h3>Numbers:</h3>
      {numbers.map((n) => (
        <span key={n}>{n} </span>
      ))}
    </div>
  );
});

export default ExpensiveComponent;