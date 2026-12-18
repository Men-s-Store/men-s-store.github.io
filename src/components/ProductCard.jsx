import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/store";
import Stars from "./Stars";

export default function ProductCard({ product }) {
    const { favorites, toggleFavorite, addToCart, setSelectedProduct } = useStore();
    const isFav = favorites.includes(product.id);

    const stop = (fn) => (e) => {
        e.stopPropagation();
        fn();
    };

    return (
        <div className="card" onClick={() => setSelectedProduct(product)}>
            <div className="img">
                <img src={product.img} alt={product.disc} loading="lazy" />
                <button
                    className={`fav-btn ${isFav ? "is-fav" : ""}`}
                    onClick={stop(() => toggleFavorite(product.id))}
                    aria-label="أضف إلى المفضلة"
                >
                    <i className={`fa-${isFav ? "solid" : "regular"} fa-heart`}></i>
                </button>
            </div>
            <div className="img_content">
                <Stars count={product.num_rate} />
                <p className="disc">{product.disc}</p>
                <p className="gray">{product.sm_disc}</p>
                <div className="price">
                    <p>{formatPrice(product.price)}</p>
                    <button className="plus-btn" onClick={stop(() => addToCart(product.id))} aria-label="أضف إلى السلة">
                        <i className="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}
