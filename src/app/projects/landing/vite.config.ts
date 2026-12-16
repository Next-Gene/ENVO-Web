import { defineConfig } from 'vite';

export default defineConfig({
  root: process.cwd() + '/src/app/projects/landing',
  publicDir: process.cwd() + '/public',
  clearScreen: false,
  configFile: false,
  optimizeDeps: {
    noDiscovery: true,
    include: ['@angular/compiler', '@angular/core', '@angular/platform-browser'],
  },
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
        useDefineForClassFields: false,
      },
    },
  },
  server: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});
