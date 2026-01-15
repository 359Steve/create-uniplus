/** @type {import('tailwindcss').Config} */

export default {
	content: [
		'./src/**/*.{vue,js,ts,jsx,tsx}',
		'./src/pages/**/*.{vue,js,ts}',
		'./src/components/**/*.{vue,js,ts}',
		'./index.html',
	],
	theme: {
		extend: {},
	},
	plugins: [],
	important: true,
};
