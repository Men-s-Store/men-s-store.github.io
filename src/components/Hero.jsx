import { useStore } from "../context/StoreContext";

export default function Hero() {
    const { selectCategory } = useStore();

    return (
        <div className="main_image">
            <div className="main_image_content">
                <h1>
                    أناقة تتجلى في <br />
                    أصغر التفاصيل
                </h1>
                <button onClick={() => selectCategory("all")}>تسوق الأن</button>
            </div>
        </div>
    );
}
