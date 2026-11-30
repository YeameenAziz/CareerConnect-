
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BriefcaseBusiness, MapPin, Search } from 'lucide-react'
import { getAllJobs } from '../services/jobService'

function Jobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await getAllJobs()
        setJobs(data.jobs || [])
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load jobs. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Find Your Next Job
        </h1>
        <p className="text-gray-600">
          Explore available opportunities and find a job that matches your skills.
        </p>
      </div>

      <div className="flex items-center gap-2 mb-8 text-gray-600">
        <Search size={20} />
        <span>
          {loading ? 'Loading jobs...' : `${jobs.length} jobs available`}
        </span>
      </div>

      {loading ? (
        <p className="text-center py-16 text-gray-500">Loading jobs...</p>
      ) : error ? (
        <p className="text-center py-16 text-red-500">{error}</p>
      ) : jobs.length === 0 ? (
        <p className="text-center py-16 text-gray-500">
          No jobs available right now.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <BriefcaseBusiness className="text-blue-600" size={24} />
                </div>
                <span className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                  {job.jobType}
                </span>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {job.title}
              </h2>

              <p className="text-gray-600 mb-4">{job.company}</p>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <MapPin size={16} />
                {job.location}
              </div>

              <p className="text-sm text-gray-600 mb-5">
                Category: {job.category}
              </p>

              <div className="flex items-center justify-between border-t pt-4">
                <span className="font-semibold text-gray-900">
                  {job.salary}
                </span>

                <Link
                  to={`/jobs/${job._id}`}
                  className="text-blue-600 font-semibold hover:text-blue-800"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Jobs
