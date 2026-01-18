import React from 'react'
import {
  Card,
  CardContent,
  Typography,
  Chip,
  IconButton,
  CardActions,
  Checkbox,
  Box,
} from '@mui/material'
import { Edit as EditIcon, Delete as DeleteIcon, Alarm as AlarmIcon } from '@mui/icons-material'

const ReminderItem = ({ reminder, onEdit, onDelete, onToggle }) => {
  const { _id, title, description, dueDate, priority, completed } = reminder

  const getPriorityColor = () => {
    switch (priority) {
      case 'high': return 'error'
      case 'medium': return 'warning'
      case 'low': return 'success'
      default: return 'default'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            <Checkbox
              checked={completed || false}
              onChange={() => onToggle(_id)}
              color="primary"
            />
            <Typography 
              variant="h6" 
              sx={{ 
                textDecoration: completed ? 'line-through' : 'none',
                color: completed ? 'text.disabled' : 'text.primary'
              }}
            >
              {title}
            </Typography>
          </Box>
          
          <Chip 
            label={priority || 'medium'} 
            color={getPriorityColor()} 
            size="small" 
          />
        </Box>

        {description && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
            {description}
          </Typography>
        )}

        <Box display="flex" alignItems="center" gap={1}>
          <AlarmIcon fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            Due: {formatDate(dueDate)}
          </Typography>
        </Box>
      </CardContent>

      <CardActions>
        <IconButton size="small" onClick={() => onEdit(_id)} color="primary">
          <EditIcon />
        </IconButton>
        <IconButton size="small" onClick={() => onDelete(_id)} color="error">
          <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  )
}

export default ReminderItem