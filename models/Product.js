const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String // This can be a URL string
});

module.exports = mongoose.model('Product', productSchema);
