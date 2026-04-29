import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  // 🎵 autoplay (best possible)
  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      // try autoplay
      audio.play().catch(() => {
        // fallback: play on first click
        const startAudio = () => {
          audio.play().catch(() => {});
          document.removeEventListener("click", startAudio);
        };

        document.addEventListener("click", startAudio);
      });
    }
  }, []);

  // 🎁 button click
  const handleClick = () => {
    // ⛔ stop background music
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // 🎤 voice message
    const msg = new SpeechSynthesisUtterance(
      "Happy Birthday my Darling"
    );
    msg.rate = 0.9;
    msg.pitch = 1.2;
    speechSynthesis.speak(msg);

    // ⏳ delay navigation
    setTimeout(() => {
      navigate("/puzzle");
    }, 2500);
  };

  return (
    <div className="home-container">

      {/* 💕 Floating Hearts */}
      <div className="hearts">
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            style={{
              left: Math.random() * 100 + "%",
              animationDuration: 4 + Math.random() * 6 + "s",
              fontSize: 15 + Math.random() * 25 + "px",
              color: ["#ffffff", "#6a0dad", "#000000", "#b39ddb"][
                Math.floor(Math.random() * 4)
              ]
            }}
          >
            ❤
          </span>
        ))}
      </div>

 

      {/* 🎵 Background Music */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/assets/music/birthday1.mp3" type="audio/mp3" />
      </audio>

      {/* ❤️ Image */}
      <img
        src="/assets/images/22.jpeg"
        alt="lover"
        className="lover-photo"
      />

      {/* 💖 Title */}
      <h1 className="title">For My Special One 💖</h1>

      {/* 🎁 Button */}
      <button className="start-btn" onClick={handleClick}>
        Start Surprise 🎁
      </button>
    </div>
  );
}