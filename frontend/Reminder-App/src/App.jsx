import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { ReminderProvider } from './context/ReminderContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import AddReminder from './pages/AddReminder'
import EditReminder from './pages/EditReminder'
import { Container, Box } from '@mui/material'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ReminderProvider>
        <Router>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add" element={<AddReminder />} />
                <Route path="/edit/:id" element={<EditReminder />} />
              </Routes>
            </Container>
            <Footer />
          </Box>
        </Router>
      </ReminderProvider>
    </ThemeProvider>
  )
}

export default App