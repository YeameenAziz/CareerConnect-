
import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  BriefcaseBusiness,
  MapPin,
  DollarSign,
  ArrowLeft
} from 'lucide-react'
import { getSingleJob } from '../services/jobService'
import {
  applyForJob,
  getMyApplications
} from '../services/applicationService'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'

function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isAuthenticated, user } = useAuthStore()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [coverLetter, setCoverLetter] = useState('')
  const [applyLoading, setApplyLoading] = useState(false)
  const [hasApplied, setHasApplied] = useState(false)

  // Fetch single job details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await getSingleJob(id)
        setJob(data.job)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load job details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchJob()
  }, [id])

  // Check whether the applicant has already applied
  useEffect(() => {
    const checkApplication = async () => {
      if (!isAuthenticated || user?.role !== 'applicant') {
        setHasApplied(false)
        return
      }

      try {
        const data = await getMyApplications()

        const alreadyApplied = data.applications?.some(
          (application) =>
            application.jobId?._id === id ||
            application.jobId === id
        )

        setHasApplied(Boolean(alreadyApplied))
      } catch (err) {
        console.error('Failed to check applications:', err)
      }
    }

    checkApplication()
  }, [id, isAuthenticated, user?.role])

  // Handle job application
  const handleApply = async (e) => {
    e.preventDefault()

    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    if (user?.role !== 'applicant') {
      toast.error('Only applicants can apply for jobs.')
      return
    }

    if (hasApplied) {
      toast.error('You have already applied for this job.')
      return
    }

    if (!coverLetter.trim()) {
      toast.error('Please write your cover letter.')
      return
    }

    try {
      setApplyLoading(true)

      const data = await applyForJob(id, coverLetter)

      toast.success(
        data.message || 'Application submitted successfully!'
      )

      setHasApplied(true)
      setCoverLetter('')
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to submit application.'

      toast.error(message)

      if (err.response?.status === 409) {
        setHasApplied(true)
      }
    } finally {
      setApplyLoading(false)
    }
  }

  // Loading state
  if (loading) {
    return (
      <p className="text-center py-20 text-gray-500">
        Loading job details...
      </p>
    )
  }

  // Error state
  if (error || !job) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-5">
          {error || 'Job not found.'}
        </p>

        <Link to="/jobs" className="text-blue-600 font-semibold">
          Back to Jobs
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-12">

      {/* Back to Jobs */}
      <Link
        to="/jobs"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-8"
      >
        <ArrowLeft size={18} />
        Back to Jobs
      </Link>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 shadow-sm">

        {/* Job Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {job.title}
            </h1>

            <p className="text-xl text-gray-600">
              {job.company}
            </p>
          </div>

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold w-fit">
            {job.jobType}
          </span>
        </div>

        {/* Job Information */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 border-y border-gray-200 py-6 mb-8">

          <div className="flex items-center gap-3">
            <MapPin className="text-blue-600" />

            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-semibold">{job.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <DollarSign className="text-blue-600" />

            <div>
              <p className="text-sm text-gray-500">Salary</p>
              <p className="font-semibold">{job.salary}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <BriefcaseBusiness className="text-blue-600" />

            <div>
              <p className="text-sm text-gray-500">Category</p>
              <p className="font-semibold">{job.category}</p>
            </div>
          </div>

        </div>

        {/* Job Description */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">
            Job Description
          </h2>

          <p className="text-gray-600 leading-8 whitespace-pre-line">
            {job.description}
          </p>
        </section>

        {/* Requirements */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">
            Requirements
          </h2>

          {job.requirements?.length > 0 ? (
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              {job.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">
              No specific requirements provided.
            </p>
          )}
        </section>

        {/* Responsibilities */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">
            Responsibilities
          </h2>

          {job.responsibilities?.length > 0 ? (
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              {job.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">
              No responsibilities provided.
            </p>
          )}
        </section>

        {/* Apply Section */}
        <div className="border-t border-gray-200 pt-6">

          {!isAuthenticated ? (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Login to Apply
            </button>
          ) : user?.role === 'recruiter' ? (
            <p className="text-gray-500">
              Recruiters cannot apply for jobs.
            </p>
          ) : hasApplied ? (
            <p className="text-green-600 font-semibold">
              You have already applied for this job.
            </p>
          ) : (
            <form onSubmit={handleApply}>
              <h2 className="text-xl font-bold mb-4">
                Apply for this Job
              </h2>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cover Letter
              </label>

              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={5}
                placeholder="Write a short cover letter..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-5"
                required
              />

              <button
                type="submit"
                disabled={applyLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-60"
              >
                {applyLoading ? 'Submitting...' : 'Apply Now'}
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  )
}

export default JobDetails
