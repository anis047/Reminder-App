import axios from 'axios'

const API_URL = 'http://localhost:5000/api/reminders'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getReminders = async () => {
  const response = await api.get('/')
  return response.data.data
}

export const getReminder = async (id) => {
  const response = await api.get(`/${id}`)
  return response.data.data
}

export const createReminder = async (reminderData) => {
  const response = await api.post('/', reminderData)
  return response.data.data
}

export const updateReminder = async (id, reminderData) => {
  const response = await api.put(`/${id}`, reminderData)
  return response.data.data
}

export const deleteReminder = async (id) => {
  const response = await api.delete(`/${id}`)
  return response.data
}

export const toggleReminder = async (id) => {
  const response = await api.patch(`/${id}/toggle`)
  return response.data.data
}

export default api