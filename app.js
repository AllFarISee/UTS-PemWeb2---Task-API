import express from "express";
import dotenv from "dotenv";
import { logger } from "./middleware/logger.js";
import taskRoutes from "./routes/taskRoutes.js";
import pool from "./config/Database.js";

pool.connect()
  .then(() => console.log("DB Connected"))
  .catch(err => console.error(err));

const app = express();
dotenv.config()

app.use(express.json());
app.use(logger);

app.use(taskRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});