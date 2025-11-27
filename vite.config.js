import { defineConfig } from 'vite'
import autoprefixer from 'autoprefixer'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions'],
      },
    },
    postcss: {
      plugins: [
        autoprefixer({
          overrideBrowserslist: [
            'Chrome >= 35',
            'Firefox >= 38',
            'Edge >= 12',
            'Explorer >= 10',
            'iOS >= 8',
            'Safari >= 8',
            'Android 2.3',
            'Android >= 4',
            'Opera >= 12'
          ]
        }),
      ],
    },
  },
  build: {
    sourcemap: true,
    outDir: 'css',
    emptyOutDir: false,
    lib: {
      entry: 'src/theme.scss',
      formats: ['es']
    },
    rollupOptions: {
      output: {
        assetFileNames: '[name].[ext]',
      },
      external: [],
    },
  },
})
