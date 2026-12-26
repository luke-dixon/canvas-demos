import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  root: resolve(import.meta.dirname, "src"),
  base: "./",
  input: {
    main: resolve(import.meta.dirname, "src/index.html"),
    "tower-of-hanoi": resolve(import.meta.dirname, "src/tower-of-hanoi/index.html"),
  },
});
