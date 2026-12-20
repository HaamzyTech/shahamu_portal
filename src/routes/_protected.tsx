import { getSession } from '#/features/auth/services/authentication-service';
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected')({
    beforeLoad: async ({location}) => {
        const session = await getSession()

        if (!session) {
            throw redirect({
                to: "/",
                search: { redirect: location.href },
            });
        }

        return { user: session.user };
    },
    component: () => <Outlet />,
})


