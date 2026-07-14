import { useState } from "react";
import Burger from "./components/Burger";
import "./App.css";

function App() {
  const [showTomato, setShowTomato] = useState(true);
  const [showMeat, setShowMeat] = useState(true);
  const [showLettuce, setShowLettuce] = useState(true);

  return (
    <div className="App">
      <h1>ACA Burger</h1>

      <div>
        <label>
          <input
            type="checkbox"
            checked={showTomato}
            onChange={() => setShowTomato(!showTomato)}
          />
          Tomato
        </label>

        <label>
          <input
            type="checkbox"
            checked={showMeat}
            onChange={() => setShowMeat(!showMeat)}
          />
          Meat
        </label>

        <label>
          <input
            type="checkbox"
            checked={showLettuce}
            onChange={() => setShowLettuce(!showLettuce)}
          />
          Lettuce
        </label>
      </div>

      <Burger
        tomato={showTomato}
        meat={showMeat}
        lettuce={showLettuce}
      />
    </div>
  );
}

export default App;