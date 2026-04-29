import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Start.css";

export default function Start() {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  const handleClick = () => {
    setAnimate(true);

    // ⏳ wait for animation to finish
    setTimeout(() => {
      navigate("/home");
    }, 1500);
  };

  return (
    <div className={`start-container ${animate ? "fade-bg" : ""}`}>
      <img
        src="/assets/images/13.jpeg"
        alt="lover"
        className={`start-image ${animate ? "zoom" : ""}`}
        onClick={handleClick}
      />

      {/* 💕 Hearts */}
      <div className="hearts">
        {[...Array(20)].map((_, i) => (
          <span key={i}>💜</span>
        ))}
      </div>
    </div>
  );
}