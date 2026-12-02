import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const pagesPath = process.env.GITHUB_PAGES_BASE_PATH ?? '/Hearts2Hearts-Archive'

  return {
    base: mode === 'pages' ? `${pagesPath.replace(/\/+$/, '')}/` : '/',
    plugins: [react()],
  }
})

