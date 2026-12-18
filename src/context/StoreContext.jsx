import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import products from "../data/products";

const StoreContext = createContext(null);

function usePersistentState(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* التخزين غير متاح */
        }
    }, [key, value]);

    return [value, setValue];
}

const productsById = Object.fromEntries(products.map((p) => [p.id, p]));

export function StoreProvider({ children }) {
    // ===== الفلترة والبحث =====
    const [category, setCategory] = useState("all");
    const [search, setSearch] = useState("");

    // ===== السلة والمفضلة =====
    const [cart, setCart] = usePersistentState("mens-store-cart", []); // [{ id, qty }]
    const [favorites, setFavorites] = usePersistentState("mens-store-favorites", []); // [id]

    // ===== واجهة المستخدم =====
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isCartOpen, setCartOpen] = useState(false);
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [toast, setToast] = useState(null);
    const toastTimer = useRef();

    const showToast = useCallback((message) => {
        clearTimeout(toastTimer.current);
        setToast({ message, key: Date.now() });
        toastTimer.current = setTimeout(() => setToast(null), 2200);
    }, []);

    // ===== عمليات السلة =====
    const addToCart = useCallback(
        (id, qty = 1) => {
            setCart((prev) => {
                const exists = prev.find((item) => item.id === id);
                if (exists) {
                    return prev.map((item) => (item.id === id ? { ...item, qty: item.qty + qty } : item));
                }
                return [...prev, { id, qty }];
            });
            showToast("تمت الإضافة إلى السلة ✓");
        },
        [setCart, showToast],
    );

    const updateQty = useCallback(
        (id, qty) => {
            setCart((prev) =>
                qty <= 0 ? prev.filter((item) => item.id !== id) : prev.map((item) => (item.id === id ? { ...item, qty } : item)),
            );
        },
        [setCart],
    );

    const removeFromCart = useCallback((id) => setCart((prev) => prev.filter((item) => item.id !== id)), [setCart]);

    const clearCart = useCallback(() => setCart([]), [setCart]);

    // ===== المفضلة =====
    const toggleFavorite = useCallback(
        (id) => {
            const isFav = favorites.includes(id);
            setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
            showToast(isFav ? "تمت الإزالة من المفضلة" : "تمت الإضافة إلى المفضلة ❤");
        },
        [favorites, setFavorites, showToast],
    );

    // عناصر السلة مع بيانات المنتج (مع تجاهل أي منتج اتحذف من البيانات)
    const cartItems = useMemo(
        () => cart.filter((item) => productsById[item.id]).map((item) => ({ ...productsById[item.id], qty: item.qty })),
        [cart],
    );
    const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const cartTotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);

    const scrollToProducts = useCallback(() => {
        document.getElementById("products-section")?.scrollIntoView({ behavior: "smooth" });
    }, []);

    // اختيار قسم + النزول لقسم المنتجات
    const selectCategory = useCallback(
        (cat, { scroll = true } = {}) => {
            setCategory(cat);
            setMenuOpen(false);
            if (scroll) scrollToProducts();
        },
        [scrollToProducts],
    );

    const value = {
        products,
        category,
        selectCategory,
        search,
        setSearch,
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        favorites,
        toggleFavorite,
        selectedProduct,
        setSelectedProduct,
        isCartOpen,
        setCartOpen,
        isMenuOpen,
        setMenuOpen,
        toast,
        scrollToProducts,
    };

    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
    const ctx = useContext(StoreContext);
    if (!ctx) throw new Error("useStore must be used inside StoreProvider");
    return ctx;
}
