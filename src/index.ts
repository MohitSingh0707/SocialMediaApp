import app from "./app";
import dotenv from "dotenv";
import connectToDB from "./config/db";

dotenv.config({
  path: "./.env",
});

const port = process.env.PORT || 5001;

connectToDB()
  .then(() => {
    const server = app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
    server.on("error", (error) => {
      console.error("Server error: ", error);
      process.exit(1);
    });
  })
  .catch((error) => {
    console.error("Database connection failed: ", error);
    process.exit(1);
  });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
