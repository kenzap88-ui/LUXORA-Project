const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMzYzNGMzYThhOTJjZGI4MWYzNzNmMCIsImlhdCI6MTc4MTk0MDY0NSwiZXhwIjoxNzgyNTQ1NDQ1fQ.7ME9HhaayDlqhk7mfARUQ3-55q5FX-ZhW4o2jORoG4c
