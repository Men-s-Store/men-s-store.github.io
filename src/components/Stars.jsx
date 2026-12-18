export default function Stars({ count }) {
    return (
        <div className="stars">
            {Array.from({ length: 5 }, (_, i) => (
                <i key={i} className="star_color fa-solid fa-star"></i>
            ))}
            <span> ({count})</span>
        </div>
    );
}
