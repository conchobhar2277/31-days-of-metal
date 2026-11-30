import "./CalendarEntry.css";

function CalenderEntry({title, img, onClick}: {title: string, img: string, onClick: () => void}) {
    return (
        <div className="calendar-entry">
            <section>
                <div onClick={onClick}>
                    <img src={img} alt={title} />
                </div>
            </section>
            <h2>{title}</h2>
            
        </div>
    );
}

export default CalenderEntry;