import mongoose from "mongoose";

const jobPostSummarySchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobPost',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  deadline: {
    type: Date,
    required: true
  }
}, { _id: false });

const employerSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    trim: true
  },
  field: {
    type: String,
    required: false,
    trim: true,
    default: ''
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
  address: {
    type: String,
    required: false,
    trim: true,
    default: ''
  },
  description: {
    type: String,
    required: false,
    default: ''
  },
  website: {
    type: String,
    trim: true,
    default: ''
  },
  jobPosts: [jobPostSummarySchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Employer', employerSchema);