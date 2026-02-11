const express = require("express");
const Application = require("../models/Application");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();



router.post("/", authMiddleware, async (req, res) => {
  try {
    const { postName, companyName, status, date } = req.body;

    const application = await Application.create({
      user: req.user.id,
      postName,
      companyName,
      statusHistory: [
        {
          status,
          date
        }
      ]
    });

    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.patch("/:id/status", authMiddleware, async (req, res) => {
  try {
    const { status, date } = req.body;

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.statusHistory.push({ status, date });

    await application.save();

    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.get("/", authMiddleware, async (req, res) => {
  const applications = await Application.find({ user: req.user.id });
  res.json(applications);
});

module.exports = router;
