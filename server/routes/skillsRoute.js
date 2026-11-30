const router = require("express").Router();
const {
  getSkills,
  getSkillById,
  addSkill,
  updateSkill,
  deleteSkill,
} = require("../controllers/skillsCtrl");

// Get all skill categories
router.get("/skills", getSkills);

// Add a new skill category
router.post("/skills", addSkill);

// Get a specific skill category by id
router.get("/skills/:id", getSkillById);

// Update a specific skill category by id
router.put("/skills/:id", updateSkill);

// Delete a specific skill category by id
router.delete("/skills/:id", deleteSkill);

module.exports = router;
