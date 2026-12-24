/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Surfaces, darkest to lightest
                base: '#070B19',      // page
                surface: '#0B1124',   // alternate section bands
                card: '#101833',      // cards, panels
                raised: '#18234A',    // controls, hover states
                line: '#1F2B55',      // hairlines
                'line-strong': '#33437F',
                // Text
                fg: '#EAEEFB',
                muted: '#A5AFD2',
                dim: '#7F8AB3',
                // Accents: blue is primary, teal marks "live / attention", amber is a rare signal
                accent: '#8CA5FF',
                'accent-strong': '#4C63E6',
                teal: '#3DDBC6',
                signal: '#FFD24A',
            },
            fontFamily: {
                sans: ['"Archivo Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
                serif: ['"Source Serif 4 Variable"', 'Georgia', 'Cambria', 'serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
            },
            maxWidth: { page: '78rem' },
            transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        },
    },
    plugins: [],
}
