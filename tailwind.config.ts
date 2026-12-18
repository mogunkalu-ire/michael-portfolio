import type { Config } from 'tailwindcss';
// Styling lives in app/globals.css; Tailwind is kept for its CSS reset and ad-hoc utilities.
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: {} },
  plugins: [],
};
export default config;
