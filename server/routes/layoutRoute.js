const router = require("express").Router();
const { getLayout, updateLayout } = require("../controllers/layoutCtrl");

// Get the saved section order
router.get("/layout", getLayout);

// Update the section order
router.put("/layout", updateLayout);

module.exports = router;
