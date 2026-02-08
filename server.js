const { app } = require("./src/app.js");
const { getNasaData } = require("./src/axios.js");
const config = require("./src/config");
const { connectDB } = require("./db/db.js");

const PORT = config.PORT;
connectDB();
// Start server
const server = app.listen(PORT, async () => {
    console.log("\n====================================");
    console.log(`✓ Server running at http://localhost:${PORT}`);
    console.log("====================================");
    console.log("📡 Fetching NASA asteroid data...");
    try {
        await getNasaData();
        console.log("✓ NASA data loaded successfully");
    } catch (err) {
        console.error("⚠ Initial NASA fetch failed:", err?.message || err);
    }
    console.log("\n📍 Available Endpoints:");
    console.log("  GET  /api/data              - Get all asteroids");
    console.log("  GET  /api/data/:name        - Get asteroid by name");
    console.log("  GET  /api/fetch             - Fetch fresh NASA data");
    console.log("  GET  /api/wishlist          - Get wishlist");
    console.log("  POST /api/wishlist          - Add to wishlist");
    console.log("  DELETE /api/wishlist/:name  - Remove from wishlist");
    console.log("  GET  /api/alerts            - Get close-approach alerts");
    console.log("====================================\n");
});


process.on("SIGTERM", () => {
    console.log("\n⏹ SIGTERM received. Closing server gracefully...");
    server.close(() => {
        console.log("✓ Server closed");
        process.exit(0);
    });
});

process.on("SIGINT", () => {
    console.log("\n⏹ SIGINT received. Closing server gracefully...");
    server.close(() => {
        console.log("✓ Server closed");
        process.exit(0);
    });
});

process.on("uncaughtException", (err) => {
    console.error(" Uncaught Exception:", err);
    process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
    console.error(" Unhandled Rejection at:", promise, "reason:", reason);
    process.exit(1);
});