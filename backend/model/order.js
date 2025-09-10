const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  school_id: String,
  amount: Number,
  status: String
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
