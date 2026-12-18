import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "#/env/server.ts";
import * as schema from "./schema.ts";

const connectionString = env.DATABASE_URL;
if (!connectionString) {
	throw new Error("DATABASE_URL is not set");
}

export const pool = new Pool({
	connectionString,
	max: Number(env.DATABASE_POOL_SIZE ?? 10),
});

export const db = drizzle({ client: pool, schema });
