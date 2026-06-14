import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // The syntax highlighter / answer-normaliser regexes are ported verbatim
      // and correct; their extra escapes are harmless.
      'no-useless-escape': 'off',
      // DojoContext intentionally exports the useDojo hook alongside the provider.
      'react-refresh/only-export-components': 'off',
      // The per-question loader legitimately initialises state inside an effect.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])
