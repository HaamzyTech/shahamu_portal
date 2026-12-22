import { createEnv } from "@t3-oss/env-core";
import * as z from "zod";

export const env = createEnv({
	server: {
		DATABASE_URL: z.url(),
		DATABASE_POOL_SIZE: z.coerce.number().optional(),
		SMTP_HOST: z.string(),
		SMTP_PORT: z.coerce.number().int(),
		SMTP_USER: z.string().optional(),
		SMTP_PASS: z.string().optional(),
		SMTP_FROM: z.string(),
		SMTP_FROM_NAME: z.string(),
	},
	runtimeEnv: process.env,
	emptyStringAsUndefined: true,
});
