import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import ronnieimg from "../assets/ronnie.png"; //Funny
import albumcover from "../assets/Album-Covers/AC.jpg";
import logo from "../assets/logos/WZ.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function AC() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `In some late 19th century New York apartment, there was a special batch of heroin being produced, well known as “White Zombie.” Coincidentally, in the same neigborhood was a noise rock band called White Zombie, both named after the 1932 horror film starring Bela Lugosi. Not long after their inception would they pivot towards a groovier sound, developing the industrial metal lexicon. From Iggy Pop to Beavis & Butthead, the popular media of the counterculture pushed these guys heavily, making Rob Zombie practically a household name. 

In 1995 the band would produce their fourth and final studio album with Astro-Creep: 2000 – Songs of Love, Destruction and Other Synthetic Delusions of the Electric Head, which went double platinum in the U.S. and won the MTV Music award for best Hard Rock/Rock video with “More Human Than Human.” Similar to previous installments, this album is packed with nods to horror/crime film and culture, including movies like The Curse of Frankenstein, Zombie, and Shaft. 

After going back and listening to some of the earlier White Zombie stuff, the juxtaposition in their sound from beginning to end became much more defined. Their push towards heavier riffs and the style of groove metal primarily came from a desire to leave the New York noise scene. Call it “selling out” but this pivot was deliberate, and intended to appeal to a much wider audience and get people moving. In hindsight, we can see how that worked out for them. I personally love what the final sound of this band became, as my introduction to Rob Zombie was through his solo work. Similar to my feelings on groove metal band Sepultura, which we covered a few days ago, there’s no other style of metal that gets your head banging like this. Rob Zombie’s vocal production also adds a unique layer to his character, who is somewhat mystical. Give it that, they are still punks at heart, so enjoy some White Zombie.
`;

  const connorBlog = `For all the b-horror movie lovers, the sexually charged freaks, and those infatuated by the confusing hysteria of the Electric Head, White Zombie presents their final studio album.
White Zombie, named after the 1932 Bela Lugosi horror flick, formed in the underbelly of New York City, with Sean Yseult on bass, Ena Kostabi on guitar, Peter Landau on drums and Rob Zombie taking the helm on vocals (although the lineup would change a few times before Astro-Creep’s release). As their members changed over time, so did their sound. Starting primarily in noise rock with a punk edge to them, they would steadily introduce heavier styles layered with electric rhythms and grooves to pair with the retro horror samples they caked onto their tracks. Instrumentally, each member would write for their respective instruments to fit the overall direction Rob was taking the song lyrically. Most of White Zombie’s writing has shown that they like to stay within the realm of sex-fueled, aggressive, horror inspired insanity that per interviews, were often a struggle to compromise on in respect to each member's individual desires for sound. This disagreement in creative direction would lead to tense interband feuds, and was one of the defining factors in the band's eventual breakup after their 1995 release:
Astro-Creep: 2000 - Songs of Love, Destruction and Other Synthetic Delusions of the Electric Head
Opening with the groovy tones of the Agony (Electric Head pt. 1) and quickly rips through 12 of the dirtiest, grittiest, heaviest tracks that could make bystanders lose their senses in its organized mess. On that note, this album utilizes those signature industrial music rhythms, machine noise, and electronic sound to pair with the band’s already established noise rock beginnings, creating a relatively fresh take on popular 70s genre (industrial music that is). There is a whole lot to unpack in the 50 minute span of the record, but boy is it an incredible ride for the ears. Unfortunately the group would break up due to a number of reasons, one notably being Rob and Sean ending their long term romantic relationship, making this the final White Zombie record.
This album rules to the highest degree. I remember just flipping through my recommendations on Apple Music when “El Phantasmo and the Chicken-Run Blast-O-Rama” started pouring into my skull. “Is this fuckin Rob Zombie” I said under my breath, and from there I was absolutely hypnotized by its heavy groove and fascinating uniqueness within the realm of song construction (Mainly with its use of horror features to build transitions in the tracks). From earning an X in your head by track 3, to banging that X out by track 10, this album does nothing less than punch you in the gut, and should be experienced with the loudest set of speakers you can find. 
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
            subgenre="Industrial Metal"
            text="Astro-Creep: 2000 - Songs of Love, Destruction and Other Synthetic Delusions of the Electric Head"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={albumcover}
            logoimg={logo}
            year="04/11/1995"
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
            youtubeId="E0E0ynyIUsg"
            videotitle="White Zombie - More Human Than Human"
            choice="More Human Than Human"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="vxo_CJzOUBw"
            videotitle="White Zombie - Blur the Technicolor"
            choice="Blur the Technicolor"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/3HugnfabsMODIbxzwxS5xC"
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

export default AC;
