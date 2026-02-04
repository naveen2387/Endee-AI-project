/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                glass: "rgba(10, 15, 30, 0.4)",
                glassBorder: "rgba(255, 255, 255, 0.08)",
                primary: "#38bdf8", // Sky 400
                secondary: "#818cf8", // Indigo 400
                accent: "#f472b6", // Pink 400
                background: "#020617",
                surface: "#0f172a",
                card: "rgba(30, 41, 59, 0.4)",
            },
            fontFamily: {
                sans: ['Outfit', 'Inter', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 20px rgba(56, 189, 248, 0.3)',
                'glow-purple': '0 0 20px rgba(129, 140, 248, 0.3)',
                'premium': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            },
            animation: {
                'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 3s ease-in-out infinite',
                'spin-slow': 'spin 12s linear infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                }
            }
        },
    },
    plugins: [],
}
