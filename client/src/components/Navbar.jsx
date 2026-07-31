import { useState, useEffect } from "react";
import { useSocket } from "../context/SocketContext";

export default function Navbar({ onAdminClick }) {
    const { shopData, isConnected, onlineCount } = useSocket();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const links = [
        { href: "#services", label: "Services" },
        { href: "#about", label: "About" },
        { href: "#gallery", label: "Gallery" },
        { href: "#slots", label: "Slots" },
    ];

    const handleNav = (href) => {
        setMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-500
                    ${scrolled
                        ? "bg-white/95 border-b border-[#e8e8e8] shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 h-[68px] flex items-center justify-between">

                    {/* Brand */}
                    <a
                        href="#"
                        className="flex items-center gap-3"
                        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    >
                        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#c9a84c]/40">
                            <img src={shopData?.logoUrl || "/logo.png"} alt="logo" className="w-full h-full object-cover" />
                        </div>
                        <span
                            className="font-bold text-[#111111] hidden sm:block"
                            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", letterSpacing: "0.05em" }}
                        >
                            {shopData?.shopName || "Boboye"}
                        </span>
                    </a>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-8">
                        {links.map((l) => (
                            <button key={l.href} onClick={() => handleNav(l.href)} className="nav-link">
                                {l.label}
                            </button>
                        ))}
                    </div>

                    {/* Right actions */}
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-2 text-[10px] text-[#111111]/30 uppercase tracking-widest">
                            <span className={`w-1.5 h-1.5 rounded-full dot-pulse ${isConnected ? "bg-[#22c55e]" : "bg-red-400"}`} />
                            <span>{onlineCount} live</span>
                        </div>

                        <button
                            onClick={() => handleNav("#booking")}
                            className="btn-gold text-[10px] px-5 py-2.5 hidden sm:flex"
                        >
                            Book Now
                        </button>

                        <button
                            onClick={onAdminClick}
                            className="text-[#111111]/25 hover:text-[#c9a84c] transition-colors text-base px-1"
                            title="Admin"
                        >
                            ⚙
                        </button>

                        {/* Hamburger */}
                        <button
                            onClick={() => setMenuOpen((v) => !v)}
                            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9"
                            aria-label="Menu"
                        >
                            <span className={`block w-5 h-[1.5px] bg-[#111111] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
                            <span className={`block h-[1.5px] bg-[#111111] transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : "w-4"}`} />
                            <span className={`block w-5 h-[1.5px] bg-[#111111] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile drawer */}
            <div className={`fixed inset-0 z-[499] md:hidden transition-all duration-500 ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
                <div
                    className={`absolute inset-0 bg-[#111111]/20 transition-opacity duration-500 ${menuOpen ? "opacity-100" : "opacity-0"}`}
                    onClick={() => setMenuOpen(false)}
                />
                <div
                    className={`absolute top-[68px] left-0 right-0 bg-white border-b border-[#e8e8e8]
                        shadow-lg px-6 py-8 flex flex-col gap-6 transition-all duration-500
                        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
                >
                    {links.map((l) => (
                        <button
                            key={l.href}
                            onClick={() => handleNav(l.href)}
                            className="text-left text-[#111111]/60 hover:text-[#c9a84c] transition-colors uppercase tracking-[3px] text-xs font-semibold"
                        >
                            {l.label}
                        </button>
                    ))}
                    <div className="pt-4 border-t border-[#e8e8e8]">
                        <button onClick={() => handleNav("#booking")} className="btn-gold w-full text-xs py-3.5">
                            Book Appointment
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
