import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/BE.jpg";
import logo from "../assets/logos/conan.webp";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Conan() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `There is an old viking execution ritual that involves splitting a victim's ribcage from behind and pulling their lungs out like wings, this is called a Blood Eagle. The band Conan thought this would be a fitting title for their 2014 release, and I would have to agree. This album is stuffed with brutal riffs only partially masked by a mighty vocal section. Their original name for the band was going to be Elf Pizza or Pazuzu (huh?) until they settled on Conan, named after the Robert E. Howard’s infamous fantasy character, who is basically a one man army. Today’s pick was partially inspired by our father, who has always been a huge Conan fan.
Founder Jon Davis jokingly labeled themselves as “Caveman Battle Doom,” which funny enough stuck with the fanbase. Now, considering this is a Doom Metal band that we are covering I would be remiss if I did not call attention to Black Sabbath and specifically Tony Iommi, which laid the grown work for Doom Metal to be the direct offspring. Where Iommi tuned down to C sharp, Davis tuned to drop F, which is not typical in their company. Doom Metal instrumentally focuses on a slow, choppy groove, marked in with heavy fuzz/distortion to make the listener feel the power in the music. I think of it as this: where thrash or death metal is like a machine gun, Doom metal is like a cannon. Lyrically this music spans from actual descriptions of demise, to aliens, to love. Conan took inspiration from old adventure-fantasy novels including Clash of the Titans, Jason and the Argonauts, Fire and Ice, and Lucio Fulci's Conquest.
I am personally a sucker for this style, it is bold and I can feel it in my chest. Its tangential counterpart Stoner metal (which we will cover later) captures a similar feel as well. This album does something different in that it makes the listener feel on edge, as if you are the one being hunted. I feel a sense of dread when I listen to the first track, a 10 minute, violent depiction of a battlefield, where language is not the focus, rather it is survival. Put on Conan, and let this album transport you as well.
`;

  const connorBlog = `“Woah.”
The only word to leave my mouth as “Crown of Talons” tested the structural integrity of my room with its sustained, deep, magnificent bass.
Today we cover Doom metal. Characterized by flipping the popular structure of thrash on its head, and spotlighting the drawn out nature of each note, supporting said notes with heavy distortion. While we certainly considered some of the popular doom metal groups such as Pentagram or Electric Wizard (Stoner metal actually… which we will get to), we did a little more research into the subgenre and found the community was recommending this 3-piece band out of Liverpool by the name of “Conan”, catching my eye as I grew up hearing all about Conan the Barbarian from my Dad’s love for the original books and character (Not to mention the covers for these albums are dope. The artist is Tony Roberts and his work really encapsulates that doom metal/viking/fantasy vibe which I dig heavily; pun intended). While they would release their first full length studio album a couple years prior, their refined sound focused entirely on industrial drums and downtuned guitars, with the usual dark fantasy metal themes and Sabbath like heaviness, is fully built into their second studio album:
Blood Eagle
The front for Conan, Jon Davis, has gone on to talk about how Blood Eagle was not meant to have the similar “grittiness” that their first release Horseback Battle Hammer had, but rather they wanted more dynamic transitions in their sludge/doom sound. Per their interview with Metal Temple, Conan wanted it to be a more dynamic spin on Monnos (their first full length album from 2012). The record does absolutely feed into the wants of many doom metal fans, with extensive guitar setups that were clearly designed to be the background characters to the ever so prevalent distortion pedal, which is at the end of the day, the fuel for this subgenre, and does wonders for framing the many themes of this album, centering around nordic brutality and violent fantasy. 
As for my feelings, I already let y’all know at the beginning:
“Woah.”
Truly the only way I can some up my initial and conclusive thoughts about the album. To be fair, it is not necessarily doing anything wildly different from other doom/stoner metal groups, nor do they lay claim to being a molder of the subgenre, but man are they good at showcasing it. It rattles the brain, it shakes the bones, and it sure as hypnotizes the soul with a gory goodness of noise, and as someone who does not tend to lean toward doom metal as an everyday listen, I could not be more excited to explore the rest of Conan’s discography in the hopes to find greater improvement upon an already spectacular performance in this record.
Grab the biggest speaker you can find, go sit atop the highest mountain or graze a bloodied battle ground, and
go
check
out
Blood Eagle.
`;

  return (
    <>
      {/* Header buttons for sections/pages
    (Check back to see if standard) */}
      <div id="background">
        <header id="page-header">
          <div>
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
            subgenre="Doom Metal"
            text="Blood Eagle"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="02/28/2014"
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
            youtubeId="sTP2qg65_S4"
            videotitle="Crown of Talons - Conan (live @ Eistnaflug 2015)"
            choice="Crown of Talons"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="GRPvh6-VATw"
            videotitle="Conan, Crown Of Talons @ Bloodstock 2015"
            choice="Crown of Talons"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/7dwCtNbvDjY4gSeRRrQls8"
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

export default Conan;
