const mongoose = require("mongoose");

const GroupSchema = new mongoose.Schema({
  groupname: {
    type: String,
    required: [true, "Group name is required"],
    lowercase: true,
    trim: true,
    match: [
      /^[a-z0-9!@#$%^&?*+_-]+$/,
      "Group name can only contain lowercase letters, numbers, and !@#$%^&?*+_-"
    ]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    lowercase: true,
    trim: true,
    match: [
      /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
      "Please enter a valid lowercase email address"
    ]
  },
  mobile: {
    type: Number
  },
  profile: {
    type: String
  },
  avatarimage: {
    type: String
  }
});

const Group = mongoose.model("Group", GroupSchema);

module.exports = { Group, GroupSchema };