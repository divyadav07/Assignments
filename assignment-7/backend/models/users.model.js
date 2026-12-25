
const db = require("../config/database");

async function getAllUsers() {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM users"
        );

        return rows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function getUserById(userId) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM users WHERE user_id = ?",
            [userId]
        );

        return rows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function getUserByEmail(email) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        return rows.length > 0 ? rows[0] : null;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT user_id FROM users WHERE email = ?",
            [email]
        );

        if (rows.length > 0) {
            console.log("Email already exists!");
            return null;
        }

        const [result] = await db.promise().execute(
            `INSERT INTO users
            (name, email, password, phone, designation, role)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [name, email, password, phone, designation, role]
        );

        return result.insertId;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const [result] = await db.promise().execute(
            `UPDATE users
             SET name = ?, phone = ?, designation = ?
             WHERE user_id = ?`,
            [name, phone, designation, userId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function updateUserStatus(userId, status) {
    try {
        if (!["ACTIVE", "INACTIVE"].includes(status)) {
            throw new Error("Invalid user status");
        }

        const [result] = await db.promise().execute(
            "UPDATE users SET status = ? WHERE user_id = ?",
            [status, userId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function deleteUser(userId) {
    try {
        const [result] = await db.promise().execute(
            "DELETE FROM users WHERE user_id = ?",
            [userId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};
