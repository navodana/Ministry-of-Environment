const mongoose = require('mongoose');

const districtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  provinceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Province',
    required: true
  },
  completedProjects: {
    type: Number,
    default: 0
  },
  upcomingProjects: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

districtSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('District', districtSchema);
