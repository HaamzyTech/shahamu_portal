import {
	createFileRoute,
	Navigate,
	SearchParamError,
} from "@tanstack/react-router";
import z from "zod";
import ResetPasswordForm from "#/modules/platform-admin/auth/components/reset-password-form";

export const Route = createFileRoute("/_auth/reset-password")({
	validateSearch: z.object({ token: z.string() }),
	errorComponent: ({ error }) => {
		if (error instanceof SearchParamError) {
			return <Navigate to="/" replace />;
		}
		return <div>Something went wrong</div>;
	},
	component: RouteComponent,
});

function RouteComponent() {
	const { token } = Route.useSearch();

	if (!token) {
	}

	return (
		<main className="flex flex-col items-center justify-center h-screen">
			<div className="w-full max-w-md">
				<ResetPasswordForm token={token} />
			</div>
		</main>
	);
}
