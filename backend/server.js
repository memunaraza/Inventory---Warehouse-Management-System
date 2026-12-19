import "dotenv/config";
import app from "./src/app.js";
import connectDatabase from "./src/config/database.js";

const port = Number(process.env.PORT || 5000);

try {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Inventory API listening on port ${port}`);
  });
} catch (error) {
  if (error?.name === "MongooseServerSelectionError") {
    console.error(
      "Unable to connect to MongoDB. Verify MONGODB_URI and that this machine or deployment IP is allowed by MongoDB Atlas."
    );
  } else {
    console.error("Unable to start the Inventory API:", error);
  }
  process.exitCode = 1;
}
