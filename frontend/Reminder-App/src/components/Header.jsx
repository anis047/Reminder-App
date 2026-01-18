import React from 'react'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Add as AddIcon } from '@mui/icons-material'
import { Link, useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: 'none',
            color: 'inherit',
            fontWeight: 'bold',
          }}
        >
          Welcome To Reminder App
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            color="inherit"
            component={Link}
            to="/"
          >
            Home
          </Button>
          
          <Button
            variant="contained"
            color="secondary"
            startIcon={<AddIcon />}
            onClick={() => navigate('/add')}
          >
            Add Reminder
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header