import { createContext, useContext, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { initialShopData } from "../data/initialShopData";

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
    const socketRef = useRef(null);
    const [isConnected, setIsConnected] = useState(false);
    const [shopData, setShopData] = useState(initialShopData);
    const [slots, setSlots] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [onlineCount, setOnlineCount] = useState(0);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = "success") => {
        setToast({ message, type, id: Date.now() });
        setTimeout(() => setToast(null), 3500);
    };

    useEffect(() => {
        const socket = io("https://boboye.onrender.com", {
            transports: ["websocket", "polling"],
        });
        socketRef.current = socket;

        socket.on("connect", () => setIsConnected(true));
        socket.on("disconnect", () => setIsConnected(false));

        socket.on("state_init", ({ shopData, slots, appointments }) => {
            setShopData((current) => ({ ...current, ...(shopData || {}) }));
            setSlots(slots);
            setAppointments(appointments);
        });

        socket.on("shop_updated", (data) => {
            setShopData((current) => ({ ...current, ...(data || {}) }));
        });

        socket.on("slots_updated", (data) => {
            setSlots(data);
        });

        socket.on("appointment_created", (apt) => {
            setAppointments((prev) => [...prev, apt]);
        });

        socket.on("appointment_updated", (updatedApt) => {
            setAppointments((prev) =>
                prev.map((a) => (a.id === updatedApt.id ? updatedApt : a))
            );
        });

        socket.on("online_count", (count) => setOnlineCount(count));

        return () => socket.disconnect();
    }, []);

    const emit = (event, data) =>
        new Promise((resolve) => {
            socketRef.current?.emit(event, data, resolve);
        });

    return (
        <SocketContext.Provider
            value={{
                socket: socketRef.current,
                isConnected,
                shopData,
                slots,
                appointments,
                onlineCount,
                emit,
                toast,
                showToast,
            }}
        >
            {children}
        </SocketContext.Provider>
    );
}

export const useSocket = () => useContext(SocketContext);
