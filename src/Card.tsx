import './Card.css';

function Card({title, text, color}: {title: string, text: string, color: string}) {
    return (
        <div className="card" style={{ backgroundColor: color }}>
            <h2 id="card-title">{title}</h2>
            <p id="card-content">{text}</p>
        </div>
    );
}

export default Card;