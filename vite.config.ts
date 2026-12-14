import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this site from https://<user>.github.io/csc324-portfolio/,
// so production builds need that sub-path as the base. Override with VITE_BASE
// (e.g. VITE_BASE=/ for a custom domain or user site).
const REPO_BASE = '/csc324-portfolio/';

// `vite preview` serves the built files, so it needs the same base as the build
// (otherwise the built index.html requests /csc324-portfolio/assets/... and gets a blank page).
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: process.env.VITE_BASE ?? (command === 'build' || isPreview ? REPO_BASE : '/'),
}));
