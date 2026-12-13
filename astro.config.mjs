import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/rizik-design/' : '/',
  vite: { plugins: [tailwindcss()] },
});
