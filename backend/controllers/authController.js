const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    db.query(
        "SELECT user_id, name, email, password, role FROM users WHERE email = ?",
        [email],
        async (err, rows) => {
            if (err) {
                return res.status(500).json({
                    message: "Database error"
                });
            }

            if (rows.length === 0) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            const user = rows[0];
            let validPassword = false;
            const isBcryptHash = /^\$2[aby]\$/.test(user.password);

            try {
                if (isBcryptHash) {
                    validPassword = await bcrypt.compare(password, user.password);
                } else {
                    validPassword = password === user.password;

                    if (validPassword) {
                        const hashedPassword = await bcrypt.hash(password, 10);

                        db.query(
                            "UPDATE users SET password = ? WHERE user_id = ?",
                            [hashedPassword, user.user_id],
                            (updateErr) => {
                                if (updateErr) {
                                    console.error("Password upgrade failed:", updateErr.message);
                                }
                            }
                        );
                    }
                }
            } catch (error) {
                return res.status(500).json({
                    message: "Password verification failed"
                });
            }

            if (!validPassword) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            const token = jwt.sign(
                {
                    user_id: user.user_id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                { expiresIn: "8h" }
            );

            return res.json({
                message: "Login successful",
                token,
                user: {
                    user_id: user.user_id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        }
    );
};
