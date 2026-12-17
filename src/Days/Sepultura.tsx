import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/Roots.jpg";
import logo from "../assets/logos/Sep.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Sepultura() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `Just like our last blog, “31 Days of Punk,” this year we decided to use one of our international picks to celebrate our late grandmother, who was from Brazil. If the end of that sentence did not already give it away, the band we are covering today is Sepultura, and their 1996 album Roots. The chaotic group coming from Belo Horizonte would initially be poorly received, only to later become a powerhouse in the realm of extreme/groove Metal. 
The first spectacular element that caught my ear was in the percussion, done by Igor Cavalera (two tracks were recorded by Korn drummer David Silveria). Beyond the standard kit, Igor played other percussive instruments including the Djembe, Timbau, and a rusted propane tank. When people call this “groove-metal,” I believe that they are specifically referencing the structure that Igor builds in his rhythm section. To segway, the coolest part of this album undoubtedly is its connection to indigenous people’s of Brazil, which Sepultura did by recording and touring with the Xavante tribe. You hear the incorporation of their Datsi Wawere healing ceremony chant in the song “Itsári” (meaning “roots”). The vocals across the project are surprisingly in English, with a mixture of Portugese and the already named Xavante language, all delivered in a beastly growl by frontman Max Cavalera. This is a double-album, so in its hour and twelve minute run time you are hit with strong tracks such as “Ratamahatta” and “Ambush” that made me shake my car as I couldn’t stop headbanging. My favorite song though is the final track in the album, “Canyon Jam” which was an improvisational acoustic recording outside of Indigo Recording Studios in Malibu. Without the name, the first couple pops that hear (acoustic hits, not gunshots) provide the echo necessary for the landscape's context. This jam eventually forms into this spacious, meditative atmosphere backed up by the sounds of the night (Crickets and such). It is hypnotic in the best way possible, and a quaint way to finish off a truly epic album, both musically and culturally. 
`;

  const connorBlog = `Given a lot of the artists Benjamin and I cover on this blog are normally from America, we always enjoy spending a few days highlighting the amazing talent hailing from all corners of the earth. On top of that, today’s choice comes from our Grandmother’s birth country of Brazil! So this one is for her.
Starting in 1984, Sepultura comes from Belo Horizonte, Brazil, and with them they bring the sweet blends of Death, Thrash, and Groove metal (a subset of thrash metal that slows down the tempo to build rhythmic riffs meant for head-banging). Sepultura was formed by the brothers, Max and Igor Cavalera and backed by Bassist Paulo Jr., who have spent the last 40+ years ripping out 15 studio albums that continue to innovate on their early raw thrash metal beginnings. While I am sure their lyrics being mostly in English have some effect on their quick integration into the collections of American metal-heads, their incredibly raw power as a group is what holds this band as legends to the world, and is truly impressive to the fullest extent. That same power, which is exemplified on their best selling album:
Roots
Over 2 million copies sold worldwide this icon in metal history does not just appease the masses with its pure energy, but really makes itself distinct through the integration of their native language, Portuguese, which is strung throughout the record (and my personal favorite part) along with the generous use of Brazilian percussive techniques, indigenous chants, and other traditional Brazilian folk instruments. It not only allows the world to experience the musical history of Brazil, but it also helps define the atmosphere within the album. In fact, the song “Itsári”, which is entirely indigenous chants, was recorded with the Xavante tribe from Mato Grosso, Brazil. 
Raw, righteous, powerful, energetic, phenomenal to the nth degree, extraordinary, and that's not even scratching the surface for the listening high that I experienced from this 16 track marathon of a record. While its inclusion of traditional Brazilian instruments and sounds is undoubtedly the jewel within this metal crown, it’s hard to say I have had a more enjoyable experience this month thus far (I say this every time but man each day just continues to impress me so much). My immediate thoughts were “Wow this sorta has those Slipknot vibes but with only the screaming vocals of Corey Taylor”, but with Slipknot’s debut in 1999, it’s Corey Taylor who should be compared against the might that is Max Cavalera’s dominant voice. I think what really stuck out sound wise was the very clear distinctions between each instrument, allowing the full range of frequencies to fill my head without mixing into a pile of random noise. I mean, it’s enough spunk to make me want to punch through a wall or destroy my hands on the dashboard as I try to drum along to their sick patterns. There are not enough words in both the english and portuguese dictionaries that would allow me to express my sincerest commendation of this album. 
Down to its core I think anyone and everyone can find enjoyment from some part of this record, and Sepultura delivers such quality packaged by incredible musical direction, production, and ability, that it is undeniable they are true metal colossals.
I love you Grandma.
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
            subgenre="International"
            text="Roots"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="03/12/1996"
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
            youtubeId="6K8v_CUeAp4"
            videotitle="None Available :("
            choice="Canyon Jam"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="NiwqRSCWw2g"
            videotitle="Sepultura - Ratamahatta [OFFICIAL VIDEO]"
            choice="Ratamahatta"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/5JjnPCfpp6redrkKpXZAs8"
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

export default Sepultura;
