import { useRef } from "react";

export type HomeContent = {
    genre: string;
    albumtitle: string;
    albumimg: string;  
    albumlogo: string;
    albumyear: string;
    bentext: string;
    connortext: string;
    youtubetitleConnor: string;
    youtubetitleBen: string;
    youtubelinkBen: string;
    youtubelinkConnor: string;
    songtitleBen: string;
    songtitleConnor: string;
    spotifylink: string;
}

export const homeContent: Record<number, HomeContent> = {
    15: {
        genre: "Nü Metal",
        albumtitle: "Get Some",
        albumimg: new URL("./assets/Album-Covers/GS.jpg", import.meta.url).href,
        albumlogo: new URL("./assets/logos/snot.png", import.meta.url).href,
        albumyear: "05/27/1997",        
        bentext: `“Say something for the record, tell the people what you feel”
“Fuck the record, and fuck the people”

Snot! The illuminous and wild nu-metal band from the mid-90’s didn’t seem to ever want the party to end. Before we get into the band, we could use a lesson in today’s subgenre. Nu-metal was just a stylistic reinterpretation of the word “new” to usher in a new sound for the generation. To tie this into my other love, comic books, Image Comics creator Todd McFarlane alongside Greg Capullo and Brian Haberlin helped shape the cover of Korn's Follow the Leader and co-directed the "Freak on a Leash" video. In essence, nu-metal was the inevitable pivot for the genre based on the rise of public teenage angst, attitude driven media, and the popularity of both hip-hop and grunge. 

So how does Snot come into the scene? After guitarist Mike Doling had established the group as a casual party band, he witnessed later frontman Lynn Strait (quote) perform at a pizza spot, where he dove onto a table full of pizza and beer AND continued to perform laying on his back. That little piece of folklore perfectly encapsulates what this band was all about. In fact, Strait was so commited to his own vulgar brand of theatre, that at Ozzfest 1998 he was arrested for indecent exposure after appearing on top of Limp Bizkit’s 13 foot toilet completely naked. While their neighbors like Korn and Slipknot rose to mass commercial success, Snot held themselves as the keystone of the true numetal fan base.

Their debut and only original record, Get Some, immediately creates an instrumental distinction, emphasizing west coast garage rock and funk influence over the strong punk forward instrumentals of their company. The whole album feels like a complete piece, strung together by relaxed, lounge-style interludes reminiscent of The Miseducation of Lauryn Hill. One of my favorite aspects is the title, which in my head is meant to antagonize the listener, paired with Dobbs (Straits Boxer) sporting a snarling Kubrick stare whilst balancing a lemon on his nose. The story of this pairing would come to an unfortunate end in 1998 when Strait and Dobbs died in a car crash. Andy Knapp currently fronts the reunited band.
`,
        connortext: `Say something for the record, tell the people what you feel…
Nü Metal feels like a sub-genre made up by a kid whose parents wouldn’t let him listen to punk, metal, and hip-hop so to spite them they decided to blend all 3 together and scream it back. Starting back in the early 90s, Nü Metal was born and bred through just that, extreme/hardcore punk, metal, and hip-hop. The people, through means of Seattle’s underground grunge escape and the chaos of LA + DC’s punk scene, had shown a desire for this anger-fueled, gritty playing style supported through the breaking of an artist's voice. It wasn’t formulaic, and it spoke to those upset at their Government, their world, and themselves. This drew attention to legends such as Limp Bizkit, Rage Against the Machine, and Korn, which all took major inspiration from the rap/hip-hop pillars such as Beastie Boys and Public Enemy (Not to mention punk greats such as Fugazi and Mudhoney). It is a genre that feeds off the raw energy of a crowd and throws it all back in forms of industrial break beats and angsty lyrics only enjoyed by throwing your body into a pit and giving your full attention to the complexities behind its speed. Now with all that being established, the fearsome underbite of Dobbs is only meant to reel you into the roaring engines and riot worthy screams that make up:
Get Some
Blowing the fucking roof off of 1997’s hardcore landscape, this adrenaline rush of an album packs in 15 high speed, high grit, high bass tracks that pushes lead singer Lynn Strait’s voice to the absolute limit. Produced by T-Ray and recorded in Massachusetts, the album was meant to keep listeners on their toes, utilizing the funky grooves of distorted guitar riffs alongside dramatic builds in the drum patterns making up an organized mess of sound. The sheer power behind Lynn’s lightning fast lyrics put him in a new realm of front-men, not to mention the prominent strength of the electric bass being ripped by John “Tumor” Fahnestock, all in all helping to land the band a second stage spot at Ozzfest 1998 (alongside Motorhead, Tool, and Incubus). This was a huge deal for Snot and sent them on the fast track to be the next heavy hitter on tour cards for years to come. Unfortunately, Lynn Strait would tragically pass away alongside Dobbs (the Get Some cover dog) in late 1998 due to a car accident. Snot would break up, but their legacy would be stored within this explosive monument of metal. With a crazy resurgence in their popularity in the last few years through word-of-mouth and streaming platforms, Snot has reunited, playing a handful of shows (including Sick New World festival in Dallas), and have announced a full headlining tour with Andy Knapp in place of Strait for 2027 featuring some new music. 
Few words can truly describe the feeling of listening to this album for the first time, as it is primarily a physical experience. From the roaring speeds of “Joy Ride” to the heavy intro of “I jus’ lie”, the album does not let listeners rest for even a second as it blazes through its 48 minute runtime. I had to pause it while writing this simply because I couldn’t stop occupying my hands with air drumming along. I only hope I too get to witness Tumor lay down his incredible talent on the bass as he continues to keep up an astounding pace, bringing Snot’s not-so-forgotten music to new audiences, as well as reminding the old audience of their legendary capabilities.
So fuck the record, and fuck the people.
`,
        youtubetitleBen: "Snot - Snot Music Video 1997",
        youtubetitleConnor: "Snot - Snot Music Video 1997",
        youtubelinkBen: "q-nhgu-SkYo",
        youtubelinkConnor: "q-nhgu-SkYo",
        songtitleBen: "Snot",
        songtitleConnor: "Snot",
        spotifylink: "https://open.spotify.com/album/73HoiOlintxrZhZHV9zSda"
    },

    16: {
        genre: "New Metal",
        albumtitle: "Do or Die",
        albumimg: new URL("./assets/Album-Covers/DOD.jpg", import.meta.url).href,
        albumlogo: new URL("./assets/logos/MM.png", import.meta.url).href,
        albumyear: "02/21/2025",        
        bentext: `We went through a few options for today’s group, sifting through genres and nationalities, till the point where we asked ourselves, why aren’t we looking around here? While choosing a young band emulating an older sound might make some readers scoff, the intention behind picking Mean Mistreater was to open a much larger conversation about the validity of these groups.

Mean Mistreater (named after the Muddy Waters song) comes out of the working class corner of Austin, kicking off around 2022 with a hunger for flashy guitars and that old school thrash power. Their 2025 release Do or Die packs all this influence into a punk driven 28 minute package, making it truly all killer. There are those albums you listen through and just know the band was having a good time making it, and this is one of them. It feels like they never put down their instruments, and in its greatest complement, the drumming has a surprising technicality not explored as often in thrash.

So why may this album create some dissonance across the metal community? Like in any genre, inspiration has its ceiling. At some point you crossover into pure emulation, and without a strand of originality to hang onto, why should one subject themselves to your music? There’s another crowd of fanatics that finds enjoyment in the charm of emulation, maybe because it reminds them of a different time or place in their life. I have seen both sides of this concrete line, and I view it simply, if there is a clear approach, where one is not selling this music as something breaking barriers, but rather a reinterpretation of or expression through an older sound, then I think it keeps its worth. In fact, for some albums, like the band Sylvie’s recent release New Season, it can really support and enhance the message. Do or Die leans into this idea, and reaches their goal through the eyes of a different era. There is no desire to make themselves distinctive by anything other than the music itself, although it would be easy to accept labels like “female-fronted” and “NWOTHM” (New Wave Of Traditional Heavy Metal). These metalheads are simply in it for the ride, and they are doing one hell of a job at it.
`,
        connortext: `New Metal.
But didn’t we do that yesterday? 
Jokes aside, Benjamin and I wanted to highlight a group that emerged from the last decade or so. With only 566 monthly listeners, Mean Mistreater is crawling up from the Austin underground, bringing with them revived heavy metal grooves and thrash metal slams of an older generation. They keep with a similar formula: fast, consistent, and heavy, all the while having their biker style “road dog” lyrics belted by front woman, Janiece Gonzalez. While ‘Mistreater might have formed in the recent past (2023), the band brings various talent from previous bands such as Wild Eyes, The Roller, and War Cloud, all in all helping to form this behemoth of old-school metal sound in their 2025 release:
Do or Die
Do or Die packs 8 tracks into a mean (pun intended) second studio release, fitted with all the anger backed thrash any metal-head could want. From the ripping opener, Killer Red, to their epic closer, Release the Wolf, Mean Mistreater takes a page out of electric groups of the past including W.A.S.P. and Judas Priest with jaw dropping guitar solos and speedy drum patterns to support their star-powered vocalist.
A short album, running 27 minutes total, Do or Die is a truly entertaining jolt of that pre-21st century glam-metal/thrash goodness. Reminding me of personal favorites such as Faster Pussycat, Motley Crue, Metallica, and Cinderella these cats know how to shred, with Gonzalez’ sheer force as a front wrapping the edgy bow on this gift of an album from my second home of Austin, Texas. If you want something new, fun, and loaded with the old metal sounds to scratch that lost itch of the late 80s, check out Do or Die by Mean Mistreater.
`,
        youtubetitleBen: "Release the Wolf (Youtube)",
        youtubetitleConnor: "Release the Wolf (Youtube)",
        youtubelinkBen: "Its4WXWOctA",
        youtubelinkConnor: "Its4WXWOctA",
        songtitleBen: "Release the Wolf",
        songtitleConnor: "Release the Wolf",
        spotifylink: "https://open.spotify.com/album/6D2Ve0aLe1ZFjOyIYusUHQ"
    },

    17: {
        genre: "Hair Metal",
        albumtitle: "Wake Me When It's Over",
        albumimg: new URL("./assets/Album-Covers/WMO.jpg", import.meta.url).href,
        albumlogo: new URL("./assets/logos/FP.png", import.meta.url).href,
        albumyear: "08/28/1989",        
        bentext: `The formation and popularity of hair metal was inevitable. We can consider our earliest pioneer of what would become this trimmed style of popular rock to be eclectic frontman Jim Morrison (The Doors), otherwise known as “The Lizard King.” His dangerous mug became iconic, and inspired a wave of metal groups to start wearing their hair long and shaggy, in a strong wave of androgyny. This aesthetic traveled the world and back to Los Angeles, where it rested in the hands of the 80’s club scene, blooming out of rooms like the Troubadour and the Whiskey a-Go-Go. Lyrically it was unsurprisingly sexual in nature and vocally the genre focused on the falsetto, in order to blur these lines between gender norms. There could be nothing flashier, and nothing more provocative.

Faster Pussycat, named after Russ Meyer's cult movie Faster, Pussycat! Kill! Kill!, found themselves at the center of this sunset strip mecca, captivating other legends such as Axl Rose (who attended their first show) and chattering American with MTV bans and penthouse legends. Their claim to fame would come with the release of their second album, Wake Me When It's Over. With over an hours worth of content, this album drifted away from their sleaze rock origins into much deeper, more emotionally rich territory, most notably with their big hit, “House of Pain,” an ultimate rock ballad about an absent father and unrequited connection (with a young Michael Bay directing the music video). I am in love with this album, to me it represents everything genuine in the hair metal subgenre. Over any of these other categories, hair was squeezed for all it had commercially. Becoming a caricature of itself was the sacrifice it had to make in order to achieve the widespread impact it had. Faster Pussycat never achieved stadium fame, which ended up working in their favor, authentically speaking. The backbone of this subgenre, that truly led to its impact on grunge and 90’s alternative, was written through this album, much more so than the Leppard and Crue records, in my amateur opinion. If you love this, go check out bands like Cinderella, Firehouse, and the gateway to grunge, Mother Love Bone. It is hair or nothin’ people. 
`,
        connortext: `Hair Metal, Glam Metal, a bunch of dudes emptying hair spray cans and singing about strip clubs, sex, and bikes. 
For all the titles that surround this sub-genre, it all boils down to a grittier, more aggressive spin on classic rock and blues. The term “Hair Metal” was actually coined to demean these less heavy “wannabee” thrash artists that focus more on their own personal looks and stage iconography than the technical skill behind shredding a guitar. This of course is an insult to the incredible talent to come out of Hair Metal, including guitar legends such as Mick Mars, Eddie Vanhalen, and C.C. Deville, along with their equally as electric frontmen (Vince Neil, David Lee Roth/Sammy Hagar, and Bret Michaels). While their instrumentals might be slightly less technical and their lyrics surround more sexual themes than the average 80s/90s metal group, these artists construct songs using the same metal elements all other sub-genres build off of, featuring distorted basses, speedy drum patterns, and wiry guitar riffs. All of this and more is exemplified in spectacular fashion over the 60 minute duration of:
Wake Me When It’s Over
Pussycat’s debut might bring a strong argument of musical superiority with its hair grease swings and raw force, their second album is where we see this group thrive. Instead of focusing on one cohesive sound throughout the record, they sprinkle in a little of everything, including the bluesy rhythmic bass of “Gonna Walk” to the heavy metal guitar tone of opener “When There’s a Whip There’s a Way”. Frontman Taime Downe takes the helm writing this oldie, speaking on remarkably contemporary issues surrounding abortion as well as his personal troubles growing up with an absent father, with their smash hit “House of Pain” putting them on the map in rock radio. Pussycat still kills stages to this day, and this often forgotten testament to the talent and variety behind hair metal still entertains listeners to this day.
I fell in love with this album in my later high school years, and with my top artists being Motley Crue and Def Leppard at the time, it doesn’t surprise me how often I would come back to such an incredible album. Truly, I have so much fun listening through each track’s increasing variety, progressing from a Rankin/Bass Lord of the Rings reference (When There’s a Whip There’s a Way), to its beautiful power ballad closer “Please Dear”, it packs all the biker gang chains and hair spray glam any early 20s rebel could ask for. 
Keeping it short once again, if you want a break from the low bellows and confusing (but gnarly ) transitions of this month’s stacked cast of groups, go check out a personal favorite of mine, and continue to fall in love with it just as I have.
`,
        youtubetitleBen: "Faster Pussycat - House Of Pain (Official Video)",
        youtubetitleConnor: "Faster Pussycat - Please Dear",
        youtubelinkBen: "eunWuKxfAC8",
        youtubelinkConnor: "H8dzp8Olzgw",
        songtitleBen: "House of Pain",
        songtitleConnor: "Please Dear",
        spotifylink: "https://open.spotify.com/album/37X0TI6pz7fSg2aUREHzys"
    }
};

export function getContentForDay(day: number){
    return homeContent[day];
}
