import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/claude': {
          target: 'https://api.groq.com',
          changeOrigin: true,
          rewrite: () => `/openai/v1/chat/completions`,
          headers: {
            'Authorization': `Bearer ${env.VITE_GROQ_KEY}`,
          }
        }
      }
    }
  }
})