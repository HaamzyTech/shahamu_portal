import { createEmailClient } from "@opencoredev/email-sdk";
import { smtp } from "@opencoredev/email-sdk/smtp";
import { env } from "#/env/server.ts";

export const email = createEmailClient({
	adapters: [
		smtp({
			host: env.SMTP_HOST,
			port: env.SMTP_PORT,
		}),
	],
});
