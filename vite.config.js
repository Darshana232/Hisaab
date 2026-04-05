import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📖 WHAT IS VITE.CONFIG.JS?
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//
// This is Vite's configuration file. Vite is our BUILD TOOL — the engine
// that converts our modern JSX & CSS code into something the browser can
// run. Think of it like the printing press for our ledger.
//
// WHY VITE OVER CREATE REACT APP (CRA)?
//   - CRA uses Webpack under the hood, which bundles EVERYTHING before
//     showing anything — very slow on large projects.
//   - Vite uses native ES modules + esbuild. It only processes the files
//     you actually open, so startup is near-instant.
//   - CRA was deprecated in 2023. Vite is the official React recommendation.
//
// WHAT'S HAPPENING HERE:
//   1. react() plugin → teaches Vite how to handle JSX and React Fast Refresh
//   2. tailwindcss() plugin → processes our Tailwind utility classes at build time
//
// COMMON BEGINNER MISTAKE:
//   Forgetting to add a plugin here and wondering why things don't work.
//   Every tool that transforms your code needs a Vite plugin to hook into
//   the build pipeline.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We told Vite: "Hey, this project uses React and Tailwind CSS.
   Please process both of them when building." That's it.
   Two plugins, one config — our printing press is ready.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
