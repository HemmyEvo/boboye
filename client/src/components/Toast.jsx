import { useEffect, useState } from "react";

export default function Toast({ toast }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (toast) {
            setVisible(true);
            const t = setTimeout(() => setVisible(false), 3500);
            return () => clearTimeout(t);
        }
    }, [toast?.id]);

    if (!toast) return null;

    const styles = {
        success: "bg-[#c9a84c] text-white",
        error: "bg-white text-red-600 border border-red-200 shadow-lg",
        info: "bg-white text-[#111111] border border-[#e8e8e8] shadow-lg",
    };

    return (
        <div
            className={`fixed bottom-6 left-1/2 z-[9000] px-6 py-4
                font-semibold text-xs uppercase tracking-[3px]
                transition-all duration-500 -translate-x-1/2
                ${styles[toast.type] || styles.info}
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
            {toast.message}
        </div>
    );
}
