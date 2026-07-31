import { useEffect, useState } from "react";

export default function Loader({ logoUrl, onDone }) {
    const [phase, setPhase] = useState("hold");

    useEffect(() => {
        const t1 = setTimeout(() => setPhase("open"), 900);
        const t2 = setTimeout(onDone, 900 + 1300);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, [onDone]);

    return (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
            {/* Left curtain */}
            <div
                className={`curtain-left ${phase === "open" ? "open" : ""}`}
                style={{ background: "#ffffff", borderRight: "1px solid #ebebeb" }}
            >
                <div
                    className="absolute inset-0 flex items-center justify-end pr-8"
                    style={{ opacity: phase === "open" ? 0 : 1, transition: "opacity 0.4s ease" }}
                >
                    <div className="flex flex-col items-center gap-5">
                        <img
                            src={logoUrl || "/logo.png"}
                            alt="Loading"
                            className="w-[clamp(70px,12vw,110px)] h-[clamp(70px,12vw,110px)] object-cover rounded-full"
                        />
                        <span className="gold-line" />
                    </div>
                </div>
            </div>

            {/* Right curtain */}
            <div
                className={`curtain-right ${phase === "open" ? "open" : ""}`}
                style={{ background: "#ffffff", borderLeft: "1px solid #ebebeb" }}
            >
                <div
                    className="absolute inset-0 flex items-center justify-start pl-8"
                    style={{ opacity: phase === "open" ? 0 : 1, transition: "opacity 0.4s ease" }}
                >
                    <div className="flex flex-col gap-3">
                        <span className="section-eyebrow" style={{ letterSpacing: "6px" }}>
                            Welcome
                        </span>
                        <p
                            className="text-[#111111]/40 text-xs uppercase tracking-[3px]"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            Precision &amp; Style
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
