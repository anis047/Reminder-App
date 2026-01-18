// EditReminder.jsx
import React, { useState, useEffect } from 'react'
import { Container, Typography, Box, CircularProgress } from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import { useReminders } from '../context/ReminderContext'
import { getReminder } from '../services/Api'
import ReminderForm from '../components/ReminderForm'

const EditReminder = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { updateReminder } = useReminders()
  const [reminder, setReminder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReminder = async () => {
      try {
        const data = await getReminder(id)
        setReminder(data)
      } catch (err) {
        console.error(err)
        alert('Failed to load reminder')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    fetchReminder()
  }, [id, navigate])

  const handleSubmit = async (formData) => {
    try {
      await updateReminder(id, formData)
      navigate('/')
    } catch (error) {
      console.error('Error updating reminder:', error)
      alert('Failed to update reminder')
    }
  }

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Edit Reminder</Typography>
      <Box sx={{ mt: 3 }}>
        <ReminderForm
          initialData={reminder}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/')}
        />
      </Box>
    </Container>
  )
}

export default EditReminder