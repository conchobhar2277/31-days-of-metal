import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/Sanshi.avif";
import logo from "../assets/logos/RTS.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function RIS() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `Appropriately, considering this day covers a band who has under 50,000 listeners on spotify, I really had no clue who Ripped to Shreds were till recently. Here is how google defines them: “Ripped to Shreds started in 2016 as a solo basement project by San Jose musician Andrew Lee, who blended Swedish buzzsaw death metal with Chinese history, folklore, and martial arts fiction.” Holy Mackerel, what does all that mean? Swedish Buzzsaw Metal, or Swedish Chainsaw Sounds, stems from the abrasive guitar style that shaped the Stockholm death/black metal scene in the late 80’s. Unsuprisingly, this sound is achieved by cranking all the knobs on a Boss HM-2 Heavy Metal pedal. 
The album Sanshi, which are Taoist demon snitches that live in your body, covers topics surrounding death and the afterlife in Chinese folklore. Andrew Lee had the idea for the project after attending his grandfather's traditional Buddhist funeral, whcih sparked his interest in his own heritage. Lee writes that this album also explores his own personal juxtaposition, balancing a 9-5 day job and making death metal at night. This album also takes on another vocalist, Michael Chavez. It is essentially over 40 minutes of piercing riffs, taking you into an underworld of sound.
I have been waiting to hear an album that gives meaning to that caricature we get of death metal in popular media. High tempo, unintelligible vocals, constant ride cymbal hits, all of it is packed in. I felt personally energized while listening to this in my bedroom, which had the interesting effect of making me type what seemed to be double the pace of my usual rhythm. The concept for this album I find absolutely fascinating, and it has only made me more interested in Chinese folklore and its heavily nuanced tradition. Of course, as American metal loves to depict Satan (just about every album this month has), the cover to Sanshi includes the King of Hell (overseeing the Ten Kings of Hell), Yanluo Wang. My favorite track, “Force Fed,” is about Meng Po’s elixir of forgetfulness, erasing the memories of souls before reincarnation. Every song, to me, is clearly defined and thought out, which is not something indicative of the company surrounding this style of music. Color me impressed, the music excites me, the concept excites me, the inspiration excites me. 1,500-2000 monthly listeners is painfully low for a project like this, so go listen.
`;

  const connorBlog = `Step into the court of Yanluowang, and fear his mighty presence as he bestows judgement upon you.
Out of San Jose, California comes a 4-piece Death/Black metal group that frames albums around Chinese/Taiwanese folklore (with songs including “燒冥紙 (Sacrificial Fire)" and "殭屍復活 (Horrendous Corpse Resurrection)" using traditional Chinese/Taiwanese characters) and backs their songwriting with the signature vocal bellows of Black metal. Andrew Lee, the band's founder and lead, is a Taiwanese-American who (outside and inside of the music sphere) is known for fighting against Anti-Asian hate in America, White Supremacy in metal, and other social and political topics, but apart from that he is the musical spearhead for Ripped to Shreds, crafting their songs to fit an interesting niche within metal and blending his culture to elevate it to new heights among Black metal lovers in several regions of the world (Not unlike Sepultura). Lee’s passion for metal songwriting and the band’s talent in supporting the stanzas of dark folklore with crazy chord progression followed by speedy double kick supported drum rolls is showcased masterfully on their 2024 release:
Sanshi
Now, being honest Black metal, similar to other sub-genre’s, is not for everyone. It infuses the same techniques and musical direction of Death metal, with very fast, low, and often hard to depict vocals which for how cool it makes an atmosphere, is not always a favorite for the average metal enjoyer (Including myself). That being said, one can truly appreciate the care and thought put behind the instrumentals from this album. For how much it might initially seem like a chaotic clump of noise, it truly does work itself to fit within the grand design of the album, and while I personally cannot understand the lyrics Lee rips through at a ridiculous pace, I can absolutely get behind the sheer awesomeness of the record's musical prowess along with the physical work and dedication it takes to sustain that kind of scratchy growl. 
It’s impressive to put it simply.
So go check out this up-and-coming group screaming out of the Bay Area, and face Yanluowang, the God of Death, as he decides your fate in this grim afterlife.
`;

  return (
    <>
      {/* Header buttons for sections/pages
    (Check back to see if standard) */}
      <div id="background">
        <header id="page-header">
          <div>\
            <button id="back-button" className="header-btn" onClick={() => navigate("/")}>
                    Back to Today
            </button>
            <button
              id="thoughts-button"
              className="header-btn"
              onClick={() =>
                thoughtsRef.current?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Thoughts
            </button>
            {/* Possiblility for videos/more content button */}
          </div>
          <div>
            {/* <button id = "honorable-button" className="header-btn" onClick={() => navigate("/honorable")}>
          Honorable Mentions
        </button> */}
            <button
              id="calendar-button"
              className="header-btn"
              onClick={() => navigate("/calendar")}
            >
              Calendar
            </button>
            <button
              id="about-button"
              className="header-btn"
              onClick={() => navigate("/about")}
            >
              About
            </button>
          </div>
        </header>

        <section id="center-titleimg">
          <div id="center-title">
            <h1>31 DAYS OF METAL!</h1>
          </div>
          <CoverCard
            subgenre="Under 50k Monthly Listeners"
            text="Sanshi"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="09/27/2024"
          />
        </section>

        <section id="mini-spacer"></section>

        <section ref={thoughtsRef} id="thoughts">
          {/* want this to be pulled from area ben can write in */}
          <Card
            title="Ben's Thoughts"
            text={benBlog}
            color="rgba(0, 0, 0, 0.8)"
          />
          <Card
            title="Connor's Thoughts"
            text={connorBlog}
            color="rgba(0, 0, 0, 0.8)"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="videos">
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="vk-fGQ0qqd0"
            videotitle="RIPPED TO SHREDS - Force Fed (Official Audio)"
            choice="Force Fed"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="nT8N1gvrhtY"
            videotitle="RIPPED TO SHREDS - Force Fed (Drum Playthrough)"
            choice="Force Fed"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/3yH6gKLL06D59p80yjmhq1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={SpotifyLogo} alt="Spotify Logo" />
          </a>
        </section>

        <section id="spacer"></section>

        {/* Scroll to top button but make sure to add correct copyright */}
        <footer id="scroll-top-button">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top
          </button>
          <p id="copyright">
            &copy; 2026 Connor Stricker and Benjamin Stricker. All Rights
            Reserved.
          </p>
        </footer>
      </div>
    </>
  );
}

export default RIS;
