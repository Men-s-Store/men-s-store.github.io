import { useMemo } from "react";
import { useStore } from "../context/StoreContext";
import { CATEGORY_LABELS, FILTERS } from "../data/store";
import ProductCard from "./ProductCard";

const normalize = (text) =>
    String(text)
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .trim();

export default function ProductSection() {
    const { products, category, selectCategory, search, setSearch, favorites } = useStore();

    const visibleProducts = useMemo(() => {
        let list;
        if (category === "trending") {
            // أحدث الصيحات = الأعلى تقييماً
            list = [...products].sort((a, b) => b.num_rate - a.num_rate).slice(0, 16);
        } else if (category === "favorites") {
            list = products.filter((p) => favorites.includes(p.id));
        } else if (category === "all") {
            list = products;
        } else {
            list = products.filter((p) => p.category === category);
        }

        const query = normalize(search);
        if (query) {
            list = list.filter((p) =>
                normalize(`${p.disc} ${p.sm_disc} ${CATEGORY_LABELS[p.category]} ${p.price}`).includes(query),
            );
        }
        return list;
    }, [products, category, favorites, search]);

    const showExtraTitle = !FILTERS.includes(category);

    return (
        <div className="product_section" id="products-section">
            <div className="filters">
                {FILTERS.map((cat) => (
                    <button
                        key={cat}
                        className={`filter-btn ${category === cat ? "active_filter" : ""}`}
                        onClick={() => selectCategory(cat, { scroll: false })}
                    >
                        {CATEGORY_LABELS[cat]}
                    </button>
                ))}
            </div>

            <div className="results-info" dir="rtl">
                {showExtraTitle && <h3>{CATEGORY_LABELS[category]}</h3>}
                {search && (
                    <p>
                        نتائج البحث عن "<span>{search}</span>": {visibleProducts.length} منتج
                        <button onClick={() => setSearch("")}>مسح البحث</button>
                    </p>
                )}
            </div>

            {visibleProducts.length > 0 ? (
                <div id="products" className="products">
                    {visibleProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="empty-state" id="products">
                    <i className={`fa-solid ${category === "favorites" && !search ? "fa-heart-crack" : "fa-box-open"}`}></i>
                    <p>
                        {category === "favorites" && !search
                            ? "لسه مضفتش منتجات للمفضلة"
                            : "لا توجد منتجات مطابقة"}
                    </p>
                    <button className="filter-btn active_filter" onClick={() => {
                        setSearch("");
                        selectCategory("all", { scroll: false });
                    }}>
                        عرض كل المنتجات
                    </button>
                </div>
            )}
        </div>
    );
}
