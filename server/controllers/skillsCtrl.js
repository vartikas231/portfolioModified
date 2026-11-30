const skillSchema = require("../middlewares/models/skillModel");

// Get all skill categories
exports.getSkills = async (req, res) => {
  try {
    const skills = await skillSchema.find();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ msg: `Server issue: ${error.message}` });
  }
};

// Add a new skill category
exports.addSkill = async (req, res) => {
  const { category, skills } = req.body;

  try {
    const newSkill = new skillSchema({ category, skills });
    await newSkill.save();
    res.json(newSkill);
  } catch (error) {
    res.status(500).json({ msg: `Server problem: ${error.message}` });
  }
};

// Get a specific skill category by ID
exports.getSkillById = async (req, res) => {
  try {
    const skill = await skillSchema.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ msg: "Skill category not found" });
    }
    res.json(skill);
  } catch (error) {
    res.status(500).json({ msg: `Server issue: ${error.message}` });
  }
};

// Update a specific skill category
exports.updateSkill = async (req, res) => {
  const { category, skills } = req.body;
  try {
    const updatedSkill = await skillSchema.findByIdAndUpdate(
      req.params.id,
      { category, skills },
      { new: true }
    );

    if (!updatedSkill) {
      return res.status(404).json({ msg: "Skill category not found" });
    }

    res.json({ msg: "Skill category updated", skill: updatedSkill });
  } catch (error) {
    res.status(500).json({ msg: `Server issue: ${error.message}` });
  }
};

// Delete a specific skill category
exports.deleteSkill = async (req, res) => {
  try {
    const deletedSkill = await skillSchema.findByIdAndDelete(req.params.id);

    if (!deletedSkill) {
      return res.status(404).json({ msg: "Skill category not found" });
    }

    res.json({ msg: "Skill category deleted" });
  } catch (error) {
    res.status(500).json({ msg: `Server issue: ${error.message}` });
  }
};
