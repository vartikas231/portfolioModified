const layoutSchema = require("../middlewares/models/layoutModel");

const DEFAULT_ORDER = ["about", "skills", "education", "experience", "projects", "contact"];

// Get the saved section order, creating a default one if none exists yet
exports.getLayout = async (req, res) => {
  try {
    let layout = await layoutSchema.findOne();
    if (!layout) {
      layout = await layoutSchema.create({ order: DEFAULT_ORDER });
    }
    res.json(layout);
  } catch (error) {
    res.status(500).json({ msg: `Server issue: ${error.message}` });
  }
};

// Update the section order
exports.updateLayout = async (req, res) => {
  const { order } = req.body;
  try {
    let layout = await layoutSchema.findOne();
    if (!layout) {
      layout = await layoutSchema.create({ order });
    } else {
      layout.order = order;
      await layout.save();
    }
    res.json({ msg: "Layout updated", layout });
  } catch (error) {
    res.status(500).json({ msg: `Server issue: ${error.message}` });
  }
};
