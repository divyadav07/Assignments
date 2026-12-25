
const db = require("../config/database");

async function getAllCourses() {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM courses"
        );

        return rows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function getCourseById(courseId) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM courses WHERE course_id = ?",
            [courseId]
        );

        return rows.length > 0 ? rows[0] : null;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.promise().execute(
            `INSERT INTO courses
            (course_name, description, start_date, end_date, total_planned_hours)
            VALUES (?, ?, ?, ?, ?)`,
            [courseName, description, startDate, endDate, totalPlannedHours]
        );

        return result.insertId;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.promise().execute(
            `UPDATE courses
             SET course_name = ?,
                 description = ?,
                 start_date = ?,
                 end_date = ?,
                 total_planned_hours = ?
             WHERE course_id = ?`,
            [courseName, description, startDate, endDate, totalPlannedHours, courseId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const [result] = await db.promise().execute(
            "UPDATE courses SET status = ? WHERE course_id = ?",
            [status, courseId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function deleteCourse(courseId) {
    try {
        const [result] = await db.promise().execute(
            "DELETE FROM courses WHERE course_id = ?",
            [courseId]
        );

        return result.affectedRows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

async function getCoursesByStatus(status) {
    try {
        const [rows] = await db.promise().execute(
            "SELECT * FROM courses WHERE status = ?",
            [status]
        );

        return rows;

    } catch (err) {
        console.log("Error!", err.message);
        throw err;
    }
}

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
