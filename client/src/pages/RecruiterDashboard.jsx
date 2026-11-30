
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BriefcaseBusiness, Pencil, Trash2, Plus, X } from 'lucide-react'
import toast from 'react-hot-toast'

import useAuthStore from '../store/authStore'
import {
  getAllJobs,
  createJob,
  updateJob,
  deleteJob
} from '../services/jobService'

const initialForm = {
  title: '',
  company: '',
  location: '',
  salary: '',
  jobType: 'Full-time',
  category: '',
  description: '',
  requirements: '',
  responsibilities: ''
}

function RecruiterDashboard() {
  const user = useAuthStore((state) => state.user)

  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingJob, setEditingJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showForm, setShowForm] = useState(false)

  const fetchMyJobs = async () => {
    try {
      setLoading(true)

      const data = await getAllJobs()

      const recruiterId = String(user?._id || user?.id)

      const myJobs = (data.jobs || []).filter((job) => {
        const jobRecruiterId = String(
          job.recruiterId?._id || job.recruiterId
        )

        return jobRecruiterId === recruiterId
      })

      setJobs(myJobs)
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to load your jobs.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMyJobs()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const resetForm = () => {
    setForm(initialForm)
    setEditingJob(null)
    setShowForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)

      const jobData = {
        ...form,
        requirements: form.requirements
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean),

        responsibilities: form.responsibilities
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean)
      }

      if (editingJob) {
        const data = await updateJob(editingJob._id, jobData)

        setJobs((prev) =>
          prev.map((job) =>
            job._id === editingJob._id ? data.job : job
          )
        )

        toast.success(data.message || 'Job updated successfully!')
      } else {
        const data = await createJob(jobData)

        setJobs((prev) => [data.job, ...prev])

        toast.success(data.message || 'Job posted successfully!')
      }

      resetForm()
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Something went wrong.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (job) => {
    setEditingJob(job)

    setForm({
      title: job.title || '',
      company: job.company || '',
      location: job.location || '',
      salary: job.salary || '',
      jobType: job.jobType || 'Full-time',
      category: job.category || '',
      description: job.description || '',
      requirements: (job.requirements || []).join('\n'),
      responsibilities: (job.responsibilities || []).join('\n')
    })

    setShowForm(true)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleDelete = async (jobId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job?'
    )

    if (!confirmed) return

    try {
      const data = await deleteJob(jobId)

      setJobs((prev) =>
        prev.filter((job) => job._id !== jobId)
      )

      toast.success(data.message || 'Job deleted successfully!')
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to delete job.'
      )
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">

      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Recruiter Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome, {user?.name || 'Recruiter'}. Manage your job postings here.
          </p>
        </div>

        <button
          onClick={() => {
            if (showForm) {
              resetForm()
            } else {
              setEditingJob(null)
              setForm(initialForm)
              setShowForm(true)
            }
          }}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? 'Close Form' : 'Post a Job'}
        </button>
      </div>

      {/* Job Form */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10">
          <h2 className="text-xl font-semibold mb-6">
            {editingJob ? 'Edit Job' : 'Post a New Job'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Job Title *
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Frontend Developer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Company *
                </label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Location *
                </label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Dhaka, Bangladesh"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Salary *
                </label>
                <input
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="৳30,000 - ৳40,000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Job Type *
                </label>
                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category *
                </label>
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Software Development"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Job Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={5}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="Describe the job..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Requirements
              </label>
              <textarea
                name="requirements"
                value={form.requirements}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-lg px-4 py-3"
                placeholder={'Write each requirement on a new line\nExample: JavaScript knowledge\nReact experience'}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Responsibilities
              </label>
              <textarea
                name="responsibilities"
                value={form.responsibilities}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-lg px-4 py-3"
                placeholder={'Write each responsibility on a new line\nExample: Develop web applications\nWork with the team'}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-60"
              >
                {saving
                  ? 'Saving...'
                  : editingJob
                    ? 'Update Job'
                    : 'Publish Job'}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="border px-6 py-3 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Posted Jobs */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <BriefcaseBusiness className="text-blue-600" size={23} />
          <h2 className="text-2xl font-semibold">
            My Job Posts ({jobs.length})
          </h2>
        </div>

        {loading ? (
          <p className="text-gray-600">Loading your job posts...</p>
        ) : jobs.length === 0 ? (
          <div className="bg-gray-50 border rounded-xl p-10 text-center">
            <BriefcaseBusiness
              size={40}
              className="mx-auto text-gray-400 mb-3"
            />
            <h3 className="text-lg font-semibold">
              You haven't posted any jobs yet.
            </h3>
            <p className="text-gray-600 mt-2">
              Click Post a Job to create your first job listing.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="border rounded-xl p-5 bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-5"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {job.title}
                  </h3>

                  <p className="text-gray-600 mt-1">
                    {job.company} · {job.location}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3 text-sm">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                      {job.jobType}
                    </span>
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                      {job.salary}
                    </span>
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                      {job.category}
                    </span>
                  </div>

                  <Link
                    to={`/jobs/${job._id}`}
                    className="inline-block text-blue-600 hover:underline mt-3 text-sm"
                  >
                    View Job Details
                  </Link>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(job)}
                    className="flex items-center gap-2 border px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(job._id)}
                    className="flex items-center gap-2 border border-red-200 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default RecruiterDashboard
