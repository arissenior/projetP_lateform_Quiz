
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuration minimale et compatible Vite + React + TypeScript
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@', replacement: '/src' } // si vous utilisez des alias @/...
    ]
  }
})