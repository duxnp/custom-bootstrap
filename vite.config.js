import { defineConfig } from 'vite'
import autoprefixer from 'autoprefixer'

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
    // CSS-focused output configuration
    cssCodeSplit: false,
    sourcemap: true,
    minify: false,
    emptyOutDir: true,
    outDir: 'dist',
    lib: {
      entry: 'src/theme.scss',
      formats: ['es'],
      fileName: () => 'theme.js'
    },
    rollupOptions: {
      input: 'src/theme.scss',
      output: {
        assetFileNames: 'theme.[ext]',
      },
    },
  },
})
