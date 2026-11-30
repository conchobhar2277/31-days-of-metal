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

const benBlog = `What is this that stands before me?
Figure in black that points at me
Turn around quick, and start to run
Find out I’m the chosen one…
In an escape from their industrial factory lifestyle awaiting them in Birmingham, England. Tony Iommi, Geezer Butler, Bill Ward and Ozzy Osbourne came together to form a band called the “Polka Tulk Blues Company”, only to form shortly after as the band “Earth.” Upon discovering this name was already in the hands of another British band at the time, they would discover themselves as “Black Sabbath.” Their debut album would be primarily recorded in a mere 12-hour session at Regent Sound Studios in London. Their tight budget is reflected in the tracklist, which bundles many of the songs together. The opening verse is written above, based off of a vision, likely induced by sleep paralysis, that Butler had one night. The iconic album cover would be photographed at the Mapledurham Watermill in Oxfordshire, England, and focus on model Louisa Livingstone.  
It should come to no surprise that we open “31 days of Metal” with this album. By our shared opinion (and many others) this is where metal definitively begins. In fact, the 2025 farewell show “Back to the Beginning,” which was a giant who’s-who in the metal world further proves this point. I digress, the group had a fascination with horror, and more specifically why people desire the feeling of being frightened. They would meld this idea into dark themes and a focus on the ominous. This brings me to Tony Iommi, who through both this album and especially in their later installment, Master Of Reality wrote the blueprint for the metal riff. Coming off an incident at a sheet metal factory (his last day working there), Iommi lost two of his right hand fingertips, replacing them with homemade prosthetic fingertips. In order to adapt, Iommi initially used banjo strings on his guitar for lighter tension, later replacing them with newly available light-guage strings. The real secret to his success came from down-tuning his guitar, which would lead to his iconic deep, dark tone. 
Aside from Iommi, every member of this band was essential to this new style. The household name, Ozzy Osbourne makes the listener feel as though there is no escape, that he too is afraid of the monsters he describes. Bill Ward leans into cymbal and kick heavy rhythms, switching tempo often throughout songs and helping create what we know as the breakdown. Geezer Butler gives us no better example of his bass proficiency than in the intro to “N.I.B.” However, despite their sound and many listener’s belief, many of Sabbath’s songs air into the positive. “N.I.B.” is a love song that follows the perspective of Luscifer as he turns to good through the embrace of a woman. “The Wizard” describes a Tolkien-inspired sorcerer that banishes all evil in the land. 
So I urge you as the listener to take Sabbath with you as we go through this month's assortment, and note where you hear this band’s style in the music of others. In the beginning, there was Black Sabbath, and in the end there will be Black Sabbath.`;

const connorBlog = '';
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
        <CoverCard subgenre="The First" text="Black Sabbath" color="rgba(0, 0, 0, 0.8)" albumimg={sabbath1} logoimg={sabbath1logo} />
      </section>

      <section id = "mini-spacer"></section>
      
      <section ref={thoughtsRef} id="thoughts">
        {/* want this to be pulled from area ben can write in */}
        <Card title="Ben's Thoughts" text={benBlog}  color="rgba(0, 0, 0, 0.8)" />
        <Card title="Connor's Thoughts" text={connorBlog} color="rgba(0, 0, 0, 0.8)" />
      </section>

      <section id = "mini-spacer"></section>

      <section id = "videos">
        <VideoCard color = "rgba(0, 0, 0, 0.8)" youtubeId = "HJ21qmjIMP8" videotitle="Video Title" choice="Choice" name="Ben" />
        <VideoCard color = "rgba(0, 0, 0, 0.8)" youtubeId = "HJ21qmjIMP8" videotitle="Video Title" choice="Choice" name="Connor" />
      </section>

      <section id = "mini-spacer"></section>

      <section id = "spotify">
        <a href="https://open.spotify.com/album/4ZLy3U2q17Yjw7jkjXPJQj?si=BfZWzP6UTfOqjmMxUlPHag" target="_blank" rel="noopener noreferrer">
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