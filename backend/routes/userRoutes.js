
const express = require("express");
const router = express.Router();

const {
    authMiddleware,
    requireAdmin
} = require("../middleware/authMiddleware");

const userController = require("../controllers/userController");

// Admin-only user management
router.get("/", authMiddleware, requireAdmin, userController.getUsers);
router.put("/:user_id", authMiddleware, requireAdmin, userController.updateUser);
router.delete("/:id", authMiddleware, requireAdmin, userController.deleteUser);

module.exports = router;
