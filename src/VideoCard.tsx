import YouTube from "react-youtube";
import "./VideoCard.css";

function VideoCard({color, youtubeId, videotitle, choice, name}: {color: string, youtubeId: string, videotitle: string, choice: string, name: string}) {
    return (
        <div className="video" style={{ backgroundColor: color }}>
            <h1 className="name">{name}'s favorite track:</h1>
            <p className="choice">{choice}</p>
            <h2 className="video-title">{videotitle}</h2>
            <YouTube className="videoI" videoId={youtubeId} />
        </div>
    );
}

export default VideoCard;