import { useEffect, useRef, useState } from "react";
import { useStore } from "../context/StoreContext";
import { CATEGORY_LABELS, NAV_LINKS } from "../data/store";

export default function Navbar() {
    const { category, selectCategory, cartCount, favorites, setCartOpen, setMenuOpen, search, setSearch, scrollToProducts } =
        useStore();
    const [searchOpen, setSearchOpen] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        if (searchOpen) inputRef.current?.focus();
    }, [searchOpen]);

    const toggleSearch = () => {
        if (searchOpen) setSearch("");
        setSearchOpen((open) => !open);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        scrollToProducts();
        inputRef.current?.blur();
    };

    return (
        <header id="hero" className="nav">
            <div className="nav_inner">
                <div className="nav_lef">
                    <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="السلة">
                        <i className="fa-solid fa-cart-shopping"></i>
                        {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </button>
                    <button className="icon-btn" onClick={toggleSearch} aria-label="بحث">
                        <i className={`fa-solid ${searchOpen ? "fa-xmark" : "fa-magnifying-glass"}`}></i>
                    </button>
                    <button className="icon-btn" onClick={() => selectCategory("favorites")} aria-label="المفضلة">
                        <i className={`fa-${category === "favorites" ? "solid" : "regular"} fa-heart`}></i>
                        {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
                    </button>
                </div>

                <nav className="nav_middle">
                    <ul>
                        {NAV_LINKS.map((cat) => (
                            <li
                                key={cat}
                                className={category === cat ? "active_nav_links" : ""}
                                onClick={() => selectCategory(cat)}
                            >
                                {CATEGORY_LABELS[cat]}
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="nav_right">
                    <h2>
                        <span>Men's</span> Store
                    </h2>
                    <button className="icon-btn bars" onClick={() => setMenuOpen(true)} aria-label="القائمة">
                        <i className="fa-solid fa-bars"></i>
                    </button>
                </div>
            </div>

            <form className={`search-bar ${searchOpen ? "open" : ""}`} onSubmit={handleSearchSubmit}>
                <i className="fa-solid fa-magnifying-glass"></i>
                <input
                    ref={inputRef}
                    type="search"
                    dir="rtl"
                    placeholder="ابحث عن ساعة، محفظة، حزام..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    tabIndex={searchOpen ? 0 : -1}
                />
            </form>
        </header>
    );
}
