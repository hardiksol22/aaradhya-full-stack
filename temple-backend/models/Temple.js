const mongoose = require('mongoose');

const timingSchema = new mongoose.Schema({
  event: { type: String, required: true }, 
  time: { type: String, required: true }   
}, { _id: false });

const templeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true },
  state: { type: String, required: true, index: true },
  city: { type: String, required: true, index: true },
  deity: { type: String, required: true },
  category: { type: String, index: true }, // 👈 NAYA FIELD YAHAN ADD HUA HAI
  history: { type: String, required: true },
  imageUrl: { type: String, required: true }, 
  timings: [timingSchema],
  festivals: [{ type: String }],
  guidelines: [{ type: String }],
  facilities: [{ type: String }],
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } 
  }
}, { timestamps: true });

templeSchema.index({ location: '2dsphere' });
module.exports = mongoose.model('Temple', templeSchema);