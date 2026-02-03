/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: '#B7EF02', // The 2H Volt Green
                    dark: '#101010',    // Sidebar/Header bg
                    light: '#F0F0F3',   // Main content bg
                    text: '#FFFFFF',
                }
            },
            fontFamily: {
                heading: ['Federo', 'sans-serif'],
                body: ['Barlow', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
