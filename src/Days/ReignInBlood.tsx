import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import albumcover from "../assets/Album-Covers/RIB.webp";
import logo from "../assets/logos/slayer-logo.webp";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function ReignInBlood() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `For our Thrash Metal day we decided to celebrate 40 years of Reign In Blood, Slayer’s third album that, to many, is hailed as their best. I would personally like to attribute this accolade solely to vocalist Tom Ayara’s iconic scream in the opening track, “Angel Of Death” but we all know that would be inaccurate. This album provides more punch than just about every metal installment before it, in a mere 29-minute package. There seemed to be this fight for speed at the time, as Metallica’s historic release Master Of Puppets had hit the shelves less than a year prior, with whirlwind tracks like “Battery” and at the time of recording, Slayer was in a heated feud with Napalm Death over a claim that ND could play much faster. This led to the speedy track, “Necrophobic.” To peek back at the meaning of Thrash Metal, it is no surprise that the status of these bands leaned heavily on how fast they could play. 
I was hit by the power of Slayer through their following album, South Of Heaven, in which the band would take a swing at slowing things down. I do not recall what state of mind I was in at the time, but regardless, I was blown away. Contrary to many of the metal albums I had heard in my past, Slayer was able to create a very distinct soundscape, immediately immersing me in the hellscape formed in their mind. Compared to their brothers in the big four (Metallica, Megadeth and Anthrax) Slayer always seemed to stand out to me. They had to be the most hardcore, the most demon-like. They’ve shoveled this bad-boy attitude into the modern day, coming under more recent scrutiny for “mistreating” their fanbase. Which leads me to my next point.
As a jam-band fan, I have always put a lot of affection towards the communities that surround these groups, no matter the genre. A strong fanbase can promote and extend the legend of these musicians, and completely change what the band’s live environment looks like. Slayer had a wildly devoted fanbase, and still does. The staple call for a fan, no matter if the band is playing or not, is to just shout “SLAYER!” A ritual that, while hilarious to the outsider, is very much a real reflex of dedication. 
To close, Reign In Blood finds itself at the great crossroads for Slayer. They were finally in the mainstream, and every decision that would follow was now in the eyes of the mass audience. The production alone (which was partially done by Rick Rubin) is a great representation of their focus on a tight product. Thrash was not just fast-noise. It now had nuance and style, without sacrificing what every fan truly desires, to wring their necks out headbanging to “Jesus Saves.” That’s Slayer for y’all.`;

  const connorBlog = `I have never done speed before. I will never do speed in my life.
However, if someone came up to me and asked what album I think could epitomize the feeling of shooting speed, I would say 3 words.
Reign.
In.
Blood.
Now, let’s take a minute to talk about thrash metal. Thrash metal is defined by Cambridge Dictionary as “a very fast type of heavy metal music, that also has some features of punk rock”, but that is both entirely vague and cannot fully encapsulate a sub-genre so important to the introduction of metal into the mainstream. Now thrash metal by my account is…
A very fast type of metal, that also has some features of punk rock.
Yep. That’s what it is. 
It’s a sprawling combination of pulsating drum patterns below a raging sea of wiring guitar parts and notably high pitched vocal screaming. If you kept up with 31 Days of Punk back in 2025, Benjamin and I highlighted punk’s absurdity when it came to musical direction, keeping listeners on their toes and trying not to blend into “just noise”. This is mirrored in the signature speeds and tempo changes of thrash metal. Now it would be deemed offensive to die hard fans of either genre to tie similarities between the two, but 80s punk and thrash from a musical, lyrical, and social stance were not so different as their followers wanted to make it seem.
Now what’s different then? Well, this is metal at the end of the day, and while it has its fair share of blows directed at Reagan, social inequalities, economic disparity, along with perspectives on youth angst, they took inspiration from the dark imagery of their predecessors and etched lyrics often involving satanic rituals, demons, war, religion, and death. This was what hooked the angry, the frustrated, the rebellious, and the curious to (not dissimilar to punk) give themselves to the music and bang heads with their like-minded companions in clubs around the world. It is the iconic movement that sparked the dinner table arguments of “Who’s the best of the big four?”, “Do you really prefer the politically charged 'Master of Puppets' over the masterpiece that is 'Ride the Lightning'?”, “Is Dave Mustaine better than Kirk Hammett?”, and of course the end of meal toast to what is often described as the greatest thrash metal album of all time,
Reign in Blood, by Slayer.
28 minutes and 55 seconds. That’s the length of this monument in metal history, almost as if they continued to record until they physically couldn’t play it faster. But they didn’t do that of course. In fact, this album was co-produced by Rick Rubin, serving as Slayer’s 3rd entry into their discography, and would also be the first album recorded by a non hip-hop group at def jam records. Released on January 1st, 1986, the album features 10 colossal tracks that packs every punch the tag team of Kerry King and Jeff Hanneman wanted to throw. A notable feature of the album is its distinct lack of reverb, which Rubin ultimately used as a way to shape the sound and keep the album length compact, focusing primarily on the speed and clear tone of the riffs and vocals. A crowd favorite is the legendary scream Tom Araya cries at the beginning of the album which was said to be “instinctive” and according to interviews, was his first take. The album would go on to be certified gold by sales figures, now ranging within the 700,000 rangefor copies sold just in the US.
Slayerrrrrrrrr!!! I fell in love with Slayer through their 1988 release, 'South of Heaven', but after experiencing this album front to back, it’s gonna be hard to choose a favorite. It truly finds its way to stay consistent in that awesome “thrashing” sound, while also keeping every track distinct enough so as not to mull them over as a lazy blend of noise. It’s the perfect record to turn your speaker up past the max and punch a hole through the wall, and all the while you will be breaking your voice to lyrics of powerful criticism toward fascists beliefs, nazi experimentation, blind devotion, and as expected, dark fantastical imagery detailing the apocalypse. I mean it is simply one of the most epic, loud, unapologetic metal albums I have ever listened to, leaving me satisfied with its short run-time, but ready to turn the volume up and rip the album again.
So happy 40th anniversary to Reign in Blood by the gods of thrash metal themselves, and with their generous hearts they offer you 29 minutes of unbridled adrenaline.`;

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
            subgenre="Thrash Metal"
            text="Reign in Blood"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="10/07/1986"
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
            youtubeId="Y9twE4m8yUg"
            videotitle="Necrophobic (Live 1986)"
            choice="Necrophobic"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="mK5aLPy8zJs"
            videotitle="Jesus Saves (Live from New York)"
            choice="Jesus Saves"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/2DumvqHl78bNXuvU9kQfPN"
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

export default ReignInBlood;