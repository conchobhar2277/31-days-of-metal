import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/TT.jpg";
import logo from "../assets/logos/skourge.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Skourge() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `Taking it down to H-town, our home base, with genre-blending metal group SKOURGE and their 2023 debut album Torrential Torment. Beyond just being from Houston, this album was an appropriate pick based on our blog history, as it conveniently mixes Hardcore/punk with the sounds of death and thrash metal. The lineup includes members from other projects such as Narrow Head and Fugitive, both of which come from Dallas. 
Unsurprisingly, this album packs a strong punch, leaving zero room for air. Clocking in under 30 minutes is an impressive feat alone, but on an 11 track project it feels like they themselves are trying to drown you with the product, which is a weird way to describe this album. Rather than leaning on technicality and flashy solos, the songs allow for a major juxtaposition between chunky bass and piercing guitar tone. I firmly enjoyed listening to it to say the least. Nothing about the album feels overly invasive, and there was no point in which I wanted to pause or take a breather. Vocalist Seth Gilmore (Fugitive) may have my favorite growl that I have ever heard, convincing me that he might actually be the demon drawn out on the cover (Joe Chatt art). 
To harp more on its delivery, I am often cautious of metal that sounds like “too much.” A subjective standpoint of course but like many others this abrasive sound sometimes feels like a blanket over any sort of instrumental impression that I might gain as a listener. I am pleased to find that this album treads that line well between what is noisy, and what is clear. 
This album was in the rafters for about ten years, as the band started playing in 2013 with various EP releases over the course of the 2010’s. A common theme we will explore over this month is the incredible community aspect of this music, given its dark themes. This album, to me, represents all the dark parts of daily life, whether it be hunger, sickness, financial distress, etc. but not without its silver lining, that we are all here together, and that these struggles are part of the shared human experience. I don’t want to make my interpretation of this album seem more pompous than it really is. Torrential Torment is badass, so go listen to it.`;

  const connorBlog = `While Benjamin and I are from a northern suburb of Houston that most would definitely not consider a part of the city, we take a lot of pride in H-Town and the seemingly infinite amount of musical talent it provides to the world from every genre in the book. 
So today is one dedicated to the city we like to call home.
Skourge is a group that the people just can't decide what box to put in. Some say hardcore, some say Thrash, some even say Death but the grand majority would say they are a crossover between all 3, which is very apparent in their music. 
Formed in 2014, these guys have been slashing their way through the underground scene around the city and state, and while doing that the members, including Seth Gilmore, Chainey Lim, Jacob Duarte, and Carson Wilcox have been participating in other projects like Narrow Head and Fugitive, bringing their collective experience back to elevate Skourge to new heights. This is exhibited on their 2023 release:
Torrential Torment
A high octane, heavy, corrupted, gritty, fast punch in the face of an album which interestingly enough, you can truly pick out those distinct sub-genres and the band’s equally as interesting take on blending elements from each. Like we have talked about in previous days, those fast guitar parts and heavy lows of the drums and distorted bass make up an atmosphere that when paired with themes of the dark apocalypse and rebellion would definitely spark the opening of pits around the state of Texas. It booms in your ears and shakes your head, but you’ll still appreciate the sheer power behind its vocal melodies.
I personally can’t be more proud of these boys from Houston, which gave me a fun 29 minutes of jumping around my room and throwing my head back and forth while I put off studying for finals. It gives similar vibes to albums like Reign in Blood in the sense that it wants to build a particular space for listeners, and that is done through its amazing production along with its impressive instrumentals. 
If you are looking for a hardcore album, this is you. If you are looking for a death or thrash metal album, this is you. If you are just looking for something to unapologetically rock out in your room to the fullest extent possible, this is you.
Hell yeah Houston.`;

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
            subgenre="Houston"
            text="Torrential Torment"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="03/10/2023"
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
            youtubeId="NtVcKwZxq3E"
            videotitle="None Available :("
            choice="Voice of the Soul"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="NtVcKwZxq3E"
            videotitle="None Available :("
            choice="Flagellation"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/15oMALMnWU9JcWxrEmCn8s"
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

export default Skourge;
