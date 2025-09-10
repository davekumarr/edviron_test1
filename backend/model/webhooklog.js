const mongoose = require('mongoose');

const webhookLogSchema = new mongoose.Schema({
  event_time: {
    type: Date,
    default: Date.now
  },
  payload: Object
});

const WebhookLog = mongoose.model('WebhookLog', webhookLogSchema);
module.exports = WebhookLog;