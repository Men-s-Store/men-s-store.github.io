import { useEffect } from "react";
import { useStore } from "./context/StoreContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MobileMenu from "./components/MobileMenu";
import ProductSection from "./components/ProductSection";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import About from "./components/About";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import ScrollTopButton from "./components/ScrollTopButton";

export default function App() {
    const { selectedProduct, setSelectedProduct, isCartOpen, setCartOpen, isMenuOpen, setMenuOpen } = useStore();
    const anyOverlayOpen = Boolean(selectedProduct) || isCartOpen || isMenuOpen;

    // منع سكرول الصفحة لما يكون فيه نافذة مفتوحة
    useEffect(() => {
        document.body.style.overflow = anyOverlayOpen ? "hidden" : "";
    }, [anyOverlayOpen]);

    // إغلاق أي نافذة بزر Escape
    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== "Escape") return;
            setSelectedProduct(null);
            setCartOpen(false);
            setMenuOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [setSelectedProduct, setCartOpen, setMenuOpen]);

    return (
        <>
            <section>
                <Navbar />
                <Hero />
                <MobileMenu />
                <ProductSection />
            </section>
            <About />
            <ProductModal />
            <CartDrawer />
            <Footer />
            <Toast />
            <ScrollTopButton />
        </>
    );
}
