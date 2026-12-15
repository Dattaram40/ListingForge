import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#17211d', muted: '#718078', canvas: '#f6f8f5', brand: '#176b52', lime: '#d9f36a' }, boxShadow: { soft: '0 12px 40px rgba(22, 43, 32, .07)' } } }, plugins: [] };
export default config;
