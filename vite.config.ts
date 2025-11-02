import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // Define global constants for replacement
    define: {
      __APP_VERSION__: JSON.stringify(env.VITE_APP_VERSION || '0.0.0'),
      __APP_ENV__: JSON.stringify(env.VITE_APP_ENV || 'development'),
    },
    // Server configuration
    server: {
      port: 5173,
      open: true,
      host: true,
      hmr: {
        host: 'localhost',
        port: 5173,
      },
    },
    // Build configuration
    build: {
      outDir: 'dist',
      sourcemap: mode === 'development',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-dom')) {
                return 'vendor'
              }
              return 'deps'
            }
          },
        },
      },
    },
    // Preview configuration
    preview: {
      port: 4173,
      host: true,
    },
  }
})
