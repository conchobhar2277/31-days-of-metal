import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "./assets/ronnie.png"; //Funny
import sabbath1 from "./assets/Album-Covers/Sabbath1.jpg";
import sabbath1logo from "./assets/logos/RSabbath1logo.png";
import Card from "./Card";
import VideoCard from "./VideoCard";
import "./Home.css";
import "./Header.css";
import CoverCard from "./CoverCard";
import SpotifyLogo from "./assets/spotify.png";

function Home() {
const navigate = useNavigate();
const thoughtsRef = useRef<HTMLTextAreaElement>(null);
  return (
    <>
    {/* Header buttons for sections/pages
    (Check back to see if standard) */}
    <div id="background">
      <header id="page-header">
        <div>
        <button id="thoughts-button" className="header-btn" onClick={() => thoughtsRef.current?.scrollIntoView({ 
          behavior: "smooth" })}>
          Thoughts
        </button>
        {/* Possiblility for videos/more content button */}
        </div>  
        <div>
        {/* <button id = "honorable-button" className="header-btn" onClick={() => navigate("/honorable")}>
          Honorable Mentions
        </button> */}
        <button id="calendar-button" className="header-btn" onClick={() => navigate("/calendar")}>
          Calendar
        </button>
        <button id="about-button" className="header-btn" onClick={() => navigate("/about")}>
          About
        </button>
        </div>
      </header>
      
      <section id="center-titleimg">
        <div id = "center-title">
          <h1>31 DAYS OF METAL!</h1>
        </div>
        <CoverCard subgenre="The Original" text="Black Sabbath" color="rgba(0, 0, 0, 0.8)" albumimg={sabbath1} logoimg={sabbath1logo} />
      </section>

      <section id = "mini-spacer"></section>
      
      <section ref={thoughtsRef} id="thoughts">
        {/* want this to be pulled from area ben can write in */}
        <Card title="Ben's Thoughts" text="Ben" color="rgba(0, 0, 0, 0.8)" />
        <Card title="Connor's Thoughts" text="{ConnorText}" color="rgba(0, 0, 0, 0.8)" />
      </section>

      <section id = "mini-spacer"></section>

      <section id = "videos">
        <VideoCard color = "rgba(0, 0, 0, 0.8)" youtubeId = "HJ21qmjIMP8" videotitle="Video Title" choice="Choice" name="Ben" />
        <VideoCard color = "rgba(0, 0, 0, 0.8)" youtubeId = "HJ21qmjIMP8" videotitle="Video Title" choice="Choice" name="Connor" />
      </section>

      <section id = "mini-spacer"></section>

      <section id = "spotify">
        <a href="https://open.spotify.com/album/2XbWaerVk9fjhEiGSrd6TF" target="_blank" rel="noopener noreferrer">
          <img src={SpotifyLogo} alt="Spotify Logo" />
        </a>
      </section>

      <section id="spacer"></section>

      {/* Scroll to top button but make sure to add correct copyright */}
      <footer id="scroll-top-button">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top
        </button>
        <p id="copyright">&copy; 2026 Connor Stricker and Benjamin Stricker. All Rights Reserved.</p>
      </footer>
    </div>
    </>
  );
}

export default Home;