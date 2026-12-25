const moduleModel = require("./backend/models/modules.model");
const db = require("./backend/config/database");

async function testModules() {
    let moduleId;

    try {
        console.log("All modules:", await moduleModel.getAllModules());

        console.log("Module with ID 1:", await moduleModel.getModuleById(1));

        console.log(
            "Modules for course ID 2:",
            await moduleModel.getModulesByCourse(2)
        );

        moduleId = await moduleModel.createModule(
            2,
            "React Basics Test " + Date.now(),
            "Introduction to React components, JSX and props",
            20
        );
        console.log("Created module ID:", moduleId);

        await moduleModel.updateModule(
            moduleId,
            "Advanced React Test",
            "Advanced React components, hooks and routing",
            25
        );

        await moduleModel.updateModuleStatus(moduleId, "IN_PROGRESS");

        console.log("Updated module:", await moduleModel.getModuleById(moduleId));

        await moduleModel.deleteModule(moduleId);
        console.log("Test module deleted successfully.");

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

testModules();
