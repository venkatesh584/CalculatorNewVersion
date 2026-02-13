import { useState } from "react";

export function ScoreCount() {
  let [count, scoreFun] = useState(0);
  return (
    <div className="maincontainer">
      <div className="sub-section">
        <h1 id="count">{count}</h1>
      </div>
      <div className="small-sec">
        <button onClick={() => scoreFun((count += 1))}>+</button>
        <button onClick={() => scoreFun((count -= 1))}>-</button>
        <button onClick={() => scoreFun((count = 0))}>C</button>
      </div>
    </div>
  );
}
