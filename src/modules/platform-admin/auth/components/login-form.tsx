import { useForm } from "@tanstack/react-form";
import { Link, useRouter } from "@tanstack/react-router";
import { cn } from "cn";
import { toast } from "sonner";
import { authClient } from "#/lib/auth-client";
import {
	loginSchema,
	type TLoginSchema,
} from "#/modules/platform-admin/auth/types/auth-schema";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const defaultValues: TLoginSchema = {
	email: "",
	password: "",
};

export function LoginForm({
	className,
	...props
}: React.ComponentProps<"form">) {
	const router = useRouter();

	const form = useForm({
		defaultValues,

		validators: {
			onSubmit: loginSchema,
		},

		onSubmit: async (values) => {
			const { data, error } = await authClient.signIn.email({
				email: values.value.email,
				password: values.value.password,
			});

			if (error) {
				toast.error(error.message);
			}

			if (data?.token) {
				toast.success("Login successful");
				form.reset();
				await router.invalidate();
			}

			toast.error("Unknown error contact administrator");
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
					<h1 className="text-2xl font-bold">Login to your account</h1>
					<p className="text-sm text-balance text-muted-foreground">
						Enter your email below to login to your account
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

				<form.Field name="password">
					{(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid;
						return (
							<Field data-invalid={isInvalid}>
								<div className="flex items-center">
									<FieldLabel htmlFor="password">Password</FieldLabel>
									<Link
										to="/"
										search={(prev) => ({ ...prev, auth: "forgot-password" })}
										className="ml-auto text-sm underline-offset-4 hover:underline"
									>
										Forgot your password?
									</Link>
								</div>
								<Input
									type="password"
									id={field.name}
									name={field.name}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									aria-invalid={isInvalid}
									placeholder="password"
									autoComplete="off"
									required
								/>
							</Field>
						);
					}}
				</form.Field>
				<Field>
					<Button type="submit">Login</Button>
				</Field>
				<FieldDescription className="text-center">
					Don&apos;t have an account?{" "}
					<Link to="/" className="underline underline-offset-4">
						Contact Admin
					</Link>
				</FieldDescription>
			</FieldGroup>
		</form>
	);
}
