
import { Link, NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import useAuthStore from '../store/authStore'

function Navbar() {
  const navigate = useNavigate()

  const user = useAuthStore((state) => state.user)
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  )
  const logout = useAuthStore((state) => state.logout)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const dashboardPath =
    user?.role === 'recruiter'
      ? '/recruiter/dashboard'
      : '/applicant/dashboard'

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          CareerConnect
        </Link>

        <div className="flex items-center gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/jobs">Jobs</NavLink>
          <NavLink to="/contact">Contact</NavLink>

          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="font-medium text-blue-600"
              >
                Dashboard
              </Link>

              <span className="text-gray-600 hidden sm:inline">
                {user?.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="font-medium">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
