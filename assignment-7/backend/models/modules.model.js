
const db = require("../config/database");

async function getAllModules() {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM modules"
        );

        return rows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function getModuleById(moduleId) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM modules WHERE module_id = ?",
            [moduleId]
        );

        return rows.length > 0 ? rows[0] : null;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function getModulesByCourse(courseId) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM modules WHERE course_id = ?",
            [courseId]
        );

        return rows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const [result] = await db.promise().execute(
            `INSERT INTO modules
            (course_id, module_name, description, planned_hours)
            VALUES (?, ?, ?, ?)`,
            [courseId, moduleName, description, plannedHours]
        );

        return result.insertId;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const [result] = await db.promise().execute(
            `UPDATE modules
             SET module_name = ?,
                 description = ?,
                 planned_hours = ?
             WHERE module_id = ?`,
            [moduleName, description, plannedHours, moduleId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const [result] = await db.promise().execute(
            "UPDATE modules SET status = ? WHERE module_id = ?",
            [status, moduleId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function deleteModule(moduleId) {
    try {
        const [result] = await db.promise().execute(
            "DELETE FROM modules WHERE module_id = ?",
            [moduleId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
