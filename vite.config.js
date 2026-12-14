import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages sert le site sous /fanbase/ ; en local on reste à la racine
  base: command === 'build' ? '/fanbase/' : '/',
  plugins: [react()],
}))
