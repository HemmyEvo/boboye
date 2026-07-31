import { useState } from "react";
import { useSocket } from "../context/SocketContext";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Extract TikTok video ID from a full URL like https://www.tiktok.com/@user/video/7161869801363672326 */
function extractTikTokId(url) {
    if (!url) return "";
    const match = url.match(/\/video\/(\d+)/);
    return match ? match[1] : url.trim();
}

// ─── Design primitives ────────────────────────────────────────────────────────

function Field({ label, children, hint }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-[#111111]/40 text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {label}
            </label>
            {children}
            {hint && <p className="text-[#111111]/25 text-[10px] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{hint}</p>}
        </div>
    );
}

function SectionCard({ title, children }) {
    return (
        <div className="border border-[#e8e8e8] bg-white p-6">
            <h3
                className="font-bold text-[#111111] mb-5 uppercase tracking-[3px] text-xs border-b border-[#f0f0f0] pb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
                {title}
            </h3>
            {children}
        </div>
    );
}

function AdminBtn({ children, onClick, type = "button", disabled, variant = "gold", className = "" }) {
    const base = "w-full text-[10px] uppercase tracking-[3px] font-semibold py-3.5 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed";
    const variants = {
        gold:    "bg-[#c9a84c] text-white hover:bg-[#b8963e]",
        ghost:   "bg-transparent border border-[#e0e0e0] text-[#111111]/60 hover:border-[#c9a84c] hover:text-[#c9a84c]",
        danger:  "bg-transparent border border-red-200 text-red-400 hover:bg-red-50",
    };
    return (
        <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {children}
        </button>
    );
}

function AdminInput({ className = "", ...props }) {
    return (
        <input
            className={`w-full bg-[#fafafa] border border-[#e0e0e0] px-4 py-3 text-[#111111] text-sm
                outline-none transition-all duration-200 focus:border-[#c9a84c] placeholder-[#111111]/25 rounded-none ${className}`}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            {...props}
        />
    );
}

function StatusBadge({ status }) {
    const map = {
        pending:   "bg-yellow-50  text-yellow-600  border-yellow-200",
        confirmed: "bg-green-50   text-green-600   border-green-200",
        cancelled: "bg-red-50     text-red-500     border-red-200",
        completed: "bg-blue-50    text-blue-500    border-blue-200",
    };
    return (
        <span className={`text-[10px] font-semibold px-2.5 py-1 border capitalize ${map[status] || map.pending}`} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {status}
        </span>
    );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────

function LoginForm({ onLogin }) {
    const { emit, showToast } = useSocket();
    const [creds, setCreds] = useState({ username: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await emit("admin_login", creds);
        setLoading(false);
        if (res?.success) { onLogin(); showToast("Welcome back 💈", "success"); }
        else showToast(res?.message || "Wrong credentials", "error");
    };

    return (
        <div className="flex flex-col items-center justify-center h-full py-20 px-4">
            <div className="w-full max-w-sm">
                <span className="text-[#c9a84c] uppercase tracking-[4px] text-[10px] font-semibold block mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Owner Access
                </span>
                <h2
                    className="text-[#111111] font-bold mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem" }}
                >
                    Admin Login
                </h2>
                <div className="w-10 h-[2px] bg-[#c9a84c] mb-8" />

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <Field label="Username">
                        <AdminInput placeholder="admin" value={creds.username} onChange={(e) => setCreds({ ...creds, username: e.target.value })} required />
                    </Field>
                    <Field label="Password">
                        <AdminInput type="password" placeholder="••••••••" value={creds.password} onChange={(e) => setCreds({ ...creds, password: e.target.value })} required />
                    </Field>
                    <AdminBtn type="submit" disabled={loading} variant="gold">
                        {loading ? "Logging in..." : "Login →"}
                    </AdminBtn>
                </form>
                <p className="text-[#111111]/20 text-[10px] mt-6 text-center uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Default: admin / boboye2024
                </p>
            </div>
        </div>
    );
}

// ─── SLOT MANAGER ─────────────────────────────────────────────────────────────

function SlotManager() {
    const { slots, emit, showToast } = useSocket();
    const [newSlot, setNewSlot] = useState({ label: "", time: "", capacity: 3 });
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({});

    const toggle = async (slot) => {
        await emit("admin_toggle_slot", { slotId: slot.id, isOpen: !slot.isOpen });
        showToast(`Slot "${slot.label}" ${!slot.isOpen ? "opened" : "closed"}`, "info");
    };

    const deleteSlot = async (slotId) => {
        if (!confirm("Delete this slot?")) return;
        await emit("admin_delete_slot", { slotId });
        showToast("Slot deleted", "info");
    };

    const addSlot = async (e) => {
        e.preventDefault();
        const res = await emit("admin_add_slot", newSlot);
        if (res?.success) { showToast("Slot added!", "success"); setNewSlot({ label: "", time: "", capacity: 3 }); }
    };

    const saveEdit = async () => {
        await emit("admin_update_slot", { id: editId, ...editData });
        showToast("Slot updated", "success");
        setEditId(null);
    };

    return (
        <div className="flex flex-col gap-3">
            {slots.map((slot) => (
                <div key={slot.id} className="border border-[#f0f0f0] bg-[#fafafa] p-4">
                    {editId === slot.id ? (
                        <div className="flex flex-col gap-3">
                            <AdminInput value={editData.label} onChange={(e) => setEditData({ ...editData, label: e.target.value })} placeholder="Session name" />
                            <AdminInput value={editData.time} onChange={(e) => setEditData({ ...editData, time: e.target.value })} placeholder="Time e.g. 9:00 AM – 11:00 AM" />
                            <AdminInput type="number" value={editData.capacity} onChange={(e) => setEditData({ ...editData, capacity: +e.target.value })} placeholder="Capacity" min={1} />
                            <div className="grid grid-cols-2 gap-2">
                                <AdminBtn onClick={saveEdit} variant="gold">Save</AdminBtn>
                                <AdminBtn onClick={() => setEditId(null)} variant="ghost">Cancel</AdminBtn>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-[#111111] text-sm truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{slot.label}</p>
                                <p className="text-[#111111]/40 text-xs mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{slot.time}</p>
                                <div className="flex items-center gap-3 mt-2">
                                    <div className="flex-1 h-[3px] bg-[#e8e8e8]">
                                        <div
                                            className="h-full bg-[#c9a84c] transition-all"
                                            style={{ width: `${Math.round((slot.booked / slot.capacity) * 100)}%` }}
                                        />
                                    </div>
                                    <span className="text-[#111111]/35 text-[10px] whitespace-nowrap" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                        {slot.booked}/{slot.capacity}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <button
                                    onClick={() => toggle(slot)}
                                    className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest border transition-all ${
                                        slot.isOpen
                                            ? "bg-green-50 text-green-600 border-green-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200"
                                            : "bg-red-50 text-red-500 border-red-200 hover:bg-green-50 hover:text-green-600 hover:border-green-200"
                                    }`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    {slot.isOpen ? "Open" : "Closed"}
                                </button>
                                <button
                                    onClick={() => { setEditId(slot.id); setEditData({ label: slot.label, time: slot.time, capacity: slot.capacity }); }}
                                    className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest border border-[#e0e0e0] text-[#111111]/50 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all"
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteSlot(slot.id)}
                                    className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest border border-red-200 text-red-400 hover:bg-red-50 transition-all"
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ))}

            {/* Add new slot */}
            <div className="border border-dashed border-[#c9a84c]/40 bg-[#fffdf7] p-5 mt-2">
                <p className="text-[#c9a84c] text-[10px] uppercase tracking-[3px] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    + Add New Slot
                </p>
                <form onSubmit={addSlot} className="flex flex-col gap-3">
                    <AdminInput placeholder="Session name e.g. Morning Session" value={newSlot.label} onChange={(e) => setNewSlot({ ...newSlot, label: e.target.value })} required />
                    <AdminInput placeholder="Time e.g. 9:00 AM – 11:00 AM" value={newSlot.time} onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })} required />
                    <AdminInput type="number" placeholder="Max clients (capacity)" value={newSlot.capacity} onChange={(e) => setNewSlot({ ...newSlot, capacity: +e.target.value })} min={1} required />
                    <AdminBtn type="submit" variant="gold">Add Slot</AdminBtn>
                </form>
            </div>
        </div>
    );
}

// ─── APPOINTMENTS ─────────────────────────────────────────────────────────────

function AppointmentsManager() {
    const { appointments, emit, showToast } = useSocket();

    const updateStatus = async (id, status) => {
        await emit("admin_update_appointment", { id, status });
        showToast(`Marked as ${status}`, "info");
    };

    if (appointments.length === 0) {
        return (
            <div className="py-12 text-center border border-dashed border-[#e8e8e8]">
                <p className="text-[#111111]/25 text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    No appointments yet
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3 max-h-[520px] overflow-y-auto pr-1">
            {[...appointments].reverse().map((apt) => (
                <div key={apt.id} className="border border-[#f0f0f0] bg-[#fafafa] p-4">
                    <div className="flex justify-between items-start gap-3 mb-3">
                        <div>
                            <p className="font-semibold text-[#111111] text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{apt.name}</p>
                            <p className="text-[#111111]/45 text-xs mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{apt.service || apt.slotLabel}</p>
                            <p className="text-[#111111]/30 text-xs mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{apt.slotTime}</p>
                            {apt.phone && <p className="text-[#111111]/30 text-xs mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>📞 {apt.phone}</p>}
                        </div>
                        <StatusBadge status={apt.status} />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {["confirmed", "completed", "cancelled"].map((s) => (
                            <button
                                key={s}
                                onClick={() => updateStatus(apt.id, s)}
                                disabled={apt.status === s}
                                className="text-[10px] px-3 py-1.5 border border-[#e0e0e0] text-[#111111]/40
                                    hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all
                                    disabled:opacity-25 disabled:cursor-not-allowed capitalize"
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ─── SHOP SETTINGS ────────────────────────────────────────────────────────────

function ShopSettings() {
    const { shopData, emit, showToast } = useSocket();

    const [form, setForm] = useState({
        shopName:         shopData?.shopName         || "",
        phone:            shopData?.phone            || "",
        address:          shopData?.address          || "",
        workingHours:     shopData?.workingHours     || "",
        tiktokUsername:   shopData?.tiktokUsername   || "",
        tiktokProfileUrl: shopData?.tiktokProfileUrl || "",
    });

    // Each video stored as { url, caption } — URL is the full TikTok URL
    const [videos, setVideos] = useState(
        (shopData?.tiktokVideos || []).map((v) => ({
            url:     v.url     || (v.id ? `https://www.tiktok.com/${shopData?.tiktokUsername || "@user"}/video/${v.id}` : ""),
            caption: v.caption || "",
        }))
    );

    const [newPassword, setNewPassword] = useState("");

    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const saveShop = async (e) => {
        e.preventDefault();
        // Convert URLs → { id, url, caption } objects for the server
        const tiktokVideos = videos
            .filter((v) => v.url.trim())
            .map((v) => ({
                id:      extractTikTokId(v.url),
                url:     v.url.trim(),
                caption: v.caption,
            }));

        const res = await emit("admin_update_shop", { ...form, tiktokVideos });
        if (res?.success) showToast("Settings saved!", "success");
        else showToast("Save failed", "error");
    };

    const savePassword = async (e) => {
        e.preventDefault();
        if (newPassword.length < 6) { showToast("Min 6 characters", "error"); return; }
        const res = await emit("admin_update_password", { newPassword });
        if (res?.success) { showToast("Password updated!", "success"); setNewPassword(""); }
    };

    const addVideo  = () => setVideos([...videos, { url: "", caption: "" }]);
    const removeVideo = (i) => setVideos(videos.filter((_, idx) => idx !== i));
    const updateVideo = (i, field, val) => {
        const updated = [...videos];
        updated[i] = { ...updated[i], [field]: val };
        setVideos(updated);
    };

    return (
        <div className="flex flex-col gap-8">

            <form onSubmit={saveShop} className="flex flex-col gap-6">
                {/* Basic info */}
                <div>
                    <p className="text-[#c9a84c] text-[10px] uppercase tracking-[3px] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Shop Info
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Shop Name">
                            <AdminInput value={form.shopName} onChange={set("shopName")} placeholder="Your studio name" />
                        </Field>
                        <Field label="WhatsApp Number">
                            <AdminInput value={form.phone} onChange={set("phone")} placeholder="e.g. 2348000000000" />
                        </Field>
                        <Field label="Address">
                            <AdminInput value={form.address} onChange={set("address")} placeholder="Street, City" />
                        </Field>
                        <Field label="Working Hours">
                            <AdminInput value={form.workingHours} onChange={set("workingHours")} placeholder="Mon–Sat: 9am – 8pm" />
                        </Field>
                    </div>
                </div>

                {/* TikTok */}
                <div>
                    <p className="text-[#c9a84c] text-[10px] uppercase tracking-[3px] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        TikTok
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <Field label="TikTok Username">
                            <AdminInput value={form.tiktokUsername} onChange={set("tiktokUsername")} placeholder="@yourhandle" />
                        </Field>
                        <Field label="TikTok Profile URL">
                            <AdminInput value={form.tiktokProfileUrl} onChange={set("tiktokProfileUrl")} placeholder="https://tiktok.com/@yourhandle" />
                        </Field>
                    </div>

                    {/* Video URLs */}
                    <div className="flex flex-col gap-3">
                        <p className="text-[#111111]/40 text-[10px] uppercase tracking-[3px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Gallery Videos
                        </p>

                        {videos.map((v, i) => (
                            <div key={i} className="border border-[#f0f0f0] bg-[#fafafa] p-4 flex flex-col gap-3">
                                <Field
                                    label={`Video ${i + 1} — TikTok URL`}
                                    hint="Paste the full TikTok video URL from your browser"
                                >
                                    <AdminInput
                                        value={v.url}
                                        onChange={(e) => updateVideo(i, "url", e.target.value)}
                                        placeholder="https://www.tiktok.com/@user/video/7161869801363672326"
                                    />
                                </Field>
                                <div className="flex gap-2 items-end">
                                    <div className="flex-1">
                                        <Field label="Caption (optional)">
                                            <AdminInput
                                                value={v.caption}
                                                onChange={(e) => updateVideo(i, "caption", e.target.value)}
                                                placeholder="Short description of the cut"
                                            />
                                        </Field>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeVideo(i)}
                                        className="px-3 py-3 border border-red-200 text-red-400 text-xs hover:bg-red-50 transition-all flex-shrink-0"
                                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                    >
                                        ✕
                                    </button>
                                </div>
                                {v.url && (
                                    <a
                                        href={v.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#c9a84c] text-[10px] uppercase tracking-widest hover:underline"
                                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                    >
                                        Preview video →
                                    </a>
                                )}
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={addVideo}
                            className="border border-dashed border-[#c9a84c]/40 text-[#c9a84c] text-[10px]
                                uppercase tracking-[3px] py-3.5 hover:bg-[#fffdf7] transition-all"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            + Add Video
                        </button>
                    </div>
                </div>

                <AdminBtn type="submit" variant="gold">Save All Settings</AdminBtn>
            </form>

            {/* Password */}
            <div className="border-t border-[#f0f0f0] pt-6">
                <p className="text-[#111111]/40 text-[10px] uppercase tracking-[3px] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Change Password
                </p>
                <form onSubmit={savePassword} className="flex gap-3">
                    <AdminInput
                        type="password"
                        placeholder="New password (min 6 chars)"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="flex-1"
                    />
                    <button
                        type="submit"
                        className="btn-gold px-6 text-[10px] whitespace-nowrap flex-shrink-0"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        Update
                    </button>
                </form>
            </div>
        </div>
    );
}

// ─── MAIN PANEL ───────────────────────────────────────────────────────────────

const TABS = ["Slots", "Appointments", "Settings"];

export default function AdminPanel({ onClose }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [tab, setTab] = useState("Slots");

    return (
        <div className="fixed inset-0 z-[9000] flex items-stretch justify-end">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#111111]/30" onClick={onClose} />

            {/* Drawer */}
            <div className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-white border-l border-[#e8e8e8] flex flex-col shadow-[-20px_0_60px_rgba(0,0,0,0.08)]">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-[#e8e8e8] sticky top-0 bg-white z-10">
                    <div>
                        <h2
                            className="font-bold text-[#111111]"
                            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem" }}
                        >
                            Admin Panel
                        </h2>
                        <p className="text-[#111111]/30 text-[10px] uppercase tracking-[3px] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Owner Dashboard
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 border border-[#e8e8e8] flex items-center justify-center
                            text-[#111111]/40 hover:text-[#111111] hover:border-[#111111]/20 transition-all"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 p-6">
                    {!isLoggedIn ? (
                        <LoginForm onLogin={() => setIsLoggedIn(true)} />
                    ) : (
                        <>
                            {/* Tab bar */}
                            <div className="flex border border-[#e8e8e8] mb-6">
                                {TABS.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setTab(t)}
                                        className={`flex-1 py-3 text-[10px] font-semibold uppercase tracking-[3px] transition-all border-r border-[#e8e8e8] last:border-r-0
                                            ${tab === t
                                                ? "bg-[#c9a84c] text-white"
                                                : "bg-white text-[#111111]/40 hover:text-[#111111] hover:bg-[#fafafa]"
                                            }`}
                                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>

                            {tab === "Slots"        && <SectionCard title="Manage Slots"><SlotManager /></SectionCard>}
                            {tab === "Appointments" && <SectionCard title="All Appointments"><AppointmentsManager /></SectionCard>}
                            {tab === "Settings"     && <SectionCard title="Shop Settings"><ShopSettings /></SectionCard>}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
