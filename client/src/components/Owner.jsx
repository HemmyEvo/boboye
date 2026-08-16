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
        <section id="about" className="bg-[#fafafa] py-16 md:py-24 lg:py-32 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

                {/* Header */}
                <div ref={secRef} className="mb-12 md:mb-20">
                    <span className="section-eyebrow text-[#c9a84c] uppercase tracking-widest text-sm font-semibold">The Craftsman</span>
                    <h2 className="section-title text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] mt-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        About the Studio
                    </h2>
                    <span className="block w-16 h-0.5 bg-[#c9a84c] mt-6 transition-all duration-500 hover:w-24" />
                </div>

                {/* Two-column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left: Images */}
                    <div ref={imgRef} className="relative w-full max-w-[500px] mx-auto lg:mx-0 lg:max-w-none">
                        
                        {/* Main Image */}
                        <div className="relative w-[85%] aspect-[3/4] overflow-hidden rounded-lg shadow-lg group cursor-pointer">
                            <div className="absolute inset-0 bg-black/10 z-10 transition-colors duration-500 group-hover:bg-transparent"></div>
                            <img 
                                src="/profilePics.jpeg" 
                                alt={owner.fullName} 
                                className="w-full h-full object-cover filter grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" 
                            />
                        </div>
                        
                        {/* Secondary Overlapping Image */}
                        <div className="absolute bottom-8 -right-4 w-[50%] md:w-[45%] aspect-square border-[8px] border-[#fafafa] bg-[#c9a84c]/10 shadow-2xl rounded-lg overflow-hidden group z-20 hidden sm:block">
                            <img 
                                src="/profile2.jpeg" 
                                alt="Barbering" 
                                className="w-full h-full object-cover filter grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" 
                            />
                        </div>
                        
                        {/* Experience Badge */}
                        <div className="absolute -bottom-6 right-[10%] sm:right-[35%] bg-[#c9a84c] text-white flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded shadow-xl z-30 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                            <span className="font-bold leading-none text-3xl sm:text-4xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                5+
                            </span>
                            <span className="uppercase tracking-widest text-center leading-tight mt-1 text-[10px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                Years
                            </span>
                        </div>
                    </div>

                    {/* Right: Text */}
                    <div ref={textRef} className="flex flex-col gap-8 mt-8 lg:mt-0">
                        <div>
                            <span className="text-[#c9a84c] uppercase tracking-[4px] text-xs font-semibold block mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {owner.role}
                            </span>
                            <h3 
                                className="text-[#111111] font-bold leading-tight text-4xl sm:text-5xl"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                {owner.fullName}
                            </h3>
                        </div>

                        <span className="block w-full h-[1px] bg-gradient-to-r from-[#c9a84c]/50 to-transparent" />

                        {owner.vision && (
                            <blockquote className="border-l-2 border-[#c9a84c] pl-6 py-1">
                                <p 
                                    className="text-[#111111]/80 italic leading-relaxed text-lg sm:text-xl"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    "{owner.vision}"
                                </p>
                            </blockquote>
                        )}

                        {owner.bio && (
                            <p className="text-[#111111]/60 leading-relaxed text-sm sm:text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {owner.bio}
                            </p>
                        )}

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 border-t border-[#e8e8e8] pt-8 mt-2">
                            {FALLBACK_STATS.map((s) => (
                                <div key={s.label} className="flex flex-col gap-2 group cursor-default">
                                    <span 
                                        className="text-[#c9a84c] font-bold leading-none text-3xl sm:text-4xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    >
                                        {s.value}
                                    </span>
                                    <span 
                                        className="text-[#111111]/40 uppercase leading-tight text-[10px] sm:text-[11px] tracking-widest transition-colors duration-300 group-hover:text-[#111111]/70"
                                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                    >
                                        {s.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <a href="#services" className="btn-gold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#c9a84c]/30 px-8 py-3 bg-[#c9a84c] text-white font-medium tracking-wide">
                                View Services
                            </a>
                            <a href="#booking" className="btn-ghost transition-all duration-300 hover:-translate-y-1 px-8 py-3 border border-[#111111]/20 text-[#111111] hover:border-[#c9a84c] hover:text-[#c9a84c] font-medium tracking-wide">
                                Book Appointment
                            </a>
                        </div>
                    </div>
                </div>

                {/* Philosophy strip */}
                <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[#e8e8e8] border border-[#e8e8e8] rounded-lg overflow-hidden shadow-sm">
                    {[
                        { icon: "✦", title: "Precision",   desc: "Every line, every fade — executed with surgical attention to detail." },
                        { icon: "✦", title: "Consistency", desc: "Walk in a stranger, leave looking exactly like the version you envisioned." },
                        { icon: "✦", title: "Respect",     desc: "Your time is valued. We run on schedule, every single appointment." },
                    ].map((item) => (
                        <div key={item.title} className="bg-[#fafafa] px-8 py-12 flex flex-col gap-4 group transition-all duration-500 hover:bg-white hover:z-10 hover:shadow-2xl cursor-default">
                            <span className="text-[#c9a84c] text-xl transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125 origin-center inline-block w-fit">
                                {item.icon}
                            </span>
                            <h4 className="text-[#111111] font-bold text-xl md:text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                {item.title}
                            </h4>
                            <p className="text-[#111111]/50 text-sm leading-relaxed transition-colors duration-300 group-hover:text-[#111111]/80" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}