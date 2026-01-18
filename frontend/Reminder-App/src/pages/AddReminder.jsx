// AddReminder.jsx
import React from 'react'
import { Container, Typography, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useReminders } from '../context/ReminderContext'
import ReminderForm from '../components/ReminderForm'

const AddReminder = () => {
  const navigate = useNavigate()
  const { addReminder } = useReminders()

  const handleSubmit = async (formData) => {
    try {
      await addReminder(formData)
      navigate('/')
    } catch (error) {
      console.error('Error adding reminder:', error)
      alert('Failed to add reminder')
    }
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Add New Reminder</Typography>
      <Box sx={{ mt: 3 }}>
        <ReminderForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      </Box>
    </Container>
  )
}

export default AddReminder