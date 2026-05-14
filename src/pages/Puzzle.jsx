import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Puzzle.css";

const IMAGE = "/assets/images/7.jpg";
const SIZE = 3;

const createPieces = () => {
  let arr = [];
  for (let i = 0; i < SIZE * SIZE; i++) {
    arr.push({ id: i, correct: i });
  }
  return arr;
};

const shuffle = (array) => {
  let arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export default function PuzzlePage() {
  const navigate = useNavigate();

  const [pieces, setPieces] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isSolved, setIsSolved] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setPieces(shuffle(createPieces()));
  }, []);

  const handleClick = (index) => {
    if (isSolved) return;

    if (selected === null) {
      setSelected(index);
      return;
    }

    const newPieces = [...pieces];

    // swap with animation trigger
    setAnimate(true);

    [newPieces[selected], newPieces[index]] = [
      newPieces[index],
      newPieces[selected],
    ];

    setPieces(newPieces);
    setSelected(null);

    setTimeout(() => setAnimate(false), 300);

    checkWin(newPieces);
  };

  const checkWin = (arr) => {
    const win = arr.every((p, i) => p.id === i);
    if (win) setIsSolved(true);
  };

  return (
    <div className="page-bg">
      <div className="puzzle-container">
        <h1 className="title">🧩 Solve the Puzzle</h1>

        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, 110px)`,
          }}
        >
          {pieces.map((piece, index) => {
            const row = Math.floor(piece.correct / SIZE);
            const col = piece.correct % SIZE;

            return (
              <div
                key={index}
                className={`tile ${selected === index ? "selected" : ""} ${
                  animate ? "swap" : ""
                }`}
                onClick={() => handleClick(index)}
                style={{
                  backgroundImage: `url(${IMAGE})`,
                  backgroundSize: `${SIZE * 110}px ${SIZE * 110}px`,
                  backgroundPosition: `-${col * 110}px -${row * 110}px`,
                }}
              />
            );
          })}
        </div>

        {isSolved && (
          <div className="win-box">
           <h2 className="win-text">
  🌟 To The Strongest And Sweetest Dad — Happy Birthday ❤️
</h2>

   <div className="btn-container">
  <button
    className="heart-btn"
    onClick={() => navigate("/memory")}
  >
    <span className="heart-icon">❤️</span>
<span className="btn-text">Unlock Precious Memories ✨</span>  </button>
</div>
          </div>
        )}
      </div>
    </div>
  );
}