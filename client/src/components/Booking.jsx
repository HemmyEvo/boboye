import { useState } from "react";
import { useSocket } from "../context/SocketContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Booking() {
    const { shopData, emit, showToast } = useSocket();
    const [form, setForm] = useState({ name: "", service: "", date: "", time: "", phone: "" });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const leftRef = useScrollReveal();
    const rightRef = useScrollReveal();

    const today = new Date().toISOString().split("T")[0];
    const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await emit("make_appointment", form);
        if (res?.success) {
            const svc = shopData?.services?.find((s) => s.id === form.service);
            const svcName = svc ? `${svc.name} (${svc.price})` : form.service;
            const msg = encodeURIComponent(
                `*NEW APPOINTMENT*\n\n*Name:* ${form.name}\n*Service:* ${svcName}\n*Date:* ${form.date}\n*Time:* ${form.time}${form.phone ? `\n*Phone:* ${form.phone}` : ""}\n\nPlease confirm availability.`
            );
            if (shopData?.phone) window.open(`https://wa.me/${shopData.phone}?text=${msg}`, "_blank");
            setSubmitted(true);
            showToast("Appointment submitted!", "success");
            setTimeout(() => { setSubmitted(false); setForm({ name: "", service: "", date: "", time: "", phone: "" }); }, 5000);
        } else {
            showToast("Something went wrong. Please try again.", "error");
        }
        setLoading(false);
    };

    return (
        <section id="booking" className="bg-white py-[clamp(60px,10vh,130px)]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,8vw,90px)] items-start">

                    {/* Left info */}
                    <div ref={leftRef} className="scroll-reveal">
                        <span className="section-eyebrow">Reserve Your Seat</span>
                        <h2 className="section-title">Book an Appointment</h2>
                        <span className="gold-line mt-4" />
                        <p className="section-sub mt-5 max-w-sm">
                            Fill the form and we'll send you a confirmation on WhatsApp within minutes.
                        </p>

                        <div className="mt-10 flex flex-col gap-4">
                            {[
                                { icon: "📍", title: "Location", value: shopData?.address || "Visit us in-studio" },
                                { icon: "🕐", title: "Working Hours", value: shopData?.workingHours || "Mon–Sat, 9am – 8pm" },
                                { icon: "💬", title: "Confirmation", value: "Via WhatsApp — usually within 10 minutes" },
                            ].map((item) => (
                                <div key={item.title} className="flex items-start gap-4 px-5 py-4 border border-[#e8e8e8] bg-[#fafafa]">
                                    <span className="text-lg mt-0.5 flex-shrink-0">{item.icon}</span>
                                    <div>
                                        <p className="text-[#c9a84c] text-[10px] uppercase tracking-[3px] mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                            {item.title}
                                        </p>
                                        <p className="text-[#111111]/55 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {shopData?.phone && (
                            <a
                                href={`https://wa.me/${shopData.phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 flex items-center gap-3 text-[#111111]/40 hover:text-[#c9a84c] transition-colors text-sm group"
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                                <span>Message directly on WhatsApp</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </a>
                        )}
                    </div>

                    {/* Right form */}
                    <div ref={rightRef} className="scroll-reveal">
                        <div className="border border-[#e8e8e8] bg-[#fafafa] p-[clamp(24px,5vw,48px)]">
                            {submitted ? (
                                <div className="py-16 flex flex-col items-center gap-5 text-center">
                                    <div className="w-14 h-14 bg-[#c9a84c]/10 border border-[#c9a84c]/30 flex items-center justify-center">
                                        <span className="text-[#c9a84c] text-xl">✓</span>
                                    </div>
                                    <div>
                                        <p className="text-[#111111] font-bold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem" }}>
                                            Appointment Submitted
                                        </p>
                                        <p className="text-[#111111]/40 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                            Check WhatsApp — confirmation is on the way.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                    <Field label="Full Name">
                                        <input className="input-field" placeholder="John Doe" value={form.name} onChange={set("name")} required />
                                    </Field>
                                    <Field label="Phone (optional)">
                                        <input className="input-field" placeholder="+234 800 000 0000" value={form.phone} onChange={set("phone")} />
                                    </Field>
                                    <Field label="Select Service">
                                        <select id="service-select" className="input-field bg-white cursor-pointer" value={form.service} onChange={set("service")} required>
                                            <option value="">Choose a service...</option>
                                            {(shopData?.services || []).map((s) => (
                                                <option key={s.id} value={s.id}>{s.name} — {s.price}</option>
                                            ))}
                                        </select>
                                    </Field>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Field label="Date">
                                            <input type="date" className="input-field" min={today} value={form.date} onChange={set("date")} required />
                                        </Field>
                                        <Field label="Time">
                                            <input type="time" className="input-field" value={form.time} onChange={set("time")} required />
                                        </Field>
                                    </div>
                                    <button type="submit" disabled={loading} className="btn-gold w-full py-5 text-xs mt-1 disabled:opacity-50 disabled:cursor-not-allowed">
                                        {loading ? "Submitting..." : "Confirm on WhatsApp →"}
                                    </button>
                                    <p className="text-center text-[#111111]/25 text-[10px] uppercase tracking-widest -mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                        We'll confirm within 10 minutes
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Field({ label, children }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-[#111111]/35 text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {label}
            </label>
            {children}
        </div>
    );
}
