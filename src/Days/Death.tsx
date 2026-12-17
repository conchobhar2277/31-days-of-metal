import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/SOP.jpg";
import logo from "../assets/logos/deathlogo.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Death() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `Contrary to popular belief, the term “Death Metal” did not stem from the Florida band. Rather, it developed alongside their rise. The first major use of the term came from the band Possessed’s 1984 demo titled Death Metal. Regardless, it is difficult to associate any trailblazer more with the subgenre than DEATH. In their tenure, they were not the front-runners of their company, at least compared to metal giants like Judas Priest, Metallica and the like. It wouldn’t be till years after the passing of frontman Chuck Shuldiner that they would achieve their icon status that we now plaster on battlejackets everywhere. Today we are talking about the final addition in that legacy.
Admittedly, I had not listened to Death’s 7th and last album, “The Sound of Perseverance” until just this week. Upon first listen I immediately was taken aback by bassist Scott Clendenin’s progressive instrumentals, shaping a much different sound compared to the previous Death releases. After further research it turns out this decision was really made in the creation of Chuck’s side project Control Denied Roots, which developed tracks like “Spirit Crusher” and “Bite The Pain.” The most obvious divergence from the norm in this album is the surprisingly clear vocals. Death, like other underground metal projects of the era, were turning boys into men with scream-driven vocals that are seemingly unintelligible to the fresh ear. By doing that, they forged a crossroads where listeners had to decide how intense they wanted their listening experience to be. Those brave enough to venture into this abrasive style have found a plethora of great metal music in the modern day, a form almost completely unique to this subgenre. This album still pays respect to the thrash and hair metal influences of the band, while innovating on a style they practically invented, a true metal masterpiece.
But this last album acted as the echo of Chuck Shuldiner’s long goodbye, for a couple years earlier he would develop an inescapable brain tumor that would unfortunately be his match. Rather than ringing in the towel Shuldiner raced against the clock to put out his last couple of projects. So the sound of perseverance IS the album, it is the ringing of his guitar and iconic scream. It is Chuck's giant f**k you to his sickness, and his pledge to the music that made him. We can argue over what album, or version of the band is the heaviest, but there is no doubt that this final album is the most powerful. Long live DEATH`;

  const connorBlog = `Death Metal? Like the Panchiko album?
Yes.
Well… no not at all.
Death Metal. While the internet will continue to go back and forth on who created it, who coined it, and why it was Possessed back in 1984, they seem to agree that it is a genre formed from the foundations laid by Thrash Metal. By this I mean that it focuses on fast tempos, consistent, high speed, booming drum patterns (often using double kick pedals), and a spotlight on immensely technical guitar solos. However the difference also does not necessarily come from song writing. In fact, while it may be hard to believe after listening through Slayer’s, Reign in Blood, Death Metal prides itself on heavy transitions in its musical formula, both instrumentally, and (more prominently), vocally. This is how we as listeners got to a point of experiencing low, growling, guttural noises mixed with intense screeching to hone in on this “evil” sound within metal, that some would draw to demons from another world, and others would say is just unintelligible. Regardless, it is an interesting sub-genre, and has only grown in popularity since its arrival in the mid-80s.
But in all the Death metal wannabee songwriters who think they’ve perfected their poetry, or leads who can out-scream an Aztec death whistle, there is a king they bow down to.
Death.
Taking the metal world by storm from their beginnings in Florida, the likes of Rick Rozz’s backing string parts and Kam Lee’s monstrous drums were the heavy arch of what would be held up by the keystone that is Chuck Schuldiner. A name that rings throughout rock n’ roll history, Chuck was a young Mozart of the guitar, and had a voice that sent shivers down the spines of an audience, with quotes stating, “Extreme music, more specifically the death metal sub-genre, would cease to exist without the musical brilliance of Chuck Schuldiner.” He was known to have high standards in the studio, and was praised for his remarkable technique and speed on the guitar, used to record 7 studio albums. None of which are as clearly distinct, nor exhibit the full, powerful, true extent of their musical talent, as the final Death album: 
The Sound of Perseverance.
Peeling back the layers of this album and moving past the intricacies of its sprawling network of sounds, it is at its core a poetic expression of internal struggle and the search for optimism in a world that wants to strip it away. The Sound of Perseverance was a combination of work Chuck had written for music not intended for Death, but written for his separate project, Control Denied. Some of these tracks including crowd favorites like “Spirit Crusher” would eventually end up being reimagined and adapted to record for the 9 track album. Released in 1998, it runs for around 56 minutes and features Shannon Hamm on guitars, Scott Clendenin on bass, and Richard Christy on drums. Funny enough, the most contested point surrounding this album is its sub-genre, with some saying it is death metal with a touch of prog influence, and some going as far to say it is a progressive metal album with streams of heavy metal woven in. No matter the box you want to put it in, it is at the end of the day, a Death album, and the final one at that. 
Chuck Schuldiner would get diagnosed with Brain cancer shortly after its release, tragically passing away on December 13th, 2001 at the age of 34.
It is inspiring, dedicating your all to a craft. Honing and perfecting it to a point that you are indisputably a master of the domain in which you work. It makes each strike of a string feel calculated to fit the greater puzzle, and as the backing lows of the drums and cries of the guitar get the head banging, it is hard not to pause and truly listen to the music in an intentional way. By that I mean I truly had to stop what I was doing and pick apart the languages being conveyed within each song. It feels like you are listening to 9 operas at once, which to anyone should seem frustrating and confusing, but they are able to direct it in such a way that it all just makes sense. Rather than idly listen while working out or studying, Death makes a compelling case to grab the attention of their listeners. It impressed me, and absolutely exceeded my expectations especially coming from a background of loving Death’s earlier albums like Symbolic and knowing their capabilities as a band. You really can hear how Chuck puts everything into his vocal performance, and with that the instrumentals follow. 
We still have a lot of the month left and I am more than excited to cover some incredibly talented artists with equally impressive albums, however I can tell you now that on January 1st if you ask me what album was my personal favorite, it’d be hard not to choose this one.
“There are no limits, you are only limited by however far you want to be limited”
- Chuck Schuldiner`;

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
            subgenre="Death Metal"
            text="The Sound of Perseverance"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="08/31/1998"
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
            youtubeId="eMk293V70yA"
            videotitle="DEATH - Voice of the Soul - This Changed My View of Metal"
            choice="Voice of the Soul"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="yFVgqqs9xUs"
            videotitle="Death's Painkiller Is MORE Than Just A Cover Song"
            choice="Painkiller"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/3nzco1DtIlc7ws5Cy0wvl9"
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

export default Death;