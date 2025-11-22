// vite.config.js (or .ts)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// ⚠️ MUST BE A DEFAULT IMPORT, not { tailwindcss }
import tailwindcss from '@tailwindcss/vite' 

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Call the default function
  ],
})