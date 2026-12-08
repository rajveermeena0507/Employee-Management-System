import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Namaste React 🚀</h1>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
