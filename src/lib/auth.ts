import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins"
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { db} from "#/db";
import { tanstackStartCookies } from "better-auth/tanstack-start";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg",
		schemaName: "auth",
	}),
	advanced:{
		database:{
			generateId: "uuid",
		}
	},

	/**
	 * Enable email and password authentication with additional security features
	 **/
	emailAndPassword: {
		enabled: true,
		// requireEmailVerification: true,
		revokeSessionsOnPasswordReset: true,
		disableSignup: true,
		minPasswordLength: 8,
		resetPasswordTokenExpiresIn: 10 * 60,
		autoSignIn: false,
	},

	/**
	 * Auth Plugins
	 */
	plugins: [
		admin(),
		tanstackStartCookies()
	],
});
