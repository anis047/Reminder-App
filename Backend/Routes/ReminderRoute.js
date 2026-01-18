const express = require('express');
const router = express.Router();
const reminderController = require('../Controllers/ReminderController');

router.get('/completed', reminderController.getCompletedReminders.bind(reminderController));

router.get('/pending', reminderController.getPendingReminders.bind(reminderController));

router.route('/')
  .get(reminderController.getReminders.bind(reminderController))
  .post(reminderController.createReminder.bind(reminderController));

router.route('/:id')
  .get(reminderController.getReminder.bind(reminderController))
  .put(reminderController.updateReminder.bind(reminderController))
  .delete(reminderController.deleteReminder.bind(reminderController));

router.patch('/:id/toggle', reminderController.toggleReminder.bind(reminderController));

module.exports = router;