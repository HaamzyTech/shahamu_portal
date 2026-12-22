import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getSession } from "#/modules/platform-admin/auth/services/authentication-service";

// Only allow pages inside this app, and never the login page itself
function safeRedirect(value: unknown): string | undefined {
	if (typeof value !== "string" || !/^\/(?![/\\])/.test(value))
		return undefined;
	// The base is a placeholder so URL can parse a relative path. It is never visited.
	const { pathname } = new URL(value, "http://placeholder.invalid");
	return pathname === "/" || pathname.startsWith("//") ? undefined : value;
}

export const Route = createFileRoute("/_auth")({
	validateSearch: (
		search,
	): { redirect?: string; auth?: "forgot-password" } => ({
		redirect: safeRedirect(search.redirect),
		auth: search.auth === "forgot-password" ? search.auth : undefined,
	}),

	beforeLoad: async ({ search }) => {
		const session = await getSession();

		if (session) {
			throw redirect({ href: search.redirect ?? "/workspace" });
		}
	},
	component: () => <Outlet />,
});
