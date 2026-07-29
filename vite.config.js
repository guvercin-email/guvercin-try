import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const stub = (name) =>
  fileURLToPath(new URL(`./src/mock/tauri/${name}.js`, import.meta.url))

// This build is the desktop app's UI running in a plain browser. The Tauri
// modules it imports have no meaning here, so each one is aliased to a stub
// that answers the way "nothing to do" would. The backend is replaced at the
// fetch layer instead — see src/mock/server.js.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@tauri-apps/api/core', replacement: stub('core') },
      { find: '@tauri-apps/api/event', replacement: stub('event') },
      { find: '@tauri-apps/api/window', replacement: stub('window') },
      { find: '@tauri-apps/api/webviewWindow', replacement: stub('webviewWindow') },
      { find: '@tauri-apps/plugin-deep-link', replacement: stub('plugin-deep-link') },
      { find: '@tauri-apps/plugin-dialog', replacement: stub('plugin-dialog') },
      { find: '@tauri-apps/plugin-log', replacement: stub('plugin-log') },
      { find: '@tauri-apps/plugin-notification', replacement: stub('plugin-notification') },
    ],
  },
  server: {
    host: '127.0.0.1',
    port: 5174,
  },
})
