
import api from './api'

// Get featured jobs
export const getFeaturedJobs = async () => {
  const response = await api.get('/jobs/featured')
  return response.data
}

// Get all jobs
export const getAllJobs = async () => {
  const response = await api.get('/jobs')
  return response.data
}

// Get single job
export const getSingleJob = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}`)
  return response.data
}

// Create a new job
export const createJob = async (jobData) => {
  const response = await api.post('/jobs', jobData)
  return response.data
}

// Update an existing job
export const updateJob = async (jobId, jobData) => {
  const response = await api.put(`/jobs/${jobId}`, jobData)
  return response.data
}

// Delete a job
export const deleteJob = async (jobId) => {
  const response = await api.delete(`/jobs/${jobId}`)
  return response.data
}
