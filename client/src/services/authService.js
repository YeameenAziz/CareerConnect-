
import api from './api'

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData)
  return response.data
}

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  return response.data
}

export const verifyUser = async () => {
  const response = await api.get('/auth/verify')
  return response.data
}

export const updateProfile = async (profileData) => {
  const response = await api.put('/auth/update-profile', profileData)
  return response.data
}
