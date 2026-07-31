import { useSocket } from "../context/SocketContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const FALLBACK_STATS = [
    { value: "5+",  label: "Years Experience"  },
    { value: "2K+", label: "Clients Served"    },
    { value: "10+", label: "Awards & Features" },
];

export default function Owner() {
    const { shopData } = useSocket();
    const owner = shopData?.owner;

    const secRef  = useScrollReveal();
    const imgRef  = useScrollReveal();
    const textRef = useScrollReveal();

    if (!owner) return null;

    return (
        <section id="about" className="bg-[#fafafa] py-[clamp(60px,10vh,130px)] overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* Header */}
                <div ref={secRef} className="scroll-reveal mb-[clamp(40px,7vw,70px)]">
                    <span className="section-eyebrow">The Craftsman</span>
                    <h2 className="section-title">About the Studio</h2>
                    <span className="gold-line mt-4" />
                </div>

                {/* Two-column */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,8vw,90px)] items-start">

                    {/* Images */}
                    <div ref={imgRef} className="scroll-reveal relative" style={{ minHeight: "clamp(360px, 50vw, 580px)" }}>
                        {owner.images?.[0] && (
                            <div className="absolute top-0 left-0 w-[78%] overflow-hidden" style={{ aspectRatio: "3/4" }}>
                                <img src={owner.images[0]} alt={owner.fullName} className="w-full h-full object-cover" />
                            </div>
                        )}
                        {owner.images?.[1] && (
                            <div className="absolute bottom-0 right-0 w-[50%] border-4 border-[#fafafa] overflow-hidden" style={{ aspectRatio: "1/1" }}>
                                <img src={owner.images[1]} alt="Barbering" className="w-full h-full object-cover grayscale" />
                            </div>
                        )}
                        {/* Accent square */}
                        <div
                            className="absolute bg-[#c9a84c]/15 border border-[#c9a84c]/25"
                            style={{ width: "clamp(60px,8vw,90px)", height: "clamp(60px,8vw,90px)", bottom: "12%", left: "-4%" }}
                        />
                        {/* Experience badge */}
                        <div
                            className="absolute bg-[#c9a84c] text-white flex flex-col items-center justify-center"
                            style={{ width: "clamp(80px,10vw,110px)", height: "clamp(80px,10vw,110px)", bottom: "18%", right: "4%", zIndex: 10 }}
                        >
                            <span className="font-bold leading-none" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.5rem,3vw,2.2rem)" }}>
                                5+
                            </span>
                            <span className="uppercase tracking-widest text-center leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.52rem" }}>
                                Years
                            </span>
                        </div>
                    </div>

                    {/* Text */}
                    <div ref={textRef} className="scroll-reveal flex flex-col gap-7">
                        <div>
                            <span className="text-[#c9a84c]/80 uppercase tracking-[4px] text-xs block mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {owner.role}
                            </span>
                            <h3
                                className="text-[#111111] font-bold leading-tight"
                                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,4vw,3rem)" }}
                            >
                                {owner.fullName}
                            </h3>
                        </div>

                        <span className="gold-line" />

                        {owner.vision && (
                            <blockquote className="border-l-2 border-[#c9a84c] pl-5">
                                <p
                                    className="text-[#111111]/75 italic leading-relaxed"
                                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.05rem,2vw,1.3rem)" }}
                                >
                                    "{owner.vision}"
                                </p>
                            </blockquote>
                        )}

                        {owner.bio && (
                            <p className="text-[#111111]/50 leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem" }}>
                                {owner.bio}
                            </p>
                        )}

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 border-t border-[#e8e8e8] pt-6 mt-1">
                            {FALLBACK_STATS.map((s) => (
                                <div key={s.label} className="flex flex-col gap-1">
                                    <span
                                        className="text-[#c9a84c] font-bold leading-none"
                                        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.4rem,2.5vw,1.9rem)" }}
                                    >
                                        {s.value}
                                    </span>
                                    <span
                                        className="text-[#111111]/35 uppercase leading-tight"
                                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", letterSpacing: "0.15em" }}
                                    >
                                        {s.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4 pt-2">
                            <a href="#services" className="btn-gold">View Services</a>
                            <a href="#booking"  className="btn-ghost">Book Appointment</a>
                        </div>
                    </div>
                </div>

                {/* Philosophy strip */}
                <div className="mt-[clamp(50px,9vw,100px)] grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#e8e8e8] border border-[#e8e8e8]">
                    {[
                        { icon: "✦", title: "Precision",    desc: "Every line, every fade — executed with surgical attention to detail." },
                        { icon: "✦", title: "Consistency",  desc: "Walk in a stranger, leave looking exactly like the version you envisioned." },
                        { icon: "✦", title: "Respect",      desc: "Your time is valued. We run on schedule, every single appointment." },
                    ].map((item) => (
                        <div key={item.title} className="bg-[#fafafa] px-8 py-10 flex flex-col gap-4">
                            <span className="text-[#c9a84c] text-lg">{item.icon}</span>
                            <h4 className="text-[#111111] font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>
                                {item.title}
                            </h4>
                            <p className="text-[#111111]/45 text-sm leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
