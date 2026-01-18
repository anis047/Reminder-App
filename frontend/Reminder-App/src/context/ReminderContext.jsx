import React, { createContext, useState, useContext, useEffect } from 'react'
import * as api from '../services/Api'

const ReminderContext = createContext()

export const useReminders = () => {
  const context = useContext(ReminderContext)
  if (!context) {
    throw new Error('useReminders must be used within ReminderProvider')
  }
  return context
}

export const ReminderProvider = ({ children }) => {
  const [reminders, setReminders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchReminders = async () => {
    try {
      setLoading(true)
      const data = await api.getReminders()
      setReminders(data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch reminders')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const addReminder = async (reminderData) => {
    try {
      const newReminder = await api.createReminder(reminderData)
      setReminders(prev => [...prev, newReminder])
      return newReminder
    } catch (err) {
      console.error('Error adding reminder:', err)
      throw err
    }
  }

  const updateReminder = async (id, reminderData) => {
    try {
      const updatedReminder = await api.updateReminder(id, reminderData)
      setReminders(prev => prev.map(reminder => 
        reminder._id === id ? updatedReminder : reminder
      ))
      return updatedReminder
    } catch (err) {
      console.error('Error updating reminder:', err)
      throw err
    }
  }

  const removeReminder = async (id) => {
    try {
      await api.deleteReminder(id)
      setReminders(prev => prev.filter(reminder => reminder._id !== id))
    } catch (err) {
      console.error('Error deleting reminder:', err)
      throw err
    }
  }

  const toggleCompletion = async (id) => {
    try {
      const updatedReminder = await api.toggleReminder(id)
      setReminders(prev => prev.map(reminder => 
        reminder._id === id ? updatedReminder : reminder
      ))
    } catch (err) {
      console.error('Error toggling reminder:', err)
      throw err
    }
  }

  useEffect(() => {
    fetchReminders()
  }, [])

  const value = {
    reminders,
    loading,
    error,
    fetchReminders,
    addReminder,
    updateReminder,
    removeReminder,
    toggleCompletion,
    getPendingReminders: () => reminders.filter(r => !r.completed),
    getCompletedReminders: () => reminders.filter(r => r.completed),
    getOverdueReminders: () => reminders.filter(r => 
      !r.completed && new Date(r.dueDate) < new Date()
    ),
  }

  return (
    <ReminderContext.Provider value={value}>
      {children}
    </ReminderContext.Provider>
  )
}