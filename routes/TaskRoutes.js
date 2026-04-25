import express from "express";
import {
  getAllTasks,
  getTaskById,
  createNewTask,
  updateTaskById,
  deleteTaskById
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/tasks", getAllTasks);
router.get("/tasks/:id", getTaskById);
router.post("/tasks", createNewTask);
router.put("/tasks/:id", updateTaskById);
router.delete("/tasks/:id", deleteTaskById);

export default router;