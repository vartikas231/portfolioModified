const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
  },
  skills: {
    type: [String],
    default: [],
  },
});

module.exports = mongoose.model("skill", skillSchema);
