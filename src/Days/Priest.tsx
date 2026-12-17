import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/SC.jpg";
import logo from "../assets/logos/JP.webp";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Priest() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `Before we get to the album, I want to revisit Birmingham in the late 60’s, to find a bassist named Bruno Stapenhill, who after hearing that a local band had just switched their name to Black Sabbath, suggested a makeover for his own band, taking inspiration from the Bob Dylan album John Wesley Harding, which includes a track called “The Ballad of Frankie Lee and Judas Priest” about a mysterious figure (Judas Priest) who leads Frankie Lee to his downfall. By the time legendary frontman Rob Halford joined, the name was solidified. 
Fast forward to 1978, the band is giving themselves yet another makeover, this time in terms of style. Rather than focussing on darker blues/prog music, they began experimenting with tempo and a much heavier sound. It is the only album that every member has writing credits on, likely leading to this new, very different direction for the band. Of course, this album would reach national fame in their 1990 lawsuit which insisted that subliminal messaging in the cover of Spooky Tooth’s, “Better By You, Better Than Me” led two teenagers to shoot themselves. One unfortunately succeeding and the other permanently disfiguring himself. The outcome of this case would critically shape the public's perception of Metal music and its influence on the youth (This is around the time of the satanic panic). The case would ultimately be dismissed, as there is no evidence to suggest that subliminal messaging in various LP recordings is real (I would highly suggest checking out the documentary series “Into The Void” which has an episode going over this).
My thoughts? This album is an unsung masterpiece in Metal music, defining a new era for the subgenre that would lead to thrash and speed gods. In tracks like “Beyond the Realms of Death” and “Fire Burns Below,” there is a clear soundscape that the band is trying to form, leading me to space out and fall in the trance of the Judas Priest. This is all without sacrificing the fist pumping reaction I get when listening to any Priest song. Beyond the music, this is one of my all time favorite Metal album covers and titles. Stained Class, what a statement.
`;

  const connorBlog = `Released at the end of the 70s, Priest had already invaded the United States’ population of angry youngsters with their gloomy 1974 debut, Rocka Rolla, and their roaring second album, Sin After Sin. So what makes this 3rd album so different? 
Well, other than a more experienced band coming out with 10 tracks fitted with some of the dirtiest guitar solos and craziest drum rolls to come out of the 70s, Stained Class would be the main topic of a 1985 tragedy, eventually moving to threaten freedom of speech within music across the country. 
In Nevada, year 1985, two young men had formed a suicide pact after heavy drug and alcohol consumption. While one had gone through with the pact, the other had lived, although having disfigured his face in the attempt. This would lead to a lawsuit being filed by the families of the boys in 1986, citing that they had been listening to Stained Class before the incident and were encouraged to perform such actions through subliminal messaging, particularly within Priest’s cover of “Better By You, Better Than Me”. They had also made note of the album cover, which they claimed features an individual being shot through the head (although the artist behind it revealed it is an metallic android with a beam of light shooting through it). Now the reason this wasn’t immediately thrown out as protection under freedom of speech was that the family’s lawyers had a sound engineer and psychologist argue that you could hear the message “Do it” multiple times throughout the song within a slowed down, computer enhanced version of the track. The psychologist had said these kinds of cues could have prompted the boys to make such actions. The case would last for around 3 and half years with the actual trial and verdict coming in 1990 and lasting around 6 weeks, ultimately ruling in favor of CBS Records and Judas Priest finding that the plaintiffs could not produce evidence to suggest intentional subliminal messaging that would cause the death. 
This is a wildly interesting case, and it stood to change freedom of speech around the country, given one could distort a recording and argue that it was this subliminal messaging that affected their actions or others’. I highly recommend looking more into it if you are interested (Hulu has a docu-series, “Into the Void”, which has an entire episode focused on this case).
Now for my personal thoughts on the record, righteous doesn’t even begin to describe it. Rob Halford (as he continues to do to this day) pierces the soul with his electric voice, and is possibly the only lead on the planet that can truly soothe your mind over such aggressive patterns that would normally send it spiraling into madness. It doesn’t just hook you in with the first 20 seconds of chaotically perfect drum rolls and guitar riffs (Exciter), but it keeps you there with the melodic chords of poetic ballads detailing the afterlife (Beyond the Realms of Death). I mean I just get goosebumps even thinking about it, and as I mentioned earlier, you still get that clear-as-day metal feel with subtle homages to their proto-metal British colleagues. 
It is almost a shame we are covering this album so early on because it is just too good not to save till the end, but then again, it’s just too exciting not to become impatient to experience it.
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
            subgenre="British"
            text="Stained Class"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="02/10/1978"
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
            youtubeId="DeTO9MmVch8"
            videotitle="None Available :("
            choice="Fire Burns Below"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="OssCCNiRsyQ"
            videotitle="Judas Priest - Beyond The Realms Of Death (Live Budokan 2005)"
            choice="Beyond the Realms of Death"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/0v6FGuCgvRotTNL1KoX297"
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

export default Priest;
