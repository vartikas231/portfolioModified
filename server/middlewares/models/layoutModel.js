const mongoose = require("mongoose");

const layoutSchema = new mongoose.Schema({
  order: {
    type: [String],
    default: ["about", "skills", "education", "experience", "projects", "contact"],
  },
  theme: {
    type: String,
    enum: ["dark", "light"],
    default: "dark",
  },
});

module.exports = mongoose.model("layout", layoutSchema);
