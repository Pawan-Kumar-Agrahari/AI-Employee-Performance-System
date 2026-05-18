const mongoose = require('mongoose');

const employeeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    department: {
      type: String,
      required: [true, 'Please add a department'],
      enum: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Design', 'Product', 'Development'],
    },
    skills: {
      type: [String],
      required: [true, 'Please add at least one skill'],
    },
    performanceScore: {
      type: Number,
      required: [true, 'Please add a performance score'],
      min: [0, 'Score cannot be less than 0'],
      max: [100, 'Score cannot be more than 100'],
    },
    experience: {
      type: Number,
      required: [true, 'Please add years of experience'],
      min: [0, 'Experience cannot be negative'],
    },
    lastAIEvaluation: {
      promotionRecommendation: String,
      trainingSuggestions: [String],
      employeeRanking: String,
      feedback: String,
      evaluatedAt: Date
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Employee', employeeSchema);
