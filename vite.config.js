import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx', // Treat `.js` as JSX
    include: /src\/.*\.js$/, // Only apply to your source files
    exclude: [], // Nothing to exclude
  },
})
