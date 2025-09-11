require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const Order = require('./model/order');
const OrderStatus = require('./model/orderstatus');
const WebhookLog=require('./model/webhooklog.js');
const User = require('./model/user');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({
  origin: `http://localhost:5173`,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));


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

app.post('/login', async (req, res) => {
  console.log(req.body);
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    console.log(user);
    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    console.log('New user signed up:', username);
    res.status(201).json({ message: 'User created successfully' });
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