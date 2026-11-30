
import { Navigate, Outlet } from 'react-router-dom'
import useAuthStore from '../store/authStore'

function ProtectedRoute({ allowedRoles }) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  )

  const user = useAuthStore((state) => state.user)

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
