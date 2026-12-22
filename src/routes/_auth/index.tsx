import { createFileRoute, Link } from "@tanstack/react-router";
import { GalleryVerticalEnd } from "lucide-react";
import ForgotPassword from "#/modules/platform-admin/auth/components/forgot-password-form";
import { LoginForm } from "#/modules/platform-admin/auth/components/login-form";

export const Route = createFileRoute("/_auth/")({ component: Home });

function Home() {
	const { auth } = Route.useSearch();

	return (
		<main className="grid min-h-svh lg:grid-cols-2">
			<div className="flex flex-col gap-4 p-6 md:p-10">
				<div className="flex justify-center gap-2 md:justify-start">
					<Link to="/" className="flex items-center gap-2 font-medium">
						<div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
							<GalleryVerticalEnd className="size-4" />
						</div>
						Shahamu Portal
					</Link>
				</div>
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-xs">
						{auth === "forgot-password" ? <ForgotPassword /> : <LoginForm />}
					</div>
				</div>
			</div>
			<div className="relative hidden bg-muted lg:block lg:border-l">
				<img
					src="/assets/auth-img.svg"
					alt=""
					className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
				/>
			</div>
		</main>
	);
}
