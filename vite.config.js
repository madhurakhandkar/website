import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚠️  Replace 'YOUR-REPO-NAME' with your actual GitHub repository name.
// Example: if your repo URL is github.com/madhurakhandkar/portfolio
// then set base: '/portfolio/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
