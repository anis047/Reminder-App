const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const reminderRoutes = require('./Routes/ReminderRoute');
const { notFound, errorHandler } = require('./Middleware/ErrorsHandler');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Reminder API',
    version: '1.0.0'
  });
});

app.use('/api/reminders', reminderRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});