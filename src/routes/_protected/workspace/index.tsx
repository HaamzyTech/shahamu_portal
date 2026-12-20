
import SignOutButton from '#/features/auth/components/signout-button'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_protected/workspace/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <div className='flex items-center justify-center min-h-screen'>
      <div className="gap-2">
        <h2>Welcome to your workspace</h2>
        <SignOutButton title="Logout"  />
      </div>
    </div>
  </div>
}
