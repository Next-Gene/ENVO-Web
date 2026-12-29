import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

function angularInlineResources(): Plugin {
  return {
    name: 'angular-inline-resources',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.component.ts')) return null;

      const dir = path.dirname(id);
      let transformed = code;
      let changed = false;

      transformed = transformed.replace(/templateUrl:\s*['"]([^'"]+)['"]\s*,?/g, (_match, relPath: string) => {
        const filePath = path.resolve(dir, relPath);
        if (!fs.existsSync(filePath)) return _match;
        this.addWatchFile(filePath);
        const html = fs.readFileSync(filePath, 'utf8');
        changed = true;
        return `template: ${JSON.stringify(html)},`;
      });

      transformed = transformed.replace(/styleUrl:\s*['"]([^'"]+)['"]\s*,?/g, (_match, relPath: string) => {
        const filePath = path.resolve(dir, relPath);
        if (!fs.existsSync(filePath)) return _match;
        this.addWatchFile(filePath);
        const css = fs.readFileSync(filePath, 'utf8');
        changed = true;
        return `styles: [${JSON.stringify(css)}],`;
      });

      return changed ? { code: transformed, map: null } : null;
    },
  };
}

export default defineConfig({
  root: process.cwd() + '/src/app/projects/landing',
  publicDir: process.cwd() + '/public',
  clearScreen: false,
  plugins: [angularInlineResources()],
  optimizeDeps: {
    noDiscovery: true,
    include: ['@angular/compiler', '@angular/core', '@angular/forms', '@angular/platform-browser', '@angular/router'],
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
