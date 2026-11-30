const aboutSchema = require("../middlewares/models/aboutModel");

// ...........get about user.............
exports.getAbout = async (req, res) => {
  try {
    const about = await aboutSchema.find();
    res.json(about);
  } catch (error) {
    res.status(500).json({ msg: `server issue` });
  }
};

// ...........add about user.............
exports.addAbout = async (req, res) => {
  const { about } = req.body;

  // first way
  try {
    const newAbout = new aboutSchema({
      about: req.body.about,
    });

    await newAbout.save();
    res.json(newAbout);
  } catch (error) {
    res.status(500).json({ msg: `server problem` });
  }
};

// ...........get about specific user.............
exports.getAboutId = async (req, res) => {
  // one way

  try {
    const about = await aboutSchema.findById(req.params.id);
    res.json(about);
  } catch (error) {
    res.status(500).json({ msg: `server issue` });
  }
}

// ...........update about specific user.............
exports.updateAbout = async (req, res) => {
  const { about } = req.body;
  try {
    const updatedAbout = await aboutSchema.findByIdAndUpdate(
      req.params.id,
      { about },
      { new: true }
    );
    res.json({ msg: "item updated", data: updatedAbout });
  } catch (error) {
    res.status(500).json({ msg: `server issue` });
  }
};

// ...........delete specific user.............
exports.delAbout = async (req, res) => {
  try {
    await aboutSchema.findByIdAndDelete(req.params.id);
    res.json({ msg: "Item deleted" });
  } catch (error) {
    res.status(500).json({ msg: `server issue` });
  }
};
