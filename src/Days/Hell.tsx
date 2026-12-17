import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/WOJ.jpg";
import logo from "../assets/logos/hell.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Hell() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `The first thing that enters your ears upon pressing play on Helloween’s debut Walls of Jericho, before the power riffs and Maiden-like vocals, is a tv spot intro for the movie “Halloween III: Season of the Witch” which is cut with static and Billy Joel’s “Tell Her About It” which caught me completely off guard. Fittingly, this album was surprisingly in touch with its time, not totally attempting to diverge into fantasy like many of its brother groups. I will touch more on this in just a moment, but first, the band.

Kai Hansen (vocals and guitar), Michael Weikath (guitar), Markus Grosskopf (bass), and Ingo Schwichtenberg (drums) formed this group in Hamburg, Germany back in 1984. Hansen found producing these fast instrumentals while singing was too rigorous a task, so after this album (The only one with Hansen on vocals till their 2021 self-titled album) they recruited Michael Kiske to sing for the band. 

Today we are covering speed metal, which as the name implies, leans into the fast lane. It is of course easy to imagine what speed instrumentals sound like, but how do you cover that in your voice, to match this flow that the rest of the band has created? Hansen did so by exaggerating that rhythm of his vibrato, working his voice as something more tactile than the everyday pop singer of the time. This band would only be considered “speed metal” for this album, until eventually graduating into the newly formed subgenre, power metal, of which they were trailblazers in. The distinction is in those symphonic, neoclassical elements woven into the music. There is larger orchestration to this music, and with that comes theatrics usually. The “Power” is in the perceived size and weight of this band. Walls of Jericho gives us a retrospective, stripped down view of this band, that to me gives this music a much sharper edge. 
`;

  const connorBlog = `My god I love Iron Maiden so much!
Wait sorry I meant those first few Metallica records actually…
Wait my bad y’all, I actually meant Dragonforce…
Hold on, what am I talking about? Why am I even bringing these guys up?
Speed Metal. Popularized in the late 70s/early 80s, it transformed heavy metal by pairing the aggressive speed of thrash with melodic guitar ballads and opera-esq vocal melodies. It has since been wielded by several popular groups, such as Dragonforce, Motorhead, and Venom to further innovate on the sound, making it very distinct in the realm of metal sub-genres. Above all else, it is a genre built up by consistency in its ever-so righteous sound, that of which is very much shown in Helloween’s debut record:
Walls of Jericho
It’s one thing to play heavy metal fast. You just pick up a few guitars and turn the distortion down while hacking away at two notes until it just works out right? Well I can only assume so as I have no experience whatsoever in forming a group capable of such profuse awesomeness. Screaming out of Hamburg, Germany at both the beginnings and what many would call the peak of power/speed metal, comes Helloween with all their tricks. For how dated this group might be, they show (funny enough) no signs of slowing down. To date they have released 17 studio albums and continue to beef up and change their lineup so they may bless the globe with their cheesy titled songs and crazy features (“Flight of the Valkyries" is featured in Gorgar). On top of their stacked resume spanning over 40 years, their debut, Walls of Jericho, (among being a speed metal icon) is often cited as the first true power metal record, with its generous use of clean vocals and over the top energy. To support this incredible claim, they pack the album with 14 rippers meant to demolish the speakers in your $400 headphones. While they continue to spit out lyrics covering Satan, the underworld, and of course some good ol’ dark fantasy, these guys shine in their vocal prowess. Kai Hansen being the banshee on the other side of the microphone, takes the already popular high pitched sound that many-a proto-metal group likes to abuse, and truly brings it to a new limit, setting a bar for all the other power/speed metal groups to come afterwards. They might be old, but nothing is gonna slow these cats down.
When Benjamin had suggested covering these guys, I honestly thought he was kidding. I thought the band name was ridiculous and frankly was convinced they were ripping off Iron Maiden in respect to their musical direction. While I haven't been convinced otherwise on the name, I was simply ignorant to the incredible energy displayed by these German rock stars. The album, while yes, absolutely uses the same building blocks we see with Rainbow, Maiden, Dio, and other power/opera/speed metal groups, blew me away by sheer operatic power. I mean they were mixing in bass solos and guitar melodies of such incredible intensity and beautiful consistency that my ears might as well have started dancing. That, paired with the raw energy pulsating throughout the album brought me to a new level of appreciation for power/speed metal, and I could instantly tell that these guys were probably just as crazy live as they were in the studio, because how could you contain that kind of vitality to a recording booth. 
All in all, I thoroughly enjoyed the record, and I will continue to scream “Heavy Metal, Heavy Metal” until I am lucky enough to experience Helloween live.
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
            subgenre="Speed Metal"
            text="Walls of Jericho"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="11/18/1985"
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
            youtubeId="Bvlu1uVgUMo"
            videotitle="Helloween - Heavy Metal (Is the Law)"
            choice="Heavy Metal (Is the Law)"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="-66kpPJWiVc"
            videotitle="Helloween - Walls of Jericho, Metal Invaders, Ride the Sky | Live at Budokan 2023"
            choice="Walls of Jericho/Ride the Sky"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/1tBDMU6WGJTMkKk2w2jgdR"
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

export default Hell;
