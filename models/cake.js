const mongoose = require('mongoose')

const cakeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  inStock: Boolean,
})
//create model
const Cake = mongoose.model('Cake', cakeSchema)
module.exports = Cake
