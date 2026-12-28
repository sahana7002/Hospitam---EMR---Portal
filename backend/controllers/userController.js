
const db = require("../config/db");

// GET all users
exports.getUsers = (req, res) => {
    const sql = `
        SELECT user_id, name AS full_name, email, role AS role_name
        FROM users
        ORDER BY user_id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Failed to fetch users" });
        }

        res.status(200).json(results);
    });
};

// UPDATE user
exports.updateUser = (req, res) => {
    const { user_id } = req.params;
    const { full_name, email, role_name } = req.body;

    if (!full_name || !email || !role_name) {
        return res.status(400).json({
            message: "Name, email and role are required"
        });
    }

    const sql = `
        UPDATE users
        SET name = ?, email = ?, role = ?
        WHERE user_id = ?
    `;

    db.query(sql, [full_name, email, role_name, user_id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Failed to update user" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User updated successfully" });
    });
};

// DELETE user
exports.deleteUser = (req, res) => {
    const { id } = req.params;

    if (Number(id) === Number(req.user.user_id)) {
        return res.status(400).json({
            message: "You cannot delete your own account"
        });
    }

    db.query("DELETE FROM users WHERE user_id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Failed to delete user" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
    });
};
