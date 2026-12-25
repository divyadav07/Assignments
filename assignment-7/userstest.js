const userModel = require("./backend/models/users.model");
const db = require("./backend/config/database");

async function testUsers() {
    let userId;

    try {
        console.log("All users:", await userModel.getAllUsers());

        console.log("User with ID 2:", await userModel.getUserById(2));

        console.log(
            "User with email:",
            await userModel.getUserByEmail("rahul@sunbeam.com")
        );

        const email = "test" + Date.now() + "@gmail.com";

        userId = await userModel.createUser(
            "Test User",
            email,
            "test123",
            "9876543215",
            "Developer",
            "STAFF"
        );
        console.log("Created user ID:", userId);

        await userModel.updateUser(
            userId,
            "Updated Test User",
            "9876543216",
            "Senior Developer"
        );

        await userModel.updateUserStatus(userId, "INACTIVE");

        console.log("Updated user:", await userModel.getUserById(userId));

        await userModel.deleteUser(userId);
        console.log("Test user deleted successfully.");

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

testUsers();
