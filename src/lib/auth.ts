import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { db } from "#/db";
import { sendEmail } from "#/modules/platform-admin/notifications/email/email.servert";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg",
		schemaName: "auth",
	}),
	advanced: {
		database: {
			generateId: "uuid",
		},
	},

	/**
	 * Enable email and password authentication with additional security features
	 **/
	emailAndPassword: {
		enabled: true,
		autoSignIn: false,
		disableSignUp: true,
		// requireEmailVerification: true,
		minPasswordLength: 8,
		revokeSessionsOnPasswordReset: true,
		resetPasswordTokenExpiresIn: 10 * 60,
		// sendVerificationEmail: async ( { user, url, token }, request) => {
		sendResetPassword: async ({ user, url }) => {
			await sendEmail({
				to: user.email,
				subject: "Reset your password",
				message: `Click the link to reset your password: ${url}`,
			});
		},
	},

	/**
	 * Auth Plugins
	 */
	plugins: [admin(), tanstackStartCookies()],
});
