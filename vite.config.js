import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  // Needed by the prerender step: Node cannot load react-icons by itself
  ssr: { noExternal: ['react-icons'] },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})