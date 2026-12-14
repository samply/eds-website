import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'build', '.react-router']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // React Router route modules export these next to the component.
      'react-refresh/only-export-components': ['error', {
        allowConstantExport: true,
        allowExportNames: ['meta', 'links', 'Layout', 'HydrateFallback', 'ErrorBoundary'],
      }],
    },
  },
  {
    // Entry of the single-file build: nothing imports it, so no fast refresh.
    files: ['src/singlefile.tsx'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
])
