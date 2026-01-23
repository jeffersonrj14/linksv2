/** @type {import('tailwindcss').Config} */

module.exports = {
	darkMode: 'class',
	content: ['./src/**/*.{astro,html,js,md,mdx,ts}'],
	theme: {
		extend: {
			fontFamily: {
				'kosugi-maru': ['"Kosugi Maru"', 'sans-serif'],
				'noto-sans-jp': ['"Noto Sans JP"', 'sans-serif'],
				'sour-gummy': ['"Sour Gummy"', 'cursive']
			}
		}
	},
	plugins: []
}
