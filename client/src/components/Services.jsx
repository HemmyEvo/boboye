import { useSocket } from "../context/SocketContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

function ServiceCard({ svc, index }) {
    const ref = useScrollReveal();

    const scrollToBooking = () => {
        const select = document.getElementById("service-select");
        if (select) {
            select.value = svc.id;
            select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
        if (select) {
            select.style.borderColor = "#c9a84c";
            setTimeout(() => { select.style.borderColor = ""; }, 1500);
        }
    };

    return (
        <div
            ref={ref}
            className="scroll-reveal group card flex flex-col overflow-hidden
                transition-all duration-500 hover:-translate-y-1
                hover:border-[#c9a84c]/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
            style={{ transitionDelay: `${index * 0.07}s` }}
        >
            {svc.image && (
                <div className="overflow-hidden h-[clamp(180px,20vw,230px)] relative">
                    <img
                        src={svc.image}
                        alt={svc.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-[#c9a84c] text-white text-xs font-bold px-3 py-1.5 uppercase tracking-wider">
                        {svc.price}
                    </div>
                </div>
            )}

            <div className="p-6 flex flex-col flex-1 gap-3">
                {!svc.image && (
                    <span className="text-[#c9a84c] font-bold text-xl">{svc.price}</span>
                )}
                <h3
                    className="font-bold text-[#111111] leading-tight"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.15rem, 2vw, 1.35rem)" }}
                >
                    {svc.name}
                </h3>
                <p className="text-[#111111]/45 text-sm flex-1 leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {svc.description}
                </p>
                <button
                    onClick={scrollToBooking}
                    className="mt-2 w-full border border-[#e0e0e0] text-[#111111]/40 text-[10px]
                        uppercase tracking-[3px] py-3.5 transition-all duration-300
                        group-hover:border-[#c9a84c] group-hover:text-[#c9a84c] font-semibold"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                    Book This Style
                </button>
            </div>
        </div>
    );
}

export default function Services() {
    const { shopData } = useSocket();
    const services = shopData?.services || [];
    const headerRef = useScrollReveal();

    return (
        <section id="services" className="bg-white py-[clamp(60px,10vh,130px)]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

                <div ref={headerRef} className="scroll-reveal mb-[clamp(40px,7vw,70px)]">
                    <span className="section-eyebrow">What We Offer</span>
                    <h2 className="section-title">Our Services</h2>
                    <span className="gold-line mt-4" />
                    <p className="section-sub max-w-md mt-4">
                        Each service is a craft. Select a style to book directly with the team.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                    {services.map((svc, i) => (
                        <ServiceCard key={svc.id} svc={svc} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
