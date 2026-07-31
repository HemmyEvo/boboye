/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                cormorant: ['"Cormorant Garamond"', "serif"],
                grotesk: ['"Space Grotesk"', "sans-serif"],
            },
            colors: {
                gold: "#c9a84c",
                "gold-light": "#f0d78a",
                ink: "#080808",
                cream: "#f0ece4",
                panel: "#111111",
                border: "#2a2a2a",
            },
            animation: {
                "fade-up": "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                "spring-in": "springIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
                pulse2: "pulse2 2s infinite cubic-bezier(0.16, 1, 0.3, 1)",
                "curtain-out-l": "curtainOutL 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards",
                "curtain-out-r": "curtainOutR 1.2s cubic-bezier(0.77, 0, 0.175, 1) forwards",
            },
            keyframes: {
                fadeUp: {
                    from: { opacity: "0", transform: "translateY(50px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                springIn: {
                    from: { opacity: "0", transform: "translateY(30px) scale(0.95)" },
                    to: { opacity: "1", transform: "translateY(0) scale(1)" },
                },
                pulse2: {
                    "0%, 100%": { transform: "scale(0.98)", opacity: "0.8" },
                    "50%": { transform: "scale(1.02)", opacity: "1" },
                },
                curtainOutL: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(-100%)" },
                },
                curtainOutR: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(100%)" },
                },
            },
        },
    },
    plugins: [],
};
