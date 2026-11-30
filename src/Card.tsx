import './Card.css';
import React from 'react';

function Card({title, text, color}: {title: string, text: string, color: string}) {
    return (
        <div className="card" style={{ backgroundColor: color }}>
            <h2 id="card-title">{title}</h2>
            <p id="card-content">{text.split('\n').map((line, index, arr) => (
                    <React.Fragment key={index}>
                        {line}
                        {index < arr.length - 1 && <span className="line-gap" />}
                    </React.Fragment>
                ))}
                </p>
        </div>
    );
}

export default Card;