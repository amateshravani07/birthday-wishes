import React, { useState } from "react";
import "./App.css";

function App() {
  const [open, setOpen] = useState(false);
  const [wish, setWish] = useState(false);

  return (
    <div className="birthday">

      <div className="stars">✦ ✧ ✦ ✧ ✦ ✧</div>

      {!open ? (
        <div className="welcome">
          <p className="top">A SPECIAL SURPRISE</p>

          <h1>Something Magical ✨</h1>

          <p>A little surprise is waiting for you...</p>

          <button onClick={() => setOpen(true)}>
            🎁 Open Surprise
          </button>
        </div>
      ) : (
        <div className="main">

          <div className="particles">
            ✨ · ✦ · ✧ · ✨ · ✦
          </div>

          <h1 className="heading">
            Happy Birthday! 🎂
          </h1>

          <p className="subtitle">
            Today is all about you ❤️
          </p>

          <div className="gift">
            🎁
          </div>

          {!wish ? (
            <button onClick={() => setWish(true)}>
              Open Your Wish 💝
            </button>
          ) : (
            <div className="message">
              <h2>Happy Birthday! ❤️</h2>

              <p>
                May your day be filled with happiness,
                laughter and beautiful memories.
                Keep smiling and shining always!
              </p>

              <div className="fireworks">
                🎆 🎇 ✨ 🎉 🎆
              </div>

              <h2>Have a Beautiful Day!</h2>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default App;