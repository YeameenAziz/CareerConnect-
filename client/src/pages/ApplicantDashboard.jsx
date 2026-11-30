
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { User, BriefcaseBusiness, MapPin, Phone } from 'lucide-react'
import toast from 'react-hot-toast'

import useAuthStore from '../store/authStore'
import { updateProfile } from '../services/authService'
import { getMyApplications } from '../services/applicationService'

function ApplicantDashboard() {
  const { user, updateUser } = useAuthStore()

  const [profile, setProfile] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    skills: user?.skills?.join(', ') || ''
  })

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Keep profile fields updated with user information
  useEffect(() => {
    setProfile({
      name: user?.name || '',
      phone: user?.phone || '',
      location: user?.location || '',
      skills: user?.skills?.join(', ') || ''
    })
  }, [user])

  // Fetch applicant's applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getMyApplications()
        setApplications(data.applications || [])
      } catch (err) {
        toast.error(
          err.response?.data?.message ||
          'Failed to load your applications.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  // Handle profile input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // Update applicant profile
  const handleProfileUpdate = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)

      const profileData = {
        name: profile.name,
        phone: profile.phone,
        location: profile.location,
        skills: profile.skills
          .split(',')
          .map((skill) => skill.trim())
          .filter(Boolean)
      }

      const data = await updateProfile(profileData)

      updateUser(data.user)

      toast.success(
        data.message || 'Profile updated successfully!'
      )
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        'Failed to update profile.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">

      {/* Dashboard Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Applicant Dashboard
        </h1>

        <p className="text-gray-600">
          Manage your profile and track your job applications.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Profile Section */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <User className="text-blue-600" size={24} />

              <h2 className="text-xl font-bold text-gray-900">
                My Profile
              </h2>
            </div>

            <form onSubmit={handleProfileUpdate}>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-gray-500 cursor-not-allowed"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>

                <input
                  type="text"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="Enter your location"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skills
                </label>

                <textarea
                  name="skills"
                  value={profile.skills}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Example: React, Node.js, MongoDB"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <p className="text-xs text-gray-500 mt-1">
                  Separate multiple skills with commas.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Update Profile'}
              </button>

            </form>
          </div>
        </div>

        {/* Applications Section */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <BriefcaseBusiness className="text-blue-600" size={24} />

              <h2 className="text-xl font-bold text-gray-900">
                My Applications
              </h2>
            </div>

            {loading ? (
              <p className="text-center py-10 text-gray-500">
                Loading applications...
              </p>
            ) : applications.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500 mb-4">
                  You haven't applied for any jobs yet.
                </p>

                <Link
                  to="/jobs"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Browse Jobs
                </Link>
              </div>
            ) : (
              <div className="space-y-4">

                {applications.map((application) => {
                  const job = application.jobId

                  if (!job || typeof job !== 'object') return null

                  return (
                    <div
                      key={application._id}
                      className="border border-gray-200 rounded-lg p-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">

                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {job.title}
                          </h3>

                          <p className="text-gray-600">
                            {job.company}
                          </p>
                        </div>

                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold w-fit">
                          {application.status}
                        </span>

                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">

                        <span className="flex items-center gap-1">
                          <MapPin size={16} />
                          {job.location}
                        </span>

                        <span className="flex items-center gap-1">
                          <BriefcaseBusiness size={16} />
                          {job.jobType}
                        </span>

                        <span className="flex items-center gap-1">
                          <Phone size={16} />
                          {job.salary}
                        </span>

                      </div>

                      <Link
                        to={`/jobs/${job._id}`}
                        className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                      >
                        View Job Details
                      </Link>

                    </div>
                  )
                })}

              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}

export default ApplicantDashboard
