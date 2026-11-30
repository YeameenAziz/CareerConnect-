import api from './api'

export const applyForJob = async (jobId, coverLetter) => {
  const response = await api.post(`/applications/${jobId}`, {
    coverLetter,
  })
  return response.data
}

export const getMyApplications = async () => {
  const response = await api.get('/applications/my-applications')
  return response.data
}