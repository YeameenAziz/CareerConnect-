
import { Link } from 'react-router-dom'
import { BriefcaseBusiness } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <BriefcaseBusiness className="text-blue-400" size={26} />
            <span className="text-xl font-bold text-white">
              CareerConnect
            </span>
          </Link>

          <p className="text-sm leading-7 text-gray-400 max-w-sm">
            Connecting talented people with opportunities.
            Find your next career opportunity with CareerConnect.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-blue-400">Home</Link>
            <Link to="/jobs" className="hover:text-blue-400">Find Jobs</Link>
            <Link to="/contact" className="hover:text-blue-400">Contact Us</Link>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">For Job Seekers</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/register" className="hover:text-blue-400">Create Account</Link>
            <Link to="/login" className="hover:text-blue-400">Sign In</Link>
            <Link to="/jobs" className="hover:text-blue-400">Browse Jobs</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <p className="max-w-7xl mx-auto px-5 py-5 text-sm text-center text-gray-500">
          © {new Date().getFullYear()} CareerConnect. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
