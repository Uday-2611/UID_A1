/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./*.html",
		"./assets/**/*.js",
	],
	theme: {
		extend: {
			colors: {
				jungle: '#0b1d14',
				moss: '#1f3b2b',
				canopy: '#0f2a1d',
			},
			fontFamily: {
				display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
				sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
			},
		}
	},
	plugins: [],
}


