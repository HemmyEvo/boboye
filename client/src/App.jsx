import { useEffect, useState } from "react";
import { SocketProvider, useSocket } from "./context/SocketContext";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Owner from "./components/Owner";
import TikTokGallery from "./components/TikTokGallery";
import Slots from "./components/Slots";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";
import Toast from "./components/Toast";

function AppContent() {
    const { shopData, toast } = useSocket();
    const [loaded, setLoaded] = useState(false);
    const [path, setPath] = useState(window.location.pathname);
    const isAdminPage = path === "/admin";

    useEffect(() => {
        const onPopState = () => setPath(window.location.pathname);
        window.addEventListener("popstate", onPopState);
        return () => window.removeEventListener("popstate", onPopState);
    }, []);

    const goTo = (nextPath) => {
        window.history.pushState({}, "", nextPath);
        setPath(nextPath);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            {/* Curtain loader */}
            {!loaded && (
                <Loader
                    logoUrl={shopData?.logoUrl || "/logo.png"}
                    onDone={() => setLoaded(true)}
                />
            )}

            <div className={`transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
                {isAdminPage ? (
                    <AdminPanel onBack={() => goTo("/")} />
                ) : (
                    <>
                        <Navbar onAdminClick={() => goTo("/admin")} />
                        <main>
                            {/* 1. Hero — full-screen landing */}
                            <Hero />

                            {/* 2. Services */}
                            <Services />

                            {/* 3. About / Owner — its own dedicated page section */}
                            <Owner />

                            {/* 4. TikTok Gallery */}
                            <TikTokGallery />

                            {/* 5. Live Slots */}
                            <Slots />

                            {/* 6. Appointment Booking — separated from slots */}
                            <Booking />
                        </main>
                        <Footer />
                    </>
                )}
            </div>

            <Toast toast={toast} />
        </>
    );
}

export default function App() {
    return (
        <SocketProvider>
            <AppContent />
        </SocketProvider>
    );
}
