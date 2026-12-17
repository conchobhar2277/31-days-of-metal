import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import sabbath1 from "../assets/Album-Covers/Sabbath1.jpg";
import sabbath1logo from "../assets/logos/RSabbath1logo.png";
import Card from "../Card";
import VideoCard from "../VideoCard";
import "../Home.css";
import "../Header.css";
import CoverCard from "../CoverCard";
import SpotifyLogo from "../assets/spotify.png";

function Sabbath1() {
  const navigate = useNavigate();
  const thoughtsRef = useRef<HTMLTextAreaElement>(null);

  const benBlog = `What is this that stands before me?
Figure in black that points at me
Turn around quick, and start to run
Find out I’m the chosen one…
In an escape from their industrial factory lifestyle awaiting them in Birmingham, England. Tony Iommi, Geezer Butler, Bill Ward and Ozzy Osbourne came together to form a band called the “Polka Tulk Blues Company”, only to form shortly after as the band “Earth.” Upon discovering this name was already in the hands of another British band at the time, they would discover themselves as “Black Sabbath.” Their debut album would be primarily recorded in a mere 12-hour session at Regent Sound Studios in London. Their tight budget is reflected in the tracklist, which bundles many of the songs together. The opening verse is written above, based off of a vision, likely induced by sleep paralysis, that Butler had one night. The iconic album cover would be photographed at the Mapledurham Watermill in Oxfordshire, England, and focus on model Louisa Livingstone.  
It should come to no surprise that we open “31 days of Metal” with this album. By our shared opinion (and many others) this is where metal definitively begins. In fact, the 2025 farewell show “Back to the Beginning,” which was a giant who’s-who in the metal world further proves this point. I digress, the group had a fascination with horror, and more specifically why people desire the feeling of being frightened. They would meld this idea into dark themes and a focus on the ominous. This brings me to Tony Iommi, who through both this album and especially in their later installment, Master Of Reality wrote the blueprint for the metal riff. Coming off an incident at a sheet metal factory (his last day working there), Iommi lost two of his right hand fingertips, replacing them with homemade prosthetic fingertips. In order to adapt, Iommi initially used banjo strings on his guitar for lighter tension, later replacing them with newly available light-guage strings. The real secret to his success came from down-tuning his guitar, which would lead to his iconic deep, dark tone. 
Aside from Iommi, every member of this band was essential to this new style. The household name, Ozzy Osbourne makes the listener feel as though there is no escape, that he too is afraid of the monsters he describes. Bill Ward leans into cymbal and kick heavy rhythms, switching tempo often throughout songs and helping create what we know as the breakdown. Geezer Butler gives us no better example of his bass proficiency than in the intro to “N.I.B.” However, despite their sound and many listener’s belief, many of Sabbath’s songs air into the positive. “N.I.B.” is a love song that follows the perspective of Luscifer as he turns to good through the embrace of a woman. “The Wizard” describes a Tolkien-inspired sorcerer that banishes all evil in the land. 
So I urge you as the listener to take Sabbath with you as we go through this month's assortment, and note where you hear this band’s style in the music of others. In the beginning, there was Black Sabbath, and in the end there will be Black Sabbath.`;

  const connorBlog = `"It’s all Black Sabbath"
A statement Benjamin and I frequently use when listening to a metal or metal adjacent tune, and a statement that is not entirely untrue. 
A true band of misfits out of the manufacturing mega-hub plagued by social and economic issues, which often blended into the works of its equally booming music scene, including groups like UB40, Duran Duran, and Electric Light Orchestra. While these artists are legendary in their respective genres, when most hear metal, their minds go to Geezer Butler, Bill Ward, Tony Iommi, and the Crown prince of darkness himself, Ozzy Osbourne. Prior to their 1970 debut, Iommi and Ozzy had known each other from their younger days at school, connecting later in life when Iommi and Ward left their previous bands to return to Birmingham, while Butler connected with the group through the local music circuit. They all came from similar backgrounds, growing up in working class Birmingham, working at local factories (Iommi notably slicing the tips of his fingers off at a sheet metal factory), playing gigs around the city, and listening to proto-metal, blues, and jazz which would all influence the lyrics their infamous (but relatively short) first go as a group. 
In 1969, the members booked a two day studio session, and with lyrics mainly written by Butler and musical direction steered primarily by Iommi, they completely skipped the second day and ripped through the 5 track monument of metal in 12 hours. This came with improvisations to both tone and lyrics, being the first track is mostly Ozzy just spewing imagery from a nightmare Iommi described with “Figure in black that points at me”, and Iommi followed suit with a “nightmare-ish” guitar riff at the end of the over 6 minute piece.
Now, it is important to highlight that Black Sabbath by no means “invented” metal (That being they took large musical inspiration from proto-metal/rock groups like Zeppelin and Deep Purple, along with the blues and jazz). However, their use of dark fantasy and horror, blended with their often pessimistic outlook on their economic, political, and social surroundings paired so beautifully with the musical framework spearheaded by Tony Iommi (and a whole lot of distortion), helping to shape and define what many would come to see as a blueprint for metal, making them not the founders of the genre, but the forefathers of every subgenre to come afterward.
As for my thoughts on the album, it's the opposite of spotless, and that's what makes it impeccable. I could truly go on for days talking about it, from that early atmosphere surrounding listeners with sounds of rain and screams, to the headbanging, electric, heavy harmonica that just rounds out a song you couldn't expect to improve upon the epic nature of it's subject matter. There are so many interesting stories to come out of just the making of this album which only adds to the its musical direction, creating this unique feeling that every part of this record was incredibly intentional in emmiting an emotion that can only be tied to a genre as distinct as the makers, and we haven't even gotten to the meat of Black Sabbath's history as a band. I often revisit the first song, with such vivid imagery of this horrific, satanic, dark figure that almost serves as an ominous puppet master that looms throughout the album. Above that, I am a humongous lord of the rings fan and I remember listening to arguably the record’s biggest hit “The Wizard” for the first time and immediately googling if it was based on Gandalf (spoiler: It is!). And of course, I could never leave out Geezer Butler’s notorious electric bass part at the beginning of N.I.B, prepping the listeners for the finale of a 4 song mashup that would go on to be another hit off this debut. While this by no means is my favorite Sabbath album, and to no surprise is not their finest quality in terms of message, sound, prowess, and cohesiveness among the group, it was fresh and distinct, while also giving clear reference to their influence from blues and jazz through tempo changes, jazzy mixups on the drums and guitar, and Ozzy’s killer vocals. It lays a stone foundation that is so strong it can be referred back to not just within the band’s own discography, but also within the entire genre, and that to me is simply incredible.
Benjamin and I are certainly excited to be highlighting the metal genre this month, but for all its complexities, ingenuities, and oddities, it can truly all be boiled down to a band out of Birmingham, and fair warning that this will certainly not be the last time we bring them up, cause at the end of the day…
It’s all Black Sabbath.`;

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
            subgenre="Metal"
            text="Black Sabbath"
            color="rgba(0, 0, 0, 0.8)"
            albumimg={sabbath1}
            logoimg={sabbath1logo}
            year="02/13/1970"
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
            youtubeId="0lVdMbUx1_k"
            videotitle="'Black Sabbath' music video"
            choice="Black Sabbath"
            name="Ben"
          />
          <VideoCard
            color="rgba(0, 0, 0, 0.8)"
            youtubeId="0lVdMbUx1_k"
            videotitle="'Black Sabbath' music video"
            choice="Black Sabbath"
            name="Connor"
          />
        </section>

        <section id="mini-spacer"></section>

        <section id="spotify">
          <a
            href="https://open.spotify.com/album/4ZLy3U2q17Yjw7jkjXPJQj?si=BfZWzP6UTfOqjmMxUlPHag"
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

export default Sabbath1;
