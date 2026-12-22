import { z } from "zod";
import { env } from "#/env/server";
import { email } from "./config";

export const messageSchema = z.object({
	to: z.email(),
	subject: z.string(),
	message: z.string(),
});

export type TMessageSchema = z.infer<typeof messageSchema>;

export const sendEmail = async (message: TMessageSchema) => {
	const result = await email.send({
		from: env.SMTP_FROM,
		to: message.to,
		subject: message.subject,
		text: message.message,
	});

	return {
		id: result.id,
		adapter: result.adapter,
	};
};
