import { useSocket } from "../context/SocketContext";

export default function Footer() {
    const { shopData, isConnected, onlineCount } = useSocket();

    const links = [
        { href: "#services", label: "Services" },
        { href: "#about", label: "About" },
        { href: "#gallery", label: "Gallery" },
        { href: "#slots", label: "Slots" },
        { href: "#booking", label: "Book" },
    ];

    return (
        <footer className="bg-[#fafafa] border-t border-[#e8e8e8]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-[clamp(50px,8vw,90px)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">

                    {/* Brand */}
                    <div className="flex flex-col gap-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#c9a84c]/30 flex-shrink-0">
                                <img src={shopData?.logoUrl || "/logo.png"} alt="logo" className="w-full h-full object-cover" />
                            </div>
                            <span className="text-[#111111] font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", letterSpacing: "0.04em" }}>
                                {shopData?.shopName || "Boboye"}
                            </span>
                        </div>
                        <p className="text-[#111111]/40 text-sm leading-relaxed max-w-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            A premium barbering studio committed to precision, style, and the modern gentleman.
                        </p>
                        <span className="gold-line" />
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-4">
                        <p className="text-[#c9a84c] text-[10px] uppercase tracking-[4px] mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Navigation
                        </p>
                        {links.map((l) => (
                            <a key={l.href} href={l.href} className="text-[#111111]/45 hover:text-[#c9a84c] transition-colors text-sm w-fit" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {l.label}
                            </a>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col gap-4">
                        <p className="text-[#c9a84c] text-[10px] uppercase tracking-[4px] mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Visit Us
                        </p>
                        {shopData?.address && (
                            <p className="text-[#111111]/45 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{shopData.address}</p>
                        )}
                        {shopData?.workingHours && (
                            <p className="text-[#111111]/45 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{shopData.workingHours}</p>
                        )}
                        {shopData?.phone && (
                            <a
                                href={`https://wa.me/${shopData.phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#111111]/45 hover:text-[#c9a84c] transition-colors text-sm w-fit"
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                WhatsApp: {shopData.phone}
                            </a>
                        )}
                        <a href="#booking" className="btn-gold mt-2 self-start text-[10px] py-3 px-5">
                            Book Now →
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-[#e8e8e8] px-5 sm:px-8 lg:px-14 py-5">
                <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-[#111111]/25 text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        © {new Date().getFullYear()} {shopData?.shopName || "Boboye"}. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? "bg-[#22c55e]" : "bg-red-400"}`} />
                        <span className="text-[#111111]/25 text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            {isConnected ? `Live · ${onlineCount} online` : "Offline"}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
