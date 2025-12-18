// iluminado-site/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                // Didot не является Google Font, используем 'serif' для имитации
                sans: ['"Open Sans"', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif'],
                heading: ['Didot', 'serif'], // Используем 'Didot' для узнаваемости
            },
            colors: {
                'primary-brown': '#A0522D',
                'light-bg': '#F8F4ED',
                'text-dark': '#333333',
            },
        },
    },
    plugins: [],
}