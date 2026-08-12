const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true
  },
  password: { 
    type: String, 
    required: true 
  },
  // Array of references linking to the Temple collection
  savedTemples: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Temple' 
  }],
  role: {
    type: String,
    enum: ['user', 'admin'], // Admins can manage content creation and approvals
    default: 'user'
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('User', userSchema);