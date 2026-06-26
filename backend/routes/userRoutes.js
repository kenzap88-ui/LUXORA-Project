const express = require("express");
const router = express.Router();
const {protect} = require("../middleware/authMiddleware")

const {
  registerUser,
  loginUser,
  getAllUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", getAllUsers);
router.patch("/:id", updateUser);
router.delete("/:id", deleteUser);

router.get("/test", protect, (req, res) => {
    res.json({
        message: "Authentication successful",
        user: req.user,
    });
})

module.exports = router;
