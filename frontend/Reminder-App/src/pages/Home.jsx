import React, { useState } from 'react'
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  TextField,
  InputAdornment,
  Paper,
} from '@mui/material'
import { Search as SearchIcon, Add as AddIcon } from '@mui/icons-material'
import { useReminders } from '../context/ReminderContext'
import ReminderItem from '../components/ReminderItem'
import { useNavigate } from 'react-router-dom'


const Home = () => {
  const { 
    reminders, 
    loading, 
    error, 
    removeReminder, 
    toggleCompletion,
    getPendingReminders,
    getCompletedReminders,
    getOverdueReminders
  } = useReminders()
  const [showAlert, setShowAlert] = useState(false);
    const now = new Date();
    const dueReminders = useReminders().reminders.filter(reminder => {
        const dueDate = new Date(reminder.dueDate);
        const timeDiff = dueDate - now;
        const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
        return daysDiff >= 0 && daysDiff <= 1 && !reminder.completed;
    });

    React.useEffect(() => {
        if (dueReminders.length > 0) {
            setShowAlert(true);
        }
    }, [dueReminders.length]);
  
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const handleEdit = (id) => navigate(`/edit/${id}`)
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      await removeReminder(id)
    }
  }

  const filteredReminders = () => {
    let filtered = [...reminders]
    
    switch (filter) {
      case 'pending': filtered = getPendingReminders(); break
      case 'completed': filtered = getCompletedReminders(); break
      case 'overdue': filtered = getOverdueReminders(); break
      default: filtered = reminders
    }

    if (search.trim()) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(reminder =>
        reminder.title.toLowerCase().includes(searchLower) ||
        (reminder.description && reminder.description.toLowerCase().includes(searchLower))
      )
    }

    return filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
  }

  if (loading && reminders.length === 0) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Container>
    )
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight="bold">
            My Reminders
          </Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/add')}>
            Add New
          </Button>
        </Box>

        <Paper sx={{ p: 2, mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Search reminders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={(e, newFilter) => newFilter && setFilter(newFilter)}
            size="small"
            fullWidth
          >
            <ToggleButton value="all">All ({reminders.length})</ToggleButton>
            <ToggleButton value="pending">Pending ({getPendingReminders().length})</ToggleButton>
            <ToggleButton value="completed">Completed ({getCompletedReminders().length})</ToggleButton>
            <ToggleButton value="overdue">Overdue ({getOverdueReminders().length})</ToggleButton>
          </ToggleButtonGroup>
        </Paper>
      </Box>

      {filteredReminders().length === 0 ? (
        <Paper sx={{ p: 6, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No reminders found
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            {search ? 'Try a different search term' : 'Create your first reminder'}
          </Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/add')}>
            Create Reminder
          </Button>
        </Paper>
      ) : (
        <Box>
          <Typography variant="subtitle1" color="textSecondary" sx={{ mb: 2 }}>
            Showing {filteredReminders().length} reminder{filteredReminders().length !== 1 ? 's' : ''}
          </Typography>
          {showAlert && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              You have {dueReminders.length} reminder{dueReminders.length !== 1 ? 's' : ''} due today!
            </Alert>
          )}
          
          {filteredReminders().map((reminder) => (
            <ReminderItem
              id={reminder._id}
              key={reminder._id}
              reminder={reminder}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={toggleCompletion}
            />
          ))}
        </Box>
      )}
    </Container>
  )
}

export default Home