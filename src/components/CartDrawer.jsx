import { useStore } from "../context/StoreContext";
import { formatPrice, productLink, whatsappLink } from "../data/store";

export default function CartDrawer() {
    const { isCartOpen, setCartOpen, cartItems, cartCount, cartTotal, updateQty, removeFromCart, clearCart, selectCategory } =
        useStore();

    const orderMessage = [
        "السلام عليكم، أريد طلب المنتجات التالية:",
        "",
        ...cartItems.map(
            (item, i) =>
                `${i + 1}. ${item.disc} (${item.id}) × ${item.qty} = ${formatPrice(item.price * item.qty)}\n${productLink(item.id)}\n`,
        ),
        `الإجمالي: ${formatPrice(cartTotal)}`,
    ].join("\n");

    return (
        <>
            <div className={`mobile-menu-overlay ${isCartOpen ? "active" : ""}`} onClick={() => setCartOpen(false)} />

            <aside className={`cart-drawer ${isCartOpen ? "open" : ""}`} dir="rtl" aria-hidden={!isCartOpen}>
                <div className="mobile-menu-header">
                    <h3>
                        <i className="fa-solid fa-cart-shopping"></i> سلة المشتريات ({cartCount})
                    </h3>
                    <button className="close-menu-btn" onClick={() => setCartOpen(false)} aria-label="إغلاق">
                        &times;
                    </button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="cart-empty">
                        <i className="fa-solid fa-bag-shopping"></i>
                        <p>السلة فاضية</p>
                        <button
                            className="add-to-cart-btn"
                            onClick={() => {
                                setCartOpen(false);
                                selectCategory("all");
                            }}
                        >
                            تسوق الآن
                        </button>
                    </div>
                ) : (
                    <>
                        <ul className="cart-items">
                            {cartItems.map((item) => (
                                <li key={item.id} className="cart-item">
                                    <img src={item.img} alt={item.disc} />
                                    <div className="cart-item-info">
                                        <p className="cart-item-title">{item.disc}</p>
                                        <p className="cart-item-sub">{item.sm_disc}</p>
                                        <p className="cart-item-price">{formatPrice(item.price * item.qty)}</p>
                                        <div className="qty-control small">
                                            <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="زيادة">
                                                +
                                            </button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="تقليل">
                                                −
                                            </button>
                                        </div>
                                    </div>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="حذف">
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <div className="cart-footer">
                            <div className="cart-total">
                                <span>الإجمالي</span>
                                <strong>{formatPrice(cartTotal)}</strong>
                            </div>
                            <a className="whatsapp-btn" href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer">
                                إتمام الطلب عبر واتساب <i className="fa-brands fa-whatsapp"></i>
                            </a>
                            <button className="clear-cart-btn" onClick={clearCart}>
                                إفراغ السلة
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}
