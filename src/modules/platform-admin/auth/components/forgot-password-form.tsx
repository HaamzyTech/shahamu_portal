import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "#/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { authClient } from "#/lib/auth-client";
import { cn } from "#/lib/utils";
import {
	forgotPasswordSchema,
	type TForgotPasswordSchema,
} from "../types/auth-schema";

const defaultValues: TForgotPasswordSchema = {
	email: "",
};
export default function ForgotPassword({
	className,
	...props
}: React.ComponentProps<"form">) {
	const form = useForm({
		defaultValues,

		validators: {
			onSubmit: forgotPasswordSchema,
		},

		onSubmit: async (values) => {
			const { data, error } = await authClient.requestPasswordReset({
				email: values.value.email,
				redirectTo: "/reset-password",
			});

			if (error) {
				toast.error("Failed to send password reset link");
			}

			if (data?.status === true) {
				toast.success(data?.message);
				form.reset();
			}
		},
	});

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}
			className={cn("flex flex-col gap-6", className)}
			{...props}
		>
			<FieldGroup>
				<div className="flex flex-col items-center gap-1 text-center">
					<h1 className="text-2xl font-bold">Forgot Password</h1>
					<p className="text-sm text-balance text-muted-foreground">
						Request a password reset link
					</p>
				</div>
				<form.Field name="email">
					{(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid;
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Email</FieldLabel>
								<Input
									type="email"
									id={field.name}
									name={field.name}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									aria-invalid={isInvalid}
									placeholder="email"
									autoComplete="off"
									required
								/>
								{isInvalid && <FieldError errors={field.state.meta.errors} />}
							</Field>
						);
					}}
				</form.Field>
				<Field>
					<Button type="submit">Request Link</Button>
				</Field>
				<FieldDescription className="text-center">
					Don&apos;t have an account?{" "}
					<Link to="/" className="underline underline-offset-4">
						Login
					</Link>
				</FieldDescription>
			</FieldGroup>
		</form>
	);
}
