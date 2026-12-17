import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/LAD.jpg";
import logo from "../assets/logos/IM.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function LAD() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `“We shall go on to the end. We shall fight in France. We shall fight over the seas and oceans. We shall fight with growing confidence and growing strength in the air. We shall defend our island whatever the cost may be. We shall fight on beaches, we shall fight on the landing grounds. We shall fight in the fields and in the streets. We shall fight on the hills. We shall never surrender” - Winston Churchill

What you just read is the intro to Live After Death, Iron Maiden’s esteemed live album. This quote is shortly followed by the song “Aces High” which appropriately is about the Battle of Britain. Maiden had this recorded at the tail end of their “World Slavery Tour,” a reportedly exhausting run through 1984-85. Three of the four sides come from their show at Long Beach Arena, with the fourth done at London’s Hammersmith Odeon shortly before. This album, which featured a concert film alongside it, has no overdubs or strong polishes, meaning that all this exhaustion and band turmoil is right in the listener's ear. Regardless, it doesn’t stop this record from being larger than life. 

Connor and I got to see Iron Maiden play earlier this year at the Alamodome in San Antonio, Texas, to which there really is no comparison. They are a hard live band to beat. Every aspect of their show is so refined and outrageous, from stage theatrics to vocals to setlist they make sure the crowd is never turned away from them. And the fans of course give it right back to them, creating this sort of countercultural meccha that follows them wherever they play. That being said, to make this record/film was one of the greatest gifts metal gave to the world. 

Sidebar: One of the unsung challenges in the making of a great live record is the title, to which there are so many contenders. Thin Lizzy’s Live and Dangerous, J. Geil’s Blow Your Face Out, etc. But Live After Death, that may top them all. I cannot completely explain it, but everything about that title is so perfect to me, and so emphatically Maiden. Songs include classics from their discography like “Run To The Hills” and “Hallowed Be Thy Name” but also feature their drawn out, folkloric material such as my favorite, “The Rime of the Ancient Mariner” (Fun fact: I wrote a paper on this song for a college english course once). The ginormous attitude and power of this band is well shown through their recorded material, that is expected, but it unfortunately falls into the disconnected fantasy of the worlds/stories that they are trying to build. Live After Death is very real, and it brings Maiden right to your face, so go listen, and get your bones shaken.
`;

  const connorBlog = `Iron Maiden.
In no (after) world could we ever do 31 days of Metal and not include the metal gods from East London. These guys need little introduction. Known for their extravagant productions supported by their maximum octane sound, they have been non-stop since the mid 70s, forging an army of followers to both condemn and praise their iconic mascot, “Eddie”. 
The original lineup consisted of 5 members including Paul Day as the lead vocals, Steve Harris on bass guitar, Dave Sullivan and Terry Rance on electric, and Ron Matthews on the drums. Now for a Maiden fan, I did not know there was an age in which the legend, Bruce Dickinson was not fronting the group, but as the decade changed, Bruce was brought along to rip Iron Maiden into the new age of stage performance. This is where Maiden truly got their edge, with Bruce having the innate power to grip an audience by their tongues and craft atmospheres so incredible the name “Iron Maiden” would spread like wildfire. Not to mention from ‘81 to ‘84, they would release 4 albums (like truly amazing metal albums), quickly beefing up their setlists with songs of holy wars, of rituals, of historical fiction, and of course, dark fantasy. To bestow this uncontainable energy upon the world, Iron Maiden went on their “World Slavery Tour”, releasing a live recording of their Long Beach, California performance titled:
Live After Death
Maiden was at the peak of their Powerslave era, spewing out sets formed by the screamers of their debut, “The Number of the Beast”, “Killers”, “Piece of Mind”, and my personal favorite Maiden album, “Powerslave”. Not only do they hypnotize the people of Long Beach with their electric renditions of “Aces High” and fan favorite “The Trooper”, but over the course of two shows and four nights (with some of the recording being done in London) they are able to encapsulate this insane energy they are known to have on stage into a short 2 hours. The album was produced by Martin Birch, who captures the flailing sounds of drums and guitars, framing them around Dickinson’s booming voice in order to prevent a loud clump of sprawling noise and sequencing the recordings together to feel like a single show. However, the jewel in the crown is really the stage production. The stage was outfitted with a dark, Egyptian themed array of items lit by fire and spotlights, with a larger than life mummified Eddie piercing out the middle of their setup. A standalone VHS tape would be released shortly after the album, giving fans footage of the Long Beach shows to fully encapsulate themselves in a night of true Maiden awesomeness. The album gave those ignorant to Iron Maiden’s early, yet triumphant reign over metal heads across the globe, a true taste of what a Maiden gig was like, marking it as what many online would say is not only their best live album, but one of the greatest metal live recordings of all time.
I sit here writing this, contemplating what words I could use that would even come close to accurately describing what experiencing an Iron Maiden show is like. All the while I stare at the “Aces High” Eddie poster hanging from my wall. 
I mean growing up Maiden would come through our local venue every couple of years, but we continued to pass them up as we just weren’t all that into metal. But as time progressed, through friends, their fathers, and my own curiosity, I quickly understood the reason these crazy people continue to worship this institution of metal. Lucky enough, Benjamin and I finally got to have our Maiden experience earlier this Fall, and I can absolutely vouch there is truly nothing like it. I have never been to a show with such care behind their own performance especially at an older age, but also with making sure everyone in this 60,000 seat Alamodome was fully encapsulated in the constantly changing atmospheres that made up their over the top theatrical performance. It is nothing short of a modern spectacle that I believe everyone should be required to experience at least once. 
All that being said, this album impressed me. I’m a sucker for live albums, and that really is in regard to hearing the passion behind an artist as it can sometimes be hard to convey that through the studio. Maiden is no exception to this, as it is undeniable that Bruce sounds like this is his last show he’s ever gonna play, giving it all to the fans through the pulsing energy of the overhead speakers. Even better, you can hear them mess up, which for anyone should be less of a knock on the artist and more of a commendation for playing live, showing off their real talent as artists instead of hiding behind a backtrack. 
To keep it short, if you have never experienced Maiden, take this as your sign to do so as soon as possible. If you’re still skeptical about them, go check out Live After Death and bathe in the beautiful theater that has entranced millions around the world.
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
            subgenre="Live Metal"
            text="Live After Death"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="10/14/1985"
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
            youtubeId="Qb30ZMeNh8I"
            videotitle="Iron Maiden - Rime Of The Ancient Mariner (Live After Death 1985)"
            choice="Rime of the Ancient Mariner"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="Ia025YXjads"
            videotitle="Iron Maiden - Revelations (Live After Death 1985)"
            choice="Revelations"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/23PV9dzFNecrQuJwb23w9p"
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

export default LAD;
