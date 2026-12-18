import { useStore } from "../context/StoreContext";
import { CATEGORY_LABELS, NAV_LINKS } from "../data/store";

const MOBILE_LINKS = [...NAV_LINKS, "handbags", "favorites"];

export default function MobileMenu() {
    const { isMenuOpen, setMenuOpen, category, selectCategory, setCartOpen, cartCount } = useStore();

    return (
        <>
            <div className={`mobile-menu-overlay ${isMenuOpen ? "active" : ""}`} onClick={() => setMenuOpen(false)} />

            <aside className={`mobile-menu ${isMenuOpen ? "open" : ""}`} dir="rtl" aria-hidden={!isMenuOpen}>
                <div className="mobile-menu-header">
                    <h3>القائمة</h3>
                    <button className="close-menu-btn" onClick={() => setMenuOpen(false)} aria-label="إغلاق">
                        &times;
                    </button>
                </div>

                <ul className="mobile-nav-links">
                    {MOBILE_LINKS.map((cat) => (
                        <li key={cat} className={category === cat ? "active" : ""} onClick={() => selectCategory(cat)}>
                            {CATEGORY_LABELS[cat]}
                        </li>
                    ))}
                    <li
                        onClick={() => {
                            setMenuOpen(false);
                            setCartOpen(true);
                        }}
                    >
                        السلة {cartCount > 0 && `(${cartCount})`}
                    </li>
                </ul>
            </aside>
        </>
    );
}
