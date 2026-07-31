import { useEffect, useState } from "react";
import { useSocket } from "../context/SocketContext";

export default function Hero() {
    const { shopData } = useSocket();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(null);
    const mediaItems = shopData?.heroMedia || [];

    useEffect(() => {
        if (mediaItems.length <= 1) return;
        const interval = setInterval(() => {
            setPrevIndex(currentIndex);
            setCurrentIndex((prev) => (prev + 1) % mediaItems.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [mediaItems.length, currentIndex]);

    return (
        <header className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background slider */}
            <div className="absolute inset-0 z-0">
                {mediaItems.map((m, i) => (
                    <img key={i} src={m.url} alt="" className={`hero-media-item ${i === currentIndex ? "active" : ""}`} />
                ))}
                {mediaItems.length === 0 && (
                    <div className="absolute inset-0 bg-[#f0ece4]" />
                )}
            </div>

            {/* Overlay — dark enough to make white text legible over any photo */}
            <div className="absolute inset-0 z-10">
                <div className="absolute inset-0 bg-[#111111]/55" />
                <div className="absolute bottom-0 left-0 right-0 h-[50%] bg-gradient-to-t from-[#111111]/80 to-transparent" />
                <div className="absolute top-0 left-0 right-0 h-[25%] bg-gradient-to-b from-[#111111]/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-20 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-24 pb-20">
                <div className="max-w-2xl">
                    <span
                        className="text-[#c9a84c] uppercase tracking-[4px] text-xs font-semibold block mb-4 animate-fade-up"
                        style={{ animationDelay: "0.1s" }}
                    >
                        Premium Barbering Studio
                    </span>

                    <h1
                        className="font-bold leading-[1.0] tracking-tight text-white mt-4 mb-6 animate-fade-up"
                        style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "clamp(3rem, 9vw, 6.5rem)",
                            animationDelay: "0.2s",
                        }}
                    >
                        Precision &amp;<br />
                        <span className="gold-shimmer">Style.</span>
                    </h1>

                    <p
                        className="text-white/60 mb-10 leading-relaxed max-w-md animate-fade-up"
                        style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                            animationDelay: "0.35s",
                        }}
                    >
                        A grooming experience crafted for the modern gentleman. Every cut
                        tells a story — let us write yours.
                    </p>

                    <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.5s" }}>
                        <a href="#services" className="btn-gold">
                            Explore Services
                        </a>
                        <a
                            href="#slots"
                            className="bg-transparent text-white font-semibold px-7 py-3.5
                                uppercase tracking-widest text-xs rounded-none border border-white/30
                                transition-all duration-300 hover:border-[#c9a84c] hover:text-[#c9a84c]
                                inline-flex items-center justify-center"
                        >
                            Live Availability →
                        </a>
                    </div>
                </div>

                {/* Stats row */}
                <div className="mt-20 flex flex-wrap gap-8 sm:gap-16 border-t border-white/15 pt-8">
                    {[
                        { value: "5+", label: "Years of Craft" },
                        { value: "2K+", label: "Satisfied Clients" },
                        { value: "100%", label: "Premium Products" },
                    ].map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-1">
                            <span
                                className="text-[#c9a84c] font-bold"
                                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)" }}
                            >
                                {stat.value}
                            </span>
                            <span
                                className="text-white/45 uppercase tracking-[3px]"
                                style={{ fontSize: "0.65rem", fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 right-8 sm:right-14 z-20 flex flex-col items-center gap-2 opacity-40">
                <span className="text-white uppercase tracking-[4px]" style={{ fontSize: "0.55rem", writingMode: "vertical-rl" }}>
                    Scroll
                </span>
                <div className="w-[1px] h-10 bg-[#c9a84c]" />
            </div>

            {/* Slide dots */}
            {mediaItems.length > 1 && (
                <div className="absolute bottom-10 left-8 sm:left-14 z-20 flex gap-2">
                    {mediaItems.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => { setPrevIndex(currentIndex); setCurrentIndex(i); }}
                            className={`transition-all duration-500 rounded-full ${i === currentIndex ? "w-6 h-1.5 bg-[#c9a84c]" : "w-1.5 h-1.5 bg-white/40"
                                }`}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </header>
    );
}
