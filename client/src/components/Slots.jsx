import { useState } from "react";
import { useSocket } from "../context/SocketContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

function SlotCard({ slot, index }) {
    const { emit, showToast, shopData } = useSocket();
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ name: "", phone: "", service: "" });
    const [loading, setLoading] = useState(false);
    const ref = useScrollReveal();

    const spotsLeft = slot.capacity - slot.booked;
    const isFull = spotsLeft <= 0;
    const isOpen = slot.isOpen && !isFull;
    const fillPct = Math.round((slot.booked / slot.capacity) * 100);

    const handleBook = async (e) => {
        e.preventDefault();
        if (!form.name || !form.service) { showToast("Please fill all required fields", "error"); return; }
        setLoading(true);
        const res = await emit("book_slot", { slotId: slot.id, name: form.name, phone: form.phone, service: form.service });
        setLoading(false);
        if (res?.success) {
            showToast(`Slot booked — see you at ${slot.time}`, "success");
            setShowForm(false);
            setForm({ name: "", phone: "", service: "" });
        } else {
            showToast(res?.message || "Booking failed", "error");
        }
    };

    return (
        <div ref={ref} className="scroll-reveal" style={{ transitionDelay: `${index * 0.09}s` }}>
            <div className={`card flex flex-col transition-all duration-300
                ${isOpen ? "hover:-translate-y-1 hover:border-[#c9a84c]/30 hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]" : "opacity-60"}
                ${isFull ? "border-red-200" : ""}
                ${!slot.isOpen && !isFull ? "border-yellow-200" : ""}`}
            >
                {/* Header */}
                <div className="p-5 pb-4 flex justify-between items-start gap-3 border-b border-[#f0f0f0]">
                    <div>
                        <h3 className="font-bold text-[#111111]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
                            {slot.label}
                        </h3>
                        <p className="text-[#111111]/40 text-xs mt-1 uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            {slot.time}
                        </p>
                    </div>
                    {isOpen ? (
                        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#16a34a] font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] dot-pulse" /> Open
                        </span>
                    ) : isFull ? (
                        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-red-500 font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> Full
                        </span>
                    ) : (
                        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-yellow-600 font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> Closed
                        </span>
                    )}
                </div>

                {/* Capacity bar */}
                <div className="px-5 py-4">
                    <div className="flex justify-between text-[10px] text-[#111111]/30 mb-2 uppercase tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        <span>{slot.booked}/{slot.capacity} booked</span>
                        <span>{spotsLeft > 0 ? `${spotsLeft} left` : "Full"}</span>
                    </div>
                    <div className="h-[3px] bg-[#f0f0f0] overflow-hidden">
                        <div
                            className={`h-full transition-all duration-700 ${isFull ? "bg-red-400" : spotsLeft === 1 ? "bg-yellow-400" : "bg-[#c9a84c]"}`}
                            style={{ width: `${fillPct}%` }}
                        />
                    </div>
                </div>

                {/* Book */}
                {isOpen && (
                    <div className="px-5 pb-5">
                        <button
                            onClick={() => setShowForm((v) => !v)}
                            className={`w-full text-[10px] uppercase tracking-[3px] font-semibold py-3.5 transition-all duration-300 border
                                ${showForm
                                    ? "border-[#e0e0e0] text-[#111111]/40"
                                    : "border-[#c9a84c]/50 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-white"}`}
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            {showForm ? "Cancel" : "Reserve Slot"}
                        </button>

                        {showForm && (
                            <form onSubmit={handleBook} className="mt-4 flex flex-col gap-3 border-t border-[#f0f0f0] pt-4">
                                <input className="input-field text-sm py-3" placeholder="Your full name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                                <input className="input-field text-sm py-3" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                                <select className="input-field text-sm py-3 bg-white" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} required>
                                    <option value="">Select service *</option>
                                    {(shopData?.services || []).map((s) => (
                                        <option key={s.id} value={s.name}>{s.name} — {s.price}</option>
                                    ))}
                                </select>
                                <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 text-[10px] disabled:opacity-50">
                                    {loading ? "Booking..." : "Confirm Reservation"}
                                </button>
                            </form>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Slots() {
    const { slots } = useSocket();
    const headerRef = useScrollReveal();
    const openCount = slots.filter((s) => s.isOpen && s.booked < s.capacity).length;

    return (
        <section id="slots" className="bg-[#fafafa] py-[clamp(60px,10vh,130px)]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

                <div ref={headerRef} className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-[clamp(36px,6vw,64px)]">
                    <div>
                        <span className="section-eyebrow">Today's Availability</span>
                        <h2 className="section-title">Live Slots</h2>
                        <span className="gold-line mt-4" />
                        <p className="section-sub mt-4">Updates in real time — no refresh needed.</p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="w-2 h-2 rounded-full bg-[#22c55e] dot-pulse" />
                        <span className="text-[#16a34a] text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            {openCount > 0 ? `${openCount} open` : "Fully booked"}
                        </span>
                    </div>
                </div>

                {slots.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                        {slots.map((slot, i) => <SlotCard key={slot.id} slot={slot} index={i} />)}
                    </div>
                ) : (
                    <div className="border border-[#e8e8e8] bg-white py-20 text-center">
                        <p className="text-[#111111]/25 uppercase tracking-[4px] text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            No slots configured yet
                        </p>
                    </div>
                )}

                {/* Bridge */}
                <div className="mt-12 border border-[#e8e8e8] bg-white px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                    <div>
                        <p className="text-[#111111] font-semibold mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>
                            Prefer a specific date &amp; time?
                        </p>
                        <p className="text-[#111111]/40 text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Book a dedicated appointment and we'll confirm via WhatsApp.
                        </p>
                    </div>
                    <a href="#booking" className="btn-gold text-[10px] whitespace-nowrap">Make Appointment →</a>
                </div>
            </div>
        </section>
    );
}
