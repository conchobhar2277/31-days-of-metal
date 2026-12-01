import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";
import "./Header.css";
import BC from "./assets/B+C.jpeg";
import Card from "./Card";

function About() {
  const navigate = useNavigate();

  const aboutBlurb = `Almost like a musical experiment gone awry, the boundaries of psychedelic blues and acid rock were pushed to their limits. As darkness overcame these musicians a new subgenre was born: METAL. 
Shortly after its inception bands everywhere were turning their amplifiers up to 11 and buying up every fuzz box in the area to achieve their prescribed level of distortion, which was practically limitless. In the long history of this fabled countercultural behemoth, there have been countless interpretations and genre-defining shifts in the perception of this music. 
Throughout this month we hope to give you a mere taste of what this subgenre is like, from as many angles as we can. We will delve into historical, local, international, small, large, and of course, obscure bands. And as two professional amateurs in the world of music journalism, we can only promise mild satisfaction and a willingness to be accurate. 
Our thoughts and opinions are here to serve you in this listening process, so step into the void with us, and we will see you on the other side. 
- Connor and Ben Stricker`;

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
        <Card title = "What is 31 Days of Metal?" text = {aboutBlurb} color = "rgb(0, 0, 0, 0.8)"/>
      </section>
    </div>
    </> 
  );
}

export default About;