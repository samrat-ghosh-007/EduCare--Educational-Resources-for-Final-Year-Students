const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  postName: {
    type: String,
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  statusHistory: [
    {
      status: {
        type: String,
        enum: ["applied", "reached", "interview", "selected", "not_selected"],
        required: true
      },
      date: {
        type: Date,
        required: true
      }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);
