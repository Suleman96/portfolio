import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative base so the build works at /portfolio/ and in local preview.
export default defineConfig({ base: './', plugins: [react()] });
