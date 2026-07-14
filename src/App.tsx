import { useState } from "react";
import Burger from "./components/Burger";
import "./App.css";

function App() {
  const [showTomato, setShowTomato] = useState(true);
  const [showMeat, setShowMeat] = useState(true);
  const [showLettuce, setShowLettuce] = useState(true);

  return (
    <div className="App">
      <h1>🍔 ACA Burger</h1>

      <div>
        <button
          onClick={() => {
            setShowTomato(!showTomato);

            if (showTomato) {
              alert("Oops! I don't need tomato today! 🍅");
            } else {
              alert("Yay! Add some tomato! 🍅");
            }
          }}
        >
          Toggle Tomato
        </button>

        <button
          onClick={() => {
            setShowMeat(!showMeat);

            if (showMeat) {
              alert("I'm going vegetarian today! 🥗");
            } else {
              alert("Extra meat makes it better! 🥩");
            }
          }}
        >
          Toggle Meat
        </button>

        <button
          onClick={() => {
            setShowLettuce(!showLettuce);

            if (showLettuce) {
              alert("No lettuce for me! 🥬");
            } else {
              alert("Nice! Add lettuce! 🥬");
            }
          }}
        >
          Toggle Lettuce
        </button>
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