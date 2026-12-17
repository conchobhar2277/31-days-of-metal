import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/Set.avif";
import logo from "../assets/logos/BT.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function BT() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `What is Swamp Metal? Well, our neighbors over in the deep south were running punk bands up and down the streets of Savannah, Georgia when they decided to coin the term. It is generally used as a reference to their region, rather than the style. That being said, most of what we are hearing from these bands comes from sludge metal stuffed with punk influence. Culturally this did something very special. It provided this genre to a whole group of people who were overshadowed/underrepresented in this space, and along came Black Tusk

2011’s Set the Dial became the apocalyptic powerhouse of this band, produced by the so-called “Godfather of Grunge” Jack Endino. I say apocalyptic because every song is about the end of the world, fitting considering all the talk about the supposed Mayan end times that were marked for 2012. In another representation of their individual ties to the south, all these members worked blue collar jobs in Savannah, while still touring heavily for around 5 years prior to this album. This workingman element has led to one of the most dedicated fan bases in metal, supporting a very successful career in the current day.

The most obvious divergence here from the metal norm is in the drumming. Fast, tempo driven punk percussion to feed vocals that, rather than gurgle, frontman Andrew Fidler shouts in another ode to the punk style. I personally found this album to be a refreshing palette cleanser in the middle of this heavy month. An appropriate pick to pay homage to our last blog, “31 Days of Punk.”
`;

  const connorBlog = `Bubble-Grunge, Seapunk, Fidget house. 
What do these words mean? 
No clue.
We as a society seem to find pleasure in placing our media into as many boxes as we can make up, and whether you dig that or not is fine but one can’t help but find it a little amusing.
So Swamp Metal…
An unofficial classification, but one commonly used among metal heads to describe groups formed in the deep south region of America, and most often collides directly with Sludge Metal in regards to sound (slowed doom-esq vibes, fast transitions paired with “sludgy” guitar parts) which we will cover on a later date. I encourage you to look into the handful of groups that come up upon searching “Swamp Metal” (including sludge favorite, Acid Bath), but for today we have chosen a group out of Savannah, Georgia: Black Tusk.
Formed in the mid 2000s, these guys are who many consider “the founders of Swamp Metal”, blending heavy sounds with an onslaught of high octane vocals attacking from every direction. This, of course, is paired with slow, sludgy riffs, but what’s fascinating is in my brief time listening to this 3-piece army and a few other artists that have been deemed “Swamp Metal”, the sub-genre’s most defining characteristic is the introduction of punk qualities into heavy metal. Now this is not the first time groups have blended the genres to innovate on their respective styles and sounds (Something we see with Suicidal Tendencies and Black Flag), but it is absolutley what makes this genre distinct in respect to its common sludge comparisons. Black Tusk takes this one step further by having every member encapsulate you with vocal shrapnel. That is just my ridiculous way of saying that every member of the band sings, and each with their own signature style that allows refreshing changes in the musical direction of each track. This of course is exemplified in their 10 track, 2011 release:
Set the Dial
There is nothing ultra-special about this album. It checks all the boxes in regard to that heavy metal sound, and for how impressive a 3 piece band across any genre is, I don’t intend to focus on that. So why choose this album? Well in 2014, the founding bassist and vocalist, Jonathan Athon, passed away due to a motorcycle crash. In the aftermath of his passing, the band took a brief hiatus before their 2016 return, but in that time had a major shift in sound. This wasn’t necessarily bad and they stay true to a lot of those hardcore and sludge elements they exhibited in previous records, but many in the community are quick to point out the certain punch the band had before, not just in their energy, but in their incredible production. The band continued and channeled their grief into a more raw and hardcore musical direction, but still keeping their wild energy on stage and in the studio. So while Set the Dial might not be doing anything out of ordinary in respect to Black Tusk’s discography, it certainly holds weight as the final album to showcase Athon’s fat, crawling, heavy bass that shook countless heads, which in my opinion, is ultra-special.
I will say above everything, this short dive into Swamp Metal has piqued my interest not just with Black Tusk, but with other groups such as EyeHateGod and Acid Witch. This “punk” energy that just exploded in my ears is right up my alley, and screams with innovation that was just incredibly refreshing (especially given the genres overlap so much). Again, was I wowed by it in comparison to heavy hitters like Roots? No, but also why compare at all? This album is great in its own right, and by all means introduced me to a new sub-genre I can already tell will frequent apple music search history, as well as a killer new band to explore.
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
            subgenre="Swamp Metal"
            text="Set the Dial"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="06/28/1994"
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
            youtubeId="triLLSTXd8w"
            videotitle="None Available :("
            choice="Carved In Stone"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="wzx-nsq6Fzk"
            videotitle="Black Tusk - Brewing the Storm / Bring Me Darkness | Roadburn 2012"
            choice="Bring Me Darkness"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/1kzurlzEJpDwdaCJF1qFAc"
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

export default BT;
