import { defineConfig } from 'vitest/config'

// The Loudspeaker Check and credit calculator calculations and the protected preview server (scripts/access) are tested here; the docs site itself is built by Docusaurus.
export default defineConfig({
  // The card tests render the React components, which use the automatic JSX runtime like the site does.
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    include: [
      'src/components/LoudspeakerCheck/__tests__/**/*.test.ts',
      'src/components/CreditCalculator/__tests__/**/*.test.ts',
      'scripts/access/__tests__/**/*.test.mjs',
    ],
    environment: 'node',
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
