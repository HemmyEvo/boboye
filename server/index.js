import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: ["https://boboye.vercel.app", "http://localhost:5173"],
        methods: ["GET", "POST"],
    },
});

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────────────────────────
//  IN-MEMORY STATE  (no database – everything lives here)
// ─────────────────────────────────────────────────────────────────

const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "boboye2024", // owner changes this in the admin panel at runtime
};

let shopData = {
    shopName: "Boboye Next",
    logoUrl: "/logo.png",
    phone: "08141343759",
    tiktokUsername: "@boboyenext",
    tiktokProfileUrl: "https://vm.tiktok.com/ZS9hYAk4yqUNN-JjnFA",
    tiktokVideos: [
        { url: "https://vm.tiktok.com/ZS4MnB13Q/" },
    ],
    address: "123 Monochrome Ave, City",
    workingHours: "Mon–Sat: 9:00 AM – 8:00 PM",
    heroMedia: [
        {
            url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1920",
        },
        {
            url: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=1920",
        },
        {
            url: "https://luxbarberlounge.com/cdn/shop/files/bk0i8789.jpg?v=1698094457&width=3840",
        },
    ],
    owner: {
        fullName: "Adeyemi Adeboboye",
        role: "Master Barber & Founder",
        vision:
            "To redefine modern masculinity through precision grooming, creating a sanctuary where every man leaves feeling like his best self.",
        bio: "With over 15 years of experience, Adeboboye blends classic barbering techniques with contemporary styling. What started as a single chair has evolved into Noir Barber Studio—a testament to relentless dedication to the craft.",
        images: [
            "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1622288432450-277d0fce5b95?auto=format&fit=crop&w=600&q=80",
        ],
    },
    services: [
        {
            id: "svc_1",
            name: "The Executive Fade",
            price: "₦5,000",
            description:
                "Premium skin fade with razor sharp line-up and hot towel treatment.",
            image:
                "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=500&q=80",
        },
        {
            id: "svc_2",
            name: "Classic Cut & Beard Sculpt",
            price: "₦7,500",
            description:
                "Standard tailored haircut paired with a precision beard trim, shape up, and oil finish.",
            image:
                "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=500&q=80",
        },
        {
            id: "svc_3",
            name: "Buzz Cut & Lineup",
            price: "₦3,000",
            description:
                "Clean, even buzz cut all around finished with a crisp razor lineup.",
            image:
                "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&w=500&q=80",
        },
        {
            id: "svc_4",
            name: "Textured Crop & Dye",
            price: "₦12,000",
            description:
                "Modern textured top with high-grade semi-permanent color application.",
            image:
                "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=500&q=80",
        },
    ],
};

// Slots: owner controls open/close + capacity
let slots = [
    {
        id: "slot_1",
        label: "Morning Session",
        time: "9:00 AM – 11:00 AM",
        isOpen: true,
        capacity: 3,
        booked: 0,
    },
    {
        id: "slot_2",
        label: "Midday Session",
        time: "11:00 AM – 1:00 PM",
        isOpen: true,
        capacity: 3,
        booked: 1,
    },
    {
        id: "slot_3",
        label: "Afternoon Session",
        time: "2:00 PM – 4:00 PM",
        isOpen: false,
        capacity: 3,
        booked: 3,
    },
    {
        id: "slot_4",
        label: "Evening Session",
        time: "5:00 PM – 7:00 PM",
        isOpen: true,
        capacity: 4,
        booked: 0,
    },
];

// Appointments: ephemeral, cleared on server restart
let appointments = [];
let appointmentIdCounter = 1;

// Online user count
let onlineUsers = 0;

// ─────────────────────────────────────────────────────────────────
//  REST  (just for initial data hydration)
// ─────────────────────────────────────────────────────────────────
app.get("/api/state", (_req, res) => {
    res.json({ shopData, slots, appointments });
});

