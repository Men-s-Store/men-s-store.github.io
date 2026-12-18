import { useStore } from "../context/StoreContext";

export default function Toast() {
    const { toast } = useStore();
    if (!toast) return null;
    return (
        <div className="toast" key={toast.key} role="status">
            {toast.message}
        </div>
    );
}
