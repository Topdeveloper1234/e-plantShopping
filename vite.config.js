import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base must match the GitHub repository name for GitHub Pages
export default defineConfig({
  base: '/e-plantShopping/',
  plugins: [react()],
})
