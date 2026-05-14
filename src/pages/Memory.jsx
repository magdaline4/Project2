import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Memory.css";

const data = [
  { img: "/assets/images/17.jpg", msg: "Thank you for always supporting me 💖" },
  { img: "/assets/images/7.jpg", msg: "My lovable dad, you are my hero ❤️" },
  { img: "/assets/images/15.jpg", msg: "Thank you for always supporting me 💖" },
  { img: "/assets/images/2.jpg", msg: "You are the strength of our family 💪" },
  { img: "/assets/images/19.jpg", msg: "Dad, your love means everything 💕" },
  { img: "/assets/images/11.jpg", msg: "You are my inspiration every day 🌟" },
  { img: "/assets/images/5.jpg", msg: "Your smile gives me happiness 😊" },
  { img: "/assets/images/18.jpg", msg: "You are my guiding light ✨" },
  { img: "/assets/images/1.jpg", msg: "Forever grateful for your love ❤️" },
  { img: "/assets/images/14.jpg", msg: "Dad, you are my real superhero 🦸" },
  { img: "/assets/images/9.jpg", msg: "Your hard work inspires me every day 💪" },
  { img: "/assets/images/3.jpg", msg: "Best dad in the world 🌍" },
  { img: "/assets/images/16.jpg", msg: "Your care and love are priceless 💕" },
  { img: "/assets/images/8.jpg", msg: "Dad, you are my biggest blessing 🙏" },
  { img: "/assets/images/4.jpg", msg: "Your words give me confidence 🌈" },
  { img: "/assets/images/13.jpg", msg: "You are the heart of our home 🏡" },
  { img: "/assets/images/6.jpg", msg: "Dad, your love is endless 💞" },
  { img: "/assets/images/20.jpg", msg: "You always stand by my side ❤️" },
  { img: "/assets/images/10.jpg", msg: "My life is better because of you 🌟" },
  { img: "/assets/images/12.jpg", msg: "Dad, you are my happiness 💖" },
  { img: "/assets/images/17.jpg", msg: "Love you forever, my lovable dad ❤️" },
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
    if (date === "1975-05-15") {
      navigate("/final");
    } else {
      setError("😜 Wrong date! Try again Dad 💖");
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

<h2 className="memory-title">Golden Memories With My Dad ✨</h2>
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
            <p className="gift-text">Enter Your special date 💕</p>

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