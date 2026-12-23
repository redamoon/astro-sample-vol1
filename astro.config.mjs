import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export function removeDoctype(html) {
  return html.replace('<!DOCTYPE html>', '');
}

export function ssi(html) {
  const replacement = '<!--#include virtual="/include/header.html" -->';
  return html.replace('<div class="bg-sky-500 p-5">', replacement);
}

function htmlPathFromPage(dir, pathname) {
  const normalized = pathname.replace(/^\//, '').replace(/\/$/, '');
  const dirPath = fileURLToPath(dir);
  if (!normalized) {
    return join(dirPath, 'index.html');
  }
  const nested = join(dirPath, normalized, 'index.html');
  const flat = join(dirPath, `${normalized}.html`);
  if (existsSync(nested)) return nested;
  if (existsSync(flat)) return flat;
  return nested;
}

function isTmpPage(pathname) {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return normalized === '/tmp' || normalized.startsWith('/tmp/');
}

// https://astro.build/config
export default defineConfig({
  server: {
    port: 5000,
    open: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    vue(),
    react(),
    {
      name: 'removeDoctype',
      hooks: {
        'astro:build:done': ({ dir, pages }) => {
          const paths = pages
            .filter(({ pathname }) => isTmpPage(pathname))
            .map((v) => htmlPathFromPage(dir, v.pathname));

          try {
            paths.map((target) => {
              // MEMO 'dist/tmp/Head/index.html'だけはDoctypeを付与
              return (
                !target.endsWith('/tmp/Head/index.html') &&
                existsSync(target) &&
                writeFileSync(target, removeDoctype(readFileSync(target, 'utf8')), 'utf8')
              );
            });
            paths.map((target) => {
              // MEMO 'dist/ssi-index.html'だけはSSIにする
              return (
                !target.endsWith('/ssi-index/index.html') &&
                existsSync(target) &&
                writeFileSync(target, ssi(readFileSync(target, 'utf8')), 'utf8')
              );
            });
          } catch (error) {
            console.log(error);
          }
        },
      },
    },
  ],
});
