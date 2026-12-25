const courseModel = require("./backend/models/courses.model");
const db = require("./backend/config/database");

async function testCourses() {
    let courseId;

    try {
        console.log("All courses:", await courseModel.getAllCourses());

        console.log("Course with ID 1:", await courseModel.getCourseById(1));

        courseId = await courseModel.createCourse(
            "Data Science Test " + Date.now(),
            "Python and Data Science Fundamentals",
            "2027-01-15",
            "2027-04-15",
            180
        );
        console.log("Created course ID:", courseId);

        await courseModel.updateCourse(
            courseId,
            "Advanced Data Science Test",
            "Advanced Python and Data Science",
            "2027-01-15",
            "2027-04-20",
            200
        );
        console.log("Updated course:", await courseModel.getCourseById(courseId));

        await courseModel.updateCourseStatus(courseId, "ONGOING");

        console.log(
            "Ongoing courses:",
            await courseModel.getCoursesByStatus("ONGOING")
        );

        await courseModel.deleteCourse(courseId);
        console.log("Test course deleted successfully.");

    } catch (err) {
        console.log("Error:", err.message);
    } finally {
        try {
            await db.promise().end();
            console.log("Database connection closed.");
        } catch (err) {
            console.log("Error closing database:", err.message);
        }
    }
}

testCourses();
