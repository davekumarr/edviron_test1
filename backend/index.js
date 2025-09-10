require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const Order = require('./model/order');
const OrderStatus = require('./model/orderstatus');
const WebhookLog=require('./model/webhooklog.js');
const app = express();
const PORT = 3000;

app.use(express.json());


mongoose.connect(process.env.MONGO_URI).then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('School Payment API is running.');
});

app.post('/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    order.school_id = uuidv4();
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/order-status', async (req, res) => {
  try {
    const orderStatus = new OrderStatus(req.body);
    await orderStatus.save();
    res.status(201).json(orderStatus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/webhook-log', async (req, res) => {
  try {
    const log = new WebhookLog({
      payload: req.body
    });
    await log.save();
    res.status(201).json(log);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/webhook-logs', async (req, res) => {
  try {
    const logs = await WebhookLog.find().sort({ event_time: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});