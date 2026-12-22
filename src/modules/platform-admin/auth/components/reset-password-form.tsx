import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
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
import { resetPasswordSchema } from "../types/auth-schema";

export default function ResetPasswordForm({
	token,
	className,
	...props
}: { token: string } & React.ComponentProps<"form">) {
	const navigate = useNavigate();

	const form = useForm({
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
		validators: {
			onChange: resetPasswordSchema,
			onSubmit: resetPasswordSchema,
		},
		onSubmit: async (values) => {
			const { data, error } = await authClient.resetPassword({
				newPassword: values.value.password,
				token,
			});

			if (error) {
				toast.error(error.message);
			}

			if (data?.status === true) {
				toast.success("Password rest successfull");
				form.reset();
				navigate({ to: "/", replace: true });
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
					<h1 className="text-2xl font-bold">Reset Password</h1>
					<p className="text-sm text-balance text-muted-foreground">
						Enter your new password and save it.
					</p>
				</div>
				<form.Field name="password">
					{(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid;
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>New Password</FieldLabel>
								<Input
									type="password"
									id={field.name}
									name={field.name}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									aria-invalid={isInvalid}
									placeholder="new password"
									autoComplete="off"
									required
								/>
								{isInvalid && <FieldError errors={field.state.meta.errors} />}
							</Field>
						);
					}}
				</form.Field>
				<form.Field name="confirmPassword">
					{(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid;
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
								<Input
									type="password"
									id={field.name}
									name={field.name}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									aria-invalid={isInvalid}
									placeholder="retype password"
									autoComplete="off"
									required
								/>
								{isInvalid && <FieldError errors={field.state.meta.errors} />}
							</Field>
						);
					}}
				</form.Field>
				<Field>
					<Button type="submit">Save Password</Button>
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
