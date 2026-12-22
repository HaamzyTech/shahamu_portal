import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getSession } from "#/modules/platform-admin/auth/services/authentication-service";

export const Route = createFileRoute("/_protected")({
	beforeLoad: async ({ location }) => {
		const session = await getSession();

		if (!session) {
			throw redirect({
				to: "/",
				search: { redirect: location.href },
			});
		}

		return { user: session.user };
	},
	component: () => <Outlet />,
});
