import { useEffect, useRef, useState } from "react";
import { useStore } from "../context/StoreContext";
import { CATEGORY_LABELS, formatPrice, productLink, whatsappLink } from "../data/store";
import Stars from "./Stars";

export default function ProductModal() {
    const { selectedProduct, setSelectedProduct, addToCart, favorites, toggleFavorite } = useStore();
    const [qty, setQty] = useState(1);

    // الاحتفاظ بآخر منتج عشان المحتوى ميختفيش أثناء أنيميشن الإغلاق
    const lastProduct = useRef(null);
    if (selectedProduct) lastProduct.current = selectedProduct;
    const product = selectedProduct || lastProduct.current;

    useEffect(() => {
        if (selectedProduct) setQty(1);
    }, [selectedProduct]);

    const close = () => setSelectedProduct(null);
    const isOpen = Boolean(selectedProduct);
    const isFav = product && favorites.includes(product.id);

    return (
        <div
            className={`modal-overlay ${isOpen ? "active" : ""}`}
            onClick={(e) => e.target === e.currentTarget && close()}
            aria-hidden={!isOpen}
        >
            {product && (
                <div className="modal-content" role="dialog" aria-modal="true" aria-label={product.disc}>
                    <button className="close-modal" onClick={close} aria-label="إغلاق">
                        &times;
                    </button>
                    <div className="modal-body">
                        <div className="modal-img">
                            <img src={product.img} alt={product.disc} />
                        </div>
                        <div className="modal-info" dir="rtl">
                            <h2>{product.disc}</h2>
                            <p className="modal-category">القسم: {CATEGORY_LABELS[product.category]}</p>
                            <Stars count={product.num_rate} />
                            <p className="modal-desc">{product.sm_disc}</p>
                            <p className="modal-price">{formatPrice(product.price)}</p>

                            <div className="qty-row">
                                <span>الكمية:</span>
                                <div className="qty-control">
                                    <button onClick={() => setQty((q) => q + 1)} aria-label="زيادة">
                                        +
                                    </button>
                                    <span>{qty}</span>
                                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="تقليل">
                                        −
                                    </button>
                                </div>
                                <button
                                    className={`modal-fav ${isFav ? "is-fav" : ""}`}
                                    onClick={() => toggleFavorite(product.id)}
                                    aria-label="المفضلة"
                                >
                                    <i className={`fa-${isFav ? "solid" : "regular"} fa-heart`}></i>
                                </button>
                            </div>

                            <button
                                className="add-to-cart-btn"
                                onClick={() => {
                                    addToCart(product.id, qty);
                                    close();
                                }}
                            >
                                أضف إلى السلة <i className="fa-solid fa-cart-shopping"></i>
                            </button>
                            <a
                                className="whatsapp-btn"
                                href={whatsappLink(
                                    `مرحباً، أريد طلب:\n${productLink(product.id)}\n\n${product.disc} - ${product.sm_disc}\nالكود: ${product.id}\nالكمية: ${qty}\nالسعر: ${formatPrice(product.price * qty)}`,
                                )}
                                target="_blank"
                                rel="noreferrer"
                            >
                                اطلب الآن عبر واتساب <i className="fa-brands fa-whatsapp"></i>
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
