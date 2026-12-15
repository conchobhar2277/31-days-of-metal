import "./CoverCard.css";

export default function CoverCard({subgenre, text, color, albumimg, logoimg, year}: {subgenre: string, text: string, color: string, albumimg: string, logoimg: string, year: string}) {
    return (
        <div id="center-content" style={{ backgroundColor: color }}>
            <div id = "sub-genre">
                <h2>{subgenre}</h2>
            </div>

            <div className="album-cover">
                <img src={albumimg} />
            </div>
            <div id="center-subtitle">
                <h2 id="album-title">{text}</h2>
                <p> by </p>
                <img src={logoimg} alt="logoimg" />
                <p> released </p>
                <h2 id="album-year">{year}</h2>
            </div>
        </div>
    );
}