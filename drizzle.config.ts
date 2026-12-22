import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'
import { env } from '#/env/server.ts'

config({ path: ['.env.dev', '.env.staging', '.env.prod', '.env'] })

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: env.DATABASE_URL,
  },
  strict: true,
  verbose: true,
})