// ─────────────────────────────────────────────────────────────────
//  SOCKET.IO EVENTS
// ─────────────────────────────────────────────────────────────────
io.on("connection", (socket) => {
    onlineUsers++;
    io.emit("online_count", onlineUsers);

    // Send full state to new client
    socket.emit("state_init", { shopData, slots, appointments });

    // ── ADMIN: login ──────────────────────────────────────────────
    socket.on("admin_login", ({ username, password }, cb) => {
        if (
            username === ADMIN_CREDENTIALS.username &&
            password === ADMIN_CREDENTIALS.password
        ) {
            socket.join("admin_room");
            // Return a simple session token (credentials hash) the client
            // can store in localStorage and use to skip the login form
            const token = Buffer.from(`${username}:${password}`).toString("base64");
            cb({ success: true, token });
        } else {
            cb({ success: false, message: "Wrong credentials" });
        }
    });

    // ── ADMIN: re-authenticate with stored token ──────────────────
    socket.on("admin_reauth", ({ token }, cb) => {
        try {
            const decoded = Buffer.from(token, "base64").toString("utf8");
            const [username, password] = decoded.split(":");
            if (
                username === ADMIN_CREDENTIALS.username &&
                password === ADMIN_CREDENTIALS.password
            ) {
                socket.join("admin_room");
                cb?.({ success: true });
            } else {
                cb?.({ success: false });
            }
        } catch {
            cb?.({ success: false });
        }
    });

    // ── ADMIN: update shop data ───────────────────────────────────
    socket.on("admin_update_shop", (newShopData, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        shopData = { ...shopData, ...newShopData };
        io.emit("shop_updated", shopData);
        cb?.({ success: true });
    });

    // ── ADMIN: update password ────────────────────────────────────
    socket.on("admin_update_password", ({ newPassword }, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        ADMIN_CREDENTIALS.password = newPassword;
        cb?.({ success: true });
    });

    // ── ADMIN: toggle slot open/close ────────────────────────────
    socket.on("admin_toggle_slot", ({ slotId, isOpen }, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        const slot = slots.find((s) => s.id === slotId);
        if (!slot) return cb?.({ success: false });
        slot.isOpen = isOpen;
        io.emit("slots_updated", slots);
        cb?.({ success: true });
    });

    // ── ADMIN: update slot details ───────────────────────────────
    socket.on("admin_update_slot", (updatedSlot, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        const idx = slots.findIndex((s) => s.id === updatedSlot.id);
        if (idx === -1) return cb?.({ success: false });
        slots[idx] = { ...slots[idx], ...updatedSlot };
        io.emit("slots_updated", slots);
        cb?.({ success: true });
    });

    // ── ADMIN: add new slot ───────────────────────────────────────
    socket.on("admin_add_slot", (newSlot, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        const slot = {
            id: `slot_${Date.now()}`,
            label: newSlot.label || "New Session",
            time: newSlot.time || "TBD",
            isOpen: newSlot.isOpen ?? true,
            capacity: newSlot.capacity || 3,
            booked: 0,
        };
        slots.push(slot);
        io.emit("slots_updated", slots);
        cb?.({ success: true, slot });
    });

    // ── ADMIN: delete slot ────────────────────────────────────────
    socket.on("admin_delete_slot", ({ slotId }, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        slots = slots.filter((s) => s.id !== slotId);
        io.emit("slots_updated", slots);
        cb?.({ success: true });
    });

    // ── CLIENT: book a slot ───────────────────────────────────────
    socket.on("book_slot", ({ slotId, name, phone, service }, cb) => {
        const slot = slots.find((s) => s.id === slotId);
        if (!slot) return cb?.({ success: false, message: "Slot not found" });
        if (!slot.isOpen)
            return cb?.({ success: false, message: "Slot is closed" });
        if (slot.booked >= slot.capacity)
            return cb?.({ success: false, message: "Slot is full" });

        slot.booked++;
        if (slot.booked >= slot.capacity) slot.isOpen = false;

        const appointment = {
            id: `apt_${appointmentIdCounter++}`,
            slotId,
            slotLabel: slot.label,
            slotTime: slot.time,
            name,
            phone: phone || "",
            service,
            createdAt: new Date().toISOString(),
            status: "pending",
        };
        appointments.push(appointment);

        // Broadcast to everyone
        io.emit("slots_updated", slots);
        io.emit("appointment_created", appointment);

        cb?.({ success: true, appointment });
    });

    // ── CLIENT: make appointment (date + time booking) ───────────
    socket.on("make_appointment", ({ name, phone, service, date, time }, cb) => {
        const appointment = {
            id: `apt_${appointmentIdCounter++}`,
            slotId: null,
            slotLabel: "Custom Appointment",
            slotTime: `${date} at ${time}`,
            name,
            phone: phone || "",
            service,
            date,
            time,
            createdAt: new Date().toISOString(),
            status: "pending",
        };
        appointments.push(appointment);
        io.emit("appointment_created", appointment);
        cb?.({ success: true, appointment });
    });

    // ── ADMIN: update appointment status ─────────────────────────
    socket.on("admin_update_appointment", ({ id, status }, cb) => {
        if (!socket.rooms.has("admin_room")) return cb?.({ success: false });
        const apt = appointments.find((a) => a.id === id);
        if (!apt) return cb?.({ success: false });
        apt.status = status;
        io.emit("appointment_updated", apt);
        cb?.({ success: true });
    });

    socket.on("disconnect", () => {
        onlineUsers = Math.max(0, onlineUsers - 1);
        io.emit("online_count", onlineUsers);
    });
});

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
    console.log(`🔌 Boboye server running on http://localhost:${PORT}`);
});
