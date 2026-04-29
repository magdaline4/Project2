import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Memory.css";

const data = [
  { img: "/assets/images/1.jpeg", msg: "You are my happiness 💖" },
  { img: "/assets/images/2.jpeg", msg: "My life is beautiful because of you 💕" },
  { img: "/assets/images/3.jpeg", msg: "I love you forever ❤️" },
  { img: "/assets/images/4.jpeg", msg: "You make my world brighter 🌟" },
  { img: "/assets/images/5.jpeg", msg: "Every moment with you is special 💫" },
  { img: "/assets/images/6.jpeg", msg: "You are my dream come true 💭" },
  { img: "/assets/images/7.jpeg", msg: "I’m lucky to have you 💞" },
  { img: "/assets/images/8.jpeg", msg: "You complete me ❤️" },
  { img: "/assets/images/9.jpeg", msg: "Forever yours 💖" },
  { img: "/assets/images/10.jpeg", msg: "You are my sunshine ☀️" },
  { img: "/assets/images/11.jpeg", msg: "My heart beats for you 💓" },
  { img: "/assets/images/12.jpeg", msg: "You are my favorite person 💕" },
  { img: "/assets/images/13.jpeg", msg: "Together forever 💑" },
  { img: "/assets/images/14.jpeg", msg: "You are my everything 💖" },
  { img: "/assets/images/15.jpeg", msg: "Love you more every day 💘" },
  { img: "/assets/images/16.jpeg", msg: "You are my forever love ❤️" },
  { img: "/assets/images/17.jpeg", msg: "My world revolves around you 🌍" },
  { img: "/assets/images/18.jpeg", msg: "You make me smile always 😊" },
  { img: "/assets/images/19.jpeg", msg: "Endless love for you 💞" },
  { img: "/assets/images/20.jpeg", msg: "You are my heartbeat 💓" },
  { img: "/assets/images/21.jpeg", msg: "My love, my life 💖" },
  { img: "/assets/images/22.jpeg", msg: "You are my angel 😇" },
  { img: "/assets/images/23.jpeg", msg: "Love you endlessly 💕" },
  { img: "/assets/images/24.jpeg", msg: "You are my peace 🕊️" },
  { img: "/assets/images/25.jpeg", msg: "Always with you ❤️" },
  { img: "/assets/images/26.jpeg", msg: "You are my heart 💘" },
  { img: "/assets/images/27.jpeg", msg: "You are my forever 💞" },
  { img: "/assets/images/28.jpeg", msg: "My happiest place is with you 💖" },
  { img: "/assets/images/29.jpeg", msg: "You are my love story 📖" },
  { img: "/assets/images/30.jpeg", msg: "Forever and always ❤️" },
  { img: "/assets/images/31.jpeg", msg: "You are my everything, always 💕" }
];

const groupedData = [];
for (let i = 0; i < data.length; i += 3) {
  groupedData.push(data.slice(i, i + 3));
}

export default function Memory() {
  const [index, setIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState([false, false, false]);
  const [showGift, setShowGift] = useState(false);
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const audioRef = useRef(null);

  // 🔥 Swipe refs
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const resetFlips = () => {
    setFlippedCards([false, false, false]);
  };

  const goToNext = () => {
    resetFlips();
    setIndex((prev) => (prev + 1) % groupedData.length);
  };

  const goToPrev = () => {
    resetFlips();
    setIndex((prev) => (prev - 1 + groupedData.length) % groupedData.length);
  };

  // 🔥 Swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) {
      goToNext(); // swipe left
    }

    if (distance < -50) {
      goToPrev(); // swipe right
    }
  };

  useEffect(() => {
    const interval = setInterval(goToNext, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const handleSubmit = () => {
    if (date === "2026-04-30") {
      navigate("/final");
    } else {
      setError("😜 Wrong date! Try again my love 💖");
    }
  };

  const handleFlip = (cardIndex, value) => {
    setFlippedCards((prev) =>
      prev.map((item, index) => (index === cardIndex ? value : item))
    );
  };

  const currentSlide = groupedData[index] || [];

  return (
    <div className="memory-container">
      <audio ref={audioRef} loop autoPlay muted>
        <source src="/assets/music/birthday2.mp3" />
      </audio>

      <h2 className="memory-title">Our Memories 💕</h2>

      {/* 🔥 SIDE BUTTONS */}
      <div className="slider-controls">
        <button className="nav-btn left" onClick={goToPrev}>←</button>
        <button className="nav-btn right" onClick={goToNext}>→</button>
      </div>

      {/* 🔥 SWIPE AREA */}
      <div
        className="card1"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="image-grid">
          {currentSlide.map((item, cardIndex) => (
            <div className="single-card" key={`${index}-${cardIndex}`}>
              <div className={`single-card-inner ${flippedCards[cardIndex] ? "flip" : ""}`}>
                
                <div className="single-card-front">
                  <img src={item.img} alt="" className="card-img1" />
                  <button
                    className="heart-btn1"
                    onClick={() => handleFlip(cardIndex, true)}
                  >
                    ❤️
                  </button>
                </div>

                <div className="single-card-back">
                  <p>{item.msg}</p>
                  <button
                    className="heart-btn1 back-btn"
                    onClick={() => handleFlip(cardIndex, false)}
                  >
                    🔙
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🎁 Gift section unchanged */}
      <div className="gift-section">
        <button className="gift-btn" onClick={() => setShowGift(true)}>🎁</button>

        {showGift && (
          <div className="date-box show">
            <p className="gift-text">Enter our special date 💕</p>

            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setError("");
              }}
            />

            <button className="submit-btn" onClick={handleSubmit}>
              Submit 💌
            </button>

            {error && <p className="error-text">{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}