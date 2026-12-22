import { createFileRoute } from "@tanstack/react-router";
import SignOutButton from "#/modules/platform-admin/auth/components/signout-button";

export const Route = createFileRoute("/_protected/workspace/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<div className="flex items-center justify-center min-h-screen">
				<div className="gap-2">
					<h2>Welcome to your workspace</h2>
					<SignOutButton title="Logout" />
				</div>
			</div>
		</div>
	);
}
