import { defineConfig } from 'vitest/config'

// Separate from vite.config.ts so the TanStack/Nitro plugins don't load during tests.
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
})