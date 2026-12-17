import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/TTD.jpg";
import logo from "../assets/logos/infester.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function TTD() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `In an effort to include fans of the genre into the making of this blog, we recruited our good friend and resident metal-head Jackson Downs to make today's pick, and wow did he deliver.

It is 1994 in Seattle, Washington, and if you know anything about the history of rock, then you know that we are at the height of the grunge movement, and the last death of rock and roll (with the suicide of Nirvana frontman Kurt Cobain). But while the grunge aesthetic might’ve been flooding across the world, something much darker was happening in this metal boomtown. Jason Oliver, Dario Derna, and Todd Stevenson, who were all 15-16 around then, formed the band Infester and recorded the now cult classic To the Depths, In Degradation. 

The most infamous part about this album is its vocals, which are likely the most unintelligible of this month's collection. To many this may just seem like distorted muppet speech, but there are real lyrics behind these songs. What I think this does is highlight the great instrumentation that this album has to offer, which includes speedy drums, strong basslines, and effective use of stop-time in the riffs. The album is full of surprises too, such as in my favorite track, “A Higher Art of Immunitable Beauty” where glass harp can be heard piercing through the low sound of this band. Vocal switchups kept me on my toes, not letting the seemingly muddy tone bore me. 

The part I want to emphasize most for those listening, is that you do not have to be a seasoned death metal, or noise metal fan to enjoy this album. I recommend approaching it from a different, more imaginative angle, picturing this album as work of another reality, or fantasy. Rather than this being human, I imagined it as some sort of zombie/demon death choir, and painted a picture in my head that this is a creation not initially meant for human ears. To compare, the microtonal rock band Angine de Potrine is taking the world by storm right now. When I listen to their records, I put myself into the story that they are trying to create, that these are two aliens from some far off planet, here to gift us with their unconventional but catchy instrumentals. The same principle can be applied to Infester. With that in mind, I firmly enjoyed the album and highly recommend, if you are not familiar with this style, to go check it out for yourself, because I think you can have a lot of fun listening to it.
`;

  const connorBlog = `What the hell am I listening to dude.
I’m sorry.
That is an overreaction, but not entirely dishonest to my initial thoughts.
Today we are covering a choice of our metal loving friend Jackson Downs, which for its 54 minute run time, provided me with an interesting look into a vocal style I otherwise would have skipped entirely.
Infester is a teenage group out of Seattle that, to put it bluntly (and to copy the words of about every article I could find on these guys), both their lyrics and their instrumentals are FILTHY. That is, if you can understand the lyrics. Whether you want to classify them as raw black metal or a hybrid with Death metal, that's all fine and dandy, but I truly have never spent the time to delve into a band with such inarguably difficult to depict vocals. Low (very low) growls, snarls, and roars are what make up the album, and from my research, their songwriting follows suit. I mean these guys are dark to their core, with songs about graphic violence, gore, bodily decay, it’s no wonder they try to match that same energy with their gruesome sound. I am not going to delve too much into their song writing capabilities, because frankly I can not understand them, however, judging by the gritty instrumentals, using heavy distortion and transition work commonly found in death/black metal, I can safely assume they achieved the atmosphere they strived to craft. 
Is it something I would personally choose to listen to on my own?
No, probably not.
But at the end of the day that is the fun part of subjective topics, and the fact there is a community that truly does love this vocal style and admire the skill behind sustaining it is what helps to make new and better art. In the same light, a group of 15-17 year olds writing and recording, drawing pentagrams on their drum heads and stenciling guitars with their names, is the shared prologue of many great metal artists, and one can’t help but appreciate that.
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
            subgenre="Jackson's Choice"
            text="To the Depths, In Degradation"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="12/21/1994"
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
            youtubeId="BS2Pb1ynnA4"
            videotitle="None Available :("
            choice="A Higher Art of Immutable Beauty"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="BS2Pb1ynnA4"
            videotitle="None Available :("
            choice="A Higher Art of Immutable Beauty"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/3WWH7Il1EkJTNO9ar0wtxg"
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

export default TTD;
