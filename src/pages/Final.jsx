import { useEffect, useRef, useState } from "react";
import "./Final.css";

const stars = Array.from({ length: 14 }, (_, index) => index);

export default function Final() {
  const [startQuiz, setStartQuiz] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(false);

  const [showSurprisePhoto, setShowSurprisePhoto] = useState(false);
  const [showSurprisePhoto1, setShowSurprisePhoto1] = useState(false);
  const [showSurprisePhoto2, setShowSurprisePhoto2] = useState(false);
  const [showSurprisePhoto3, setShowSurprisePhoto3] = useState(false);
  const [showSurprisePhoto4, setShowSurprisePhoto4] = useState(false);

  const audioRef = useRef(null);

  // 🎯 Timer Logic
  useEffect(() => {
    let photoTimer;
    let photoTimer1;
    let photoTimer2;
    let photoTimer3;
    let photoTimer4;

    if (answered && correct) {
      setShowSurprisePhoto(false);
      setShowSurprisePhoto1(false);
      setShowSurprisePhoto2(false);
      setShowSurprisePhoto3(false);
      setShowSurprisePhoto4(false);

      photoTimer = setTimeout(() => {
        setShowSurprisePhoto(true);
      }, 10000);

      photoTimer1 = setTimeout(() => {
        setShowSurprisePhoto(false);
        setShowSurprisePhoto1(true);
      }, 15000);

      photoTimer2 = setTimeout(() => {
        setShowSurprisePhoto1(false);
        setShowSurprisePhoto2(true);
      }, 20000);

      photoTimer3 = setTimeout(() => {
        setShowSurprisePhoto2(false);
        setShowSurprisePhoto3(true);
      }, 25000);

      photoTimer4 = setTimeout(() => {
        setShowSurprisePhoto3(false);
        setShowSurprisePhoto4(true);
      }, 30000);
    } else {
      setShowSurprisePhoto(false);
      setShowSurprisePhoto1(false);
      setShowSurprisePhoto2(false);
      setShowSurprisePhoto3(false);
      setShowSurprisePhoto4(false);
    }

    return () => {
      clearTimeout(photoTimer);
      clearTimeout(photoTimer1);
      clearTimeout(photoTimer2);
      clearTimeout(photoTimer3);
      clearTimeout(photoTimer4);
    };
  }, [answered, correct]);

  // 🎵 Play Music
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const handleAnswer = (isCorrect) => {
    setAnswered(true);
    setCorrect(isCorrect);
  };

  const handleRetry = () => {
    setAnswered(false);
    setCorrect(false);
    setShowSurprisePhoto(false);
    setShowSurprisePhoto1(false);
    setShowSurprisePhoto2(false);
    setShowSurprisePhoto3(false);
    setShowSurprisePhoto4(false);
  };

  return (
    <div className="final-container">
      {/* 🎵 Background Music */}
      <audio ref={audioRef} loop autoPlay muted>
        <source src="/assets/music/birthday3.mp3" />
      </audio>

      <h1 className="main-text">Happy Birthday My Lovable Dad 💖</h1>

      {/* 💞 Flip Card */}
      {!showSurprisePhoto &&
        !showSurprisePhoto1 &&
        !showSurprisePhoto2 &&
        !showSurprisePhoto3 &&
        !showSurprisePhoto4 && (
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <img
                  src="/assets/images/14.jpg"
                  alt="Our memory"
                  className="final-img"
                />
              </div>
              <div className="flip-card-back">
                <img
                  src="/assets/images/9.jpg"
                  alt="Another memory"
                  className="final-img"
                />
              </div>
            </div>
          </div>
        )}

      {/* ▶ Start Button */}
      {!startQuiz && (
        <button className="start-btn" onClick={() => setStartQuiz(true)}>
          Start Quiz 💖
        </button>
      )}

      {/* ❓ Quiz */}
      {startQuiz && !answered && (
        <div className="quiz-card">
<p className="quiz-question">
  Dad, Ready For A Surprise Full Of Memories? 🎁❤️
</p>          <div className="answer-row">
            <button className="answer-btn" onClick={() => handleAnswer(false)}>
              No
            </button>
            <button className="answer-btn" onClick={() => handleAnswer(true)}>
              Yes
            </button>
          </div>
        </div>
      )}

      {/* ⏳ Loading Message */}
      {answered &&
        correct &&
        !showSurprisePhoto &&
        !showSurprisePhoto1 &&
        !showSurprisePhoto2 &&
        !showSurprisePhoto3 &&
        !showSurprisePhoto4 && (
          <div className="message-card">
            <h2>Super Dad 💖</h2>
            <p>Your surprise is loading... wait 10 seconds ✨</p>
          </div>
        )}

      {/* 🎉 Final Surprise */}
      {answered &&
        correct &&
        (showSurprisePhoto ||
          showSurprisePhoto1 ||
          showSurprisePhoto2 ||
          showSurprisePhoto3 ||
          showSurprisePhoto4) && (
          <div className="final-message">
            <div className="stars-layer" aria-hidden="true">
              {stars.map((star) => (
                <span
                  key={star}
                  className="star"
                  style={{
                    left: `${(star * 7) % 100}%`,
                    animationDelay: `${star * 0.4}s`,
                    animationDuration: `${4 + (star % 4)}s`,
                  }}
                >
                  ✦
                </span>
              ))}
            </div>

            <div className="message-card">
              <h2>👑 You Are The Best Dad Ever ❤️</h2>
              <p>
                No matter how old I grow, I’ll always be your little one...
                <br />
                I’m proud to be your child 🌟
              </p>

              {showSurprisePhoto && (
                <img src="/assets/images/10.jpg" className="surprise-photo" />
              )}
              {showSurprisePhoto1 && (
                <img src="/assets/images/9.jpg" className="surprise-photo" />
              )}
              {showSurprisePhoto2 && (
                <img src="/assets/images/18.jpg" className="surprise-photo" />
              )}
              {showSurprisePhoto3 && (
                <img src="/assets/images/3.jpg" className="surprise-photo" />
              )}
              {showSurprisePhoto4 && (
                <img src="/assets/images/11.jpg" className="surprise-photo" />
              )}
            </div>
          </div>
        )}

      {/* ❌ Wrong Answer */}
      {answered && !correct && (
        <div className="message-card wrong-card">
          <h2>Oops 💛</h2>
          <p>Wrong answer... try again!</p>
          <button className="start-btn" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}