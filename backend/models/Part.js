const mongoose = require('mongoose');
// labels for the different parts 
const partSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true }, // what is the part
    description: { type: String, trim: true },  // what about the part
    price: { type: Number, required: true, min: 0 }, // how much is the part
    condition: {
      type: String,
      enum: ['New', 'Used', 'Refurbished'], // choose the condition
      default: 'Used',
    },
    make: { type: String, required: true }, // make for the car 
    model: { type: String, required: true }, // model for the car 
    year: { type: Number, required: true }, // year of the car 
    sellerName: { type: String, required: true }, // what name you want to be listed under
  },
  { timestamps: true }
);

module.exports = mongoose.model('Part', partSchema);
