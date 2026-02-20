// routes/authRoutes.js
const express = require("express");
const { signup, login ,getAllUsers } = require("../controllers/signup");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

router.post("/signup", signup);
router.post("/login", login);
router.get("/getUsers",getAllUsers)

module.exports = router;