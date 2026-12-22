import { z } from "zod";

/** User Login */
export const loginSchema = z.object({
	email: z.email("Invalid email address"),
	password: z.string().min(8, "Password must be at least 8 characters long"),
});

export type TLoginSchema = z.infer<typeof loginSchema>;

/** User Forgot-password */
export const forgotPasswordSchema = z.object({
	email: z.email("Invalide email address"),
});

export type TForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
	.object({
		password: z.string().min(8, "Password must be at least 8 charachters long"),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	});
