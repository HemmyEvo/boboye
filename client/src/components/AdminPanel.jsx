import { useState } from "react";
import { useSocket } from "../context/SocketContext";

// ─── Small reusable components ───────────────────────────────────────────────

function Field({ label, children }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-white/50 text-xs uppercase tracking-widest">{label}</label>
            {children}
        </div>
    );
}

function SectionCard({ title, children }) {
    return (
        <div className="glass rounded-2xl p-6">
            <h3 className="font-bold text-base mb-5 uppercase tracking-widest text-white/60">
                {title}
            </h3>
            {children}
        </div>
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
        if (res?.success) {
            onLogin();
            showToast("Welcome back, boss 💈", "success");
        } else {
            showToast(res?.message || "Wrong credentials", "error");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-full py-20">
            <h2 className="text-2xl font-bold mb-2">Admin Login</h2>
            <p className="text-white/40 text-sm mb-8">Enter your credentials to manage the shop.</p>
            <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-sm">
                <input
                    className="input-field"
                    placeholder="Username"
                    value={creds.username}
                    onChange={(e) => setCreds({ ...creds, username: e.target.value })}
                    required
                />
                <input
                    type="password"
                    className="input-field"
                    placeholder="Password"
                    value={creds.password}
                    onChange={(e) => setCreds({ ...creds, password: e.target.value })}
                    required
                />
                <button type="submit" disabled={loading} className="btn-white py-4 disabled:opacity-50">
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
            <p className="text-white/20 text-xs mt-6">Default: admin / boboye2024</p>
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
        if (res?.success) {
            showToast("New slot added!", "success");
            setNewSlot({ label: "", time: "", capacity: 3 });
        }
    };

    const startEdit = (slot) => {
        setEditId(slot.id);
        setEditData({ label: slot.label, time: slot.time, capacity: slot.capacity });
    };

    const saveEdit = async () => {
        await emit("admin_update_slot", { id: editId, ...editData });
        showToast("Slot updated", "success");
        setEditId(null);
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Existing Slots */}
            {slots.map((slot) => (
                <div
                    key={slot.id}
                    className="glass rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                    {editId === slot.id ? (
                        // Edit mode
                        <div className="flex flex-col gap-2 flex-1">
                            <input
                                className="input-field py-2 text-sm"
                                value={editData.label}
                                onChange={(e) => setEditData({ ...editData, label: e.target.value })}
                                placeholder="Label"
                            />
                            <input
                                className="input-field py-2 text-sm"
                                value={editData.time}
                                onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                                placeholder="Time e.g. 9:00 AM – 11:00 AM"
                            />
                            <input
                                type="number"
                                className="input-field py-2 text-sm"
                                value={editData.capacity}
                                onChange={(e) => setEditData({ ...editData, capacity: +e.target.value })}
                                placeholder="Capacity"
                                min={1}
                            />
                            <div className="flex gap-2">
                                <button onClick={saveEdit} className="btn-white py-2 px-4 text-xs flex-1">Save</button>
                                <button onClick={() => setEditId(null)} className="btn-outline py-2 px-4 text-xs flex-1">Cancel</button>
                            </div>
                        </div>
                    ) : (
                        // View mode
                        <>
                            <div className="flex-1">
                                <p className="font-semibold">{slot.label}</p>
                                <p className="text-white/40 text-xs mt-0.5">{slot.time}</p>
                                <p className="text-white/30 text-xs mt-0.5">
                                    {slot.booked}/{slot.capacity} booked
                                </p>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                {/* Open/Close toggle */}
                                <button
                                    onClick={() => toggle(slot)}
                                    className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest transition-all
                    ${slot.isOpen
                                            ? "bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-red-500/20 hover:text-red-400 hover:border-red-500/30"
                                            : "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-green-500/20 hover:text-green-400 hover:border-green-500/30"
                                        }`}
                                >
                                    {slot.isOpen ? "Open ✓" : "Closed ✗"}
                                </button>
                                <button
                                    onClick={() => startEdit(slot)}
                                    className="btn-outline py-2 px-3 text-xs"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteSlot(slot.id)}
                                    className="py-2 px-3 rounded-lg text-xs border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all"
                                >
                                    Delete
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ))}

            {/* Add new slot */}
            <div className="glass rounded-xl p-5 border-dashed border-white/20">
                <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Add New Slot</p>
                <form onSubmit={addSlot} className="flex flex-col gap-3">
                    <input
                        className="input-field py-3 text-sm"
                        placeholder="Session name e.g. Morning Session"
                        value={newSlot.label}
                        onChange={(e) => setNewSlot({ ...newSlot, label: e.target.value })}
                        required
                    />
                    <input
                        className="input-field py-3 text-sm"
                        placeholder="Time e.g. 9:00 AM – 11:00 AM"
                        value={newSlot.time}
                        onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })}
                        required
                    />
                    <input
                        type="number"
                        className="input-field py-3 text-sm"
                        placeholder="Capacity (max clients)"
                        value={newSlot.capacity}
                        onChange={(e) => setNewSlot({ ...newSlot, capacity: +e.target.value })}
                        min={1}
                        required
                    />
                    <button type="submit" className="btn-white py-3 text-xs">
                        + Add Slot
                    </button>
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
        showToast(`Appointment marked as ${status}`, "info");
    };

    const statusColor = {
        pending: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
        confirmed: "text-green-400 border-green-500/30 bg-green-500/10",
        cancelled: "text-red-400 border-red-500/30 bg-red-500/10",
        completed: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    };

    if (appointments.length === 0) {
        return (
            <p className="text-white/30 text-sm text-center py-8 uppercase tracking-widest">
                No appointments yet.
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-1">
            {[...appointments].reverse().map((apt) => (
                <div key={apt.id} className="glass rounded-xl p-4">
                    <div className="flex justify-between items-start gap-3 mb-3">
                        <div>
                            <p className="font-semibold">{apt.name}</p>
                            <p className="text-white/40 text-xs mt-0.5">{apt.service || apt.slotLabel}</p>
                            <p className="text-white/30 text-xs mt-0.5">{apt.slotTime}</p>
                            {apt.phone && (
                                <p className="text-white/30 text-xs mt-0.5">📞 {apt.phone}</p>
                            )}
                        </div>
                        <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize
                ${statusColor[apt.status] || statusColor.pending}`}
                        >
                            {apt.status}
                        </span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {["confirmed", "completed", "cancelled"].map((s) => (
                            <button
                                key={s}
                                onClick={() => updateStatus(apt.id, s)}
                                disabled={apt.status === s}
                                className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-white/50
                  hover:border-white/30 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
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
        shopName: shopData?.shopName || "",
        phone: shopData?.phone || "",
        address: shopData?.address || "",
        workingHours: shopData?.workingHours || "",
        tiktokUsername: shopData?.tiktokUsername || "",
        tiktokProfileUrl: shopData?.tiktokProfileUrl || "",
    });
    const [videoIds, setVideoIds] = useState(
        (shopData?.tiktokVideos || []).map((v) => ({
            id: v.id,
            caption: v.caption || "",
        }))
    );
    const [newPassword, setNewPassword] = useState("");

    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const saveShop = async (e) => {
        e.preventDefault();
        const res = await emit("admin_update_shop", {
            ...form,
            tiktokVideos: videoIds,
        });
        if (res?.success) showToast("Shop settings saved!", "success");
    };

    const savePassword = async (e) => {
        e.preventDefault();
        if (newPassword.length < 6) {
            showToast("Password must be at least 6 chars", "error");
            return;
        }
        const res = await emit("admin_update_password", { newPassword });
        if (res?.success) {
            showToast("Password updated!", "success");
            setNewPassword("");
        }
    };

    const addVideo = () =>
        setVideoIds([...videoIds, { id: "", caption: "" }]);

    const removeVideo = (i) =>
        setVideoIds(videoIds.filter((_, idx) => idx !== i));

    return (
        <div className="flex flex-col gap-6">
            {/* Basic Info */}
            <form onSubmit={saveShop} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Shop Name">
                        <input className="input-field" value={form.shopName} onChange={set("shopName")} />
                    </Field>
                    <Field label="WhatsApp Number">
                        <input className="input-field" value={form.phone} onChange={set("phone")} placeholder="e.g. 2348000000000" />
                    </Field>
                    <Field label="Address">
                        <input className="input-field" value={form.address} onChange={set("address")} />
                    </Field>
                    <Field label="Working Hours">
                        <input className="input-field" value={form.workingHours} onChange={set("workingHours")} />
                    </Field>
                    <Field label="TikTok Username">
                        <input className="input-field" value={form.tiktokUsername} onChange={set("tiktokUsername")} placeholder="@yourhandle" />
                    </Field>
                    <Field label="TikTok Profile URL">
                        <input className="input-field" value={form.tiktokProfileUrl} onChange={set("tiktokProfileUrl")} placeholder="https://tiktok.com/@yourhandle" />
                    </Field>
                </div>

                {/* TikTok Videos */}
                <div>
                    <label className="text-white/50 text-xs uppercase tracking-widest block mb-3">
                        TikTok Video IDs (embed in gallery)
                    </label>
                    <div className="flex flex-col gap-3">
                        {videoIds.map((v, i) => (
                            <div key={i} className="flex gap-2">
                                <input
                                    className="input-field py-3 text-sm flex-1"
                                    placeholder="Video ID (from TikTok URL)"
                                    value={v.id}
                                    onChange={(e) => {
                                        const updated = [...videoIds];
                                        updated[i] = { ...updated[i], id: e.target.value };
                                        setVideoIds(updated);
                                    }}
                                />
                                <input
                                    className="input-field py-3 text-sm flex-1"
                                    placeholder="Caption (optional)"
                                    value={v.caption}
                                    onChange={(e) => {
                                        const updated = [...videoIds];
                                        updated[i] = { ...updated[i], caption: e.target.value };
                                        setVideoIds(updated);
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => removeVideo(i)}
                                    className="px-4 py-3 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-all"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={addVideo}
                            className="btn-outline py-3 text-xs"
                        >
                            + Add TikTok Video
                        </button>
                    </div>
                    <p className="text-white/20 text-xs mt-2">
                        Find the video ID in the TikTok URL: tiktok.com/@user/video/<strong>7161869801363672326</strong>
                    </p>
                </div>

                <button type="submit" className="btn-white py-4 text-xs mt-2">
                    Save Shop Settings
                </button>
            </form>

            {/* Change password */}
            <div className="border-t border-white/10 pt-6">
                <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Change Admin Password</p>
                <form onSubmit={savePassword} className="flex gap-3">
                    <input
                        type="password"
                        className="input-field flex-1"
                        placeholder="New password (min 6 chars)"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <button type="submit" className="btn-white px-6 text-xs whitespace-nowrap">
                        Update
                    </button>
                </form>
            </div>
        </div>
    );
}

// ─── MAIN ADMIN PANEL ─────────────────────────────────────────────────────────

const TABS = ["Slots", "Appointments", "Settings"];

export default function AdminPanel({ onClose }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [tab, setTab] = useState("Slots");

    return (
        <div className="fixed inset-0 z-[9000] flex items-stretch justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className="relative z-10 w-full max-w-2xl h-full overflow-y-auto
          bg-[#0a0a0a] border-l border-white/10 flex flex-col
          shadow-[−20px_0_60px_rgba(0,0,0,0.8)]"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 sticky top-0 bg-[#0a0a0a] z-10">
                    <div>
                        <h2 className="font-bold text-lg">Admin Panel</h2>
                        <p className="text-white/30 text-xs">Boboye Next — Owner Dashboard</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center
              text-white/50 hover:text-white hover:border-white/30 transition-all text-lg"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 p-6">
                    {!isLoggedIn ? (
                        <LoginForm onLogin={() => setIsLoggedIn(true)} />
                    ) : (
                        <>
                            {/* Tabs */}
                            <div className="flex gap-1 bg-white/5 rounded-xl p-1 mb-6">
                                {TABS.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setTab(t)}
                                        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-widest transition-all
                      ${tab === t ? "bg-white text-black" : "text-white/40 hover:text-white"}`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>

                            {tab === "Slots" && (
                                <SectionCard title="Manage Slots">
                                    <SlotManager />
                                </SectionCard>
                            )}
                            {tab === "Appointments" && (
                                <SectionCard title="Appointments">
                                    <AppointmentsManager />
                                </SectionCard>
                            )}
                            {tab === "Settings" && (
                                <SectionCard title="Shop Settings">
                                    <ShopSettings />
                                </SectionCard>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
