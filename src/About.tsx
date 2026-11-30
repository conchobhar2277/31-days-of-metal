import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";
import "./Header.css";
import BC from "./assets/B+C.jpeg";
import Card from "./Card";

function About() {
  const navigate = useNavigate();

  return (
    <>
    <div id="background">
      <header id="page-header">
          <button id="back-button" className="header-btn" onClick={() => navigate("/")}>
            Back to Today
          </button>
          <button id = "calendar-button" className="header-btn" onClick={() => navigate("/calendar")}>
            Calendar
          </button>
      </header>

      <div id="about-title">
        <h1>About Page</h1>
        <img src={BC} alt="Ben and Connor" />
      </div>
      <section id="about-section">
        <Card title = "31 Days of Metal" text = "about blurb" color = "rgb(0, 0, 0, 0.8)"/>
      </section>
    </div>
    </> 
  );
}

export default About;