import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  level: {
    type: String,
    enum: ['basic', 'intermediate', 'advanced'],
    required: true
  }
}, { _id: false });

const candidateSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: false,
    trim: true,
    default: ''
  },
  gender: {
    type: String,
    required: false,
    default: ''
  },
  birthDate: {
    type: Date,
    required: false
  },
  education: {
    type: String,
    required: false,
    default: ''
  },
  experience: {
    type: String,
    required: false,
    default: ''
  },
  skills: [skillSchema],
  summary: {
    type: String,
    required: false,
    default: ''
  },
  applications: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Candidate', candidateSchema);