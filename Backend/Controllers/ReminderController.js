
const Reminder = require('../Models/Reminder');

class ReminderController {

  async getReminders(req, res) {
    try {
      const reminders = await Reminder.find().sort({ dueDate: 1 });
      
      res.status(200).json({
        success: true,
        count: reminders.length,
        data: reminders
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message
      });
    }
  }

  async getReminder(req, res) {
    try {
      const reminder = await Reminder.findById(req.params.id);
      
      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: 'Reminder not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: reminder
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message
      });
    }
  }

  async createReminder(req, res) {
    try {
      const { title, description, dueDate, priority, category, tags } = req.body;

      if (!title || !dueDate) {
        return res.status(400).json({
          success: false,
          message: 'Please provide title and due date'
        });
      }

      const reminder = await Reminder.create({
        title,
        description,
        dueDate,
        priority,
        category,
        tags
      });
      
      res.status(201).json({
        success: true,
        data: reminder
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Invalid data',
        error: error.message
      });
    }
  }

  async updateReminder(req, res) {
    try {
      const reminder = await Reminder.findById(req.params.id);

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: 'Reminder not found'
        });
      }

      const updatedReminder = await Reminder.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true
        }
      );
      
      res.status(200).json({
        success: true,
        data: updatedReminder
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Invalid data',
        error: error.message
      });
    }
  }

  async deleteReminder(req, res) {
    try {
      const reminder = await Reminder.findById(req.params.id);

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: 'Reminder not found'
        });
      }

      await Reminder.findByIdAndDelete(req.params.id);
      
      res.status(200).json({
        success: true,
        message: 'Reminder deleted successfully',
        data: {}
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message
      });
    }
  }

  async toggleReminder(req, res) {
    try {
      const reminder = await Reminder.findById(req.params.id);
      
      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: 'Reminder not found'
        });
      }
      
      reminder.completed = !reminder.completed;
      await reminder.save();
      
      res.status(200).json({
        success: true,
        data: reminder
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message
      });
    }
  }


  async getCompletedReminders(req, res) {
    try {
      const reminders = await Reminder.find({ completed: true }).sort({ updatedAt: -1 });
      
      res.status(200).json({
        success: true,
        count: reminders.length,
        data: reminders
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message
      });
    }
  }

  async getPendingReminders(req, res) {
    try {
      const reminders = await Reminder.find({ completed: false }).sort({ dueDate: 1 });
      
      res.status(200).json({
        success: true,
        count: reminders.length,
        data: reminders
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server Error',
        error: error.message
      });
    }
  }
}

module.exports = new ReminderController();