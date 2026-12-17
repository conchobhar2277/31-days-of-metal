import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/SV.jpg";
import logo from "../assets/logos/kyuss.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Joshy() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `In another effort to connect all of this back to Sabbath, we introduce Stoner Metal to our blogs lineup. Built on down-tuned riffs and fuzz pedals (thank you Tony), this psychedelic powered style had sunk its teeth deep into the metal lexicon before today's band even touched it. This being said, Kyuss would eventually revolutionize the sound.

Famed guitarist and frontman Josh Homme (Queens of the Stone Age, Eagles of Death Metal, Them Crooked Vultures, Screaming Trees, and The Desert Sessions) began his legendary career by co-founding Kyuss (named after the undead deity from Dungeons and Dragons) alongside drummer Brant Bjork. Due to a lack of venue space in Palm Beach, they used to run generators out into the desert to play all-night parties over the heads of local police. This helped establish the laid back regional sound of “Desert-rock.” Sidebar: Connor and I spent our first ten years of life in Phoenix, Arizona where our father introduced us to a lot of the local, much softer desert rock greats (Gin Blossoms, The Refreshments, etc.). Homme succeeded in refining a true low-end sound by plugging his guitar into vintage bass amps, an incredibly innovative strategy for the time. After a thinly produced first album, and a cult classic second album (Blues for the Red Sun), the band would cut their third and most revered album, Welcome to Sky Valley.

How do you make an album “like hell to play on a cd player” (Homme)? Kyuss found their solution by frontloading the first ten songs onto three tracks, with liner notes asking fans to “listen without distraction.” The kings of this subgenre, Sleep, would also employ this strategy in their notorious record, “Dope Smoker.” This unapologetic form of continuity blurs the lines between tracks, adding to the psychedelic or lifted experience, as it all feels like one piece. It is not like that was ever going to be an issue, as the album is a nonstop beatdown into effective riffing and So-Cal inspired lyrics, which feels uncommon given the current stoner metal palette. My favorite track, “Demon Cleaner,” when released as a single, included a B-side called “Day One” which was an instrumental tribute to Krist Novesselic and Dave Grohl (who would be an eventual collaborator in both QOTSA and Them Crooked Vultures) after the passing of Kurt Cobain. To me, this album screams stoner metal in a way that is impossible to measure against its own company, as its sound is so distinctive. The instrumentation transcends the common boundaries in the subgenre by being versatile in environmental appropriateness (I can listen to this anywhere is what I am saying. Officially, this record is one of my absolute favorites of the month.
`;

  const connorBlog = `Doom Metallllll!!!!!!!
Wait that’s wrong let’s try it again
Stoner Metalllllllllll!!!!!
There we go.
Stoner Metal came about by the same means every other sub-genre did, Sabbath. That being, Stoner Metal (Stoner Rock) formed through the doom metal sounds of Sabbath, blended with the sweet tones of psych-rock and proto-metal. While it is not the main heuristic in deeming a band “stoner” or not, the genre references and takes heavy influence on cannabis culture, with bands like Electric Wizard and Sleep integrating marajuana into their lyrics, album art, and titles. Other qualities enjoyed by tokers around the globe include heavy groove metal influence along with low bass and electronic integration, often producing (on average) longer tracks. For the many groups we would be crazed to cover, we want to go take it back to 1994, with the hell-sent blues touched stoner metal masterpiece featuring Josh Homme on the guitar:
Welcome to Sky Valley
Kyuss, formed in Palm Desert California back at the tail end of the 80s, these cats spent almost a decade forming a “what-if?” band that had the potential to take metal by the horns. Endorsed by Kurt Cobain, the four man troupe might as well have created a grunge album the way they abuse that distortion, but that would be an oversimplification. You see, Welcome to Sky Valley crafts itself around a few stoner metal signatures, that includes clean tones in the guitars and heavy drums. So even with the distortion, they continue to spotlight those backing bass parts of which tickle the ears. Not unlike other famous stoner groups, they don’t rely on scratchy, screaming, bellowing vocal direction to carry the album. Instead they choose to mix between (what I feel) a particular range of clear vocal tones that add uniqueness (and coherency) to their lyrics. All of this pairs nicely with their vivid imagery of the desert, struggles with addiction, and of course, getting high. Unfortunately (and fortunately), the group would break up over creative differences and internal friction, which would lead to guitarist Josh Homme to form his own group, “Queens of the Stone Age”
This was a surprise for me. Benjamin sent it my way, told me Homme was in the group, and said it was “very good”. He was honestly underselling it. This album, similar to what I have said in the past, rules to the fullest extent. It is a statement in rock n’ roll as a whole, and tears off bits and pieces from several genres including grunge, blues, heavy metal, and proto-metal to melt the face off anyone who dare pick it up at their local record store (It took me no longer than half the first track to send Benjamin the “oh my god” text). To be fair, there really is no better two words to describe something with so much punch, with so much flash, with so much heat. A true “face melter".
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
            subgenre="Stoner Metal"
            text="Welcome to Sky Valley"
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
            youtubeId="B7Ske2eKX2g"
            videotitle="Kyuss - Demon Cleaner (Official Video)"
            choice="Demon Cleaner"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="izzUxHYzN2c"
            videotitle="Kyuss - Gardenia (Live in Italy 1995)"
            choice="Gardenia"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/2NU3mpjBFtZPUYjjT9pJoq"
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

export default Joshy;
