import {
  getAllTasksQuery,
  getTaskByIdQuery,
  createTaskQuery,
  updateTaskQuery,
  deleteTaskQuery
} from "../models/TaskModel.js";

export const getAllTasks = async (req, res) => {
  const tasks = await getAllTasksQuery();
  res.json(tasks);
};

export const getTaskById = async (req, res) => {
  const task = await getTaskByIdQuery(req.params.id);
  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }
  res.status(200).json({
    message: "Getting All Task Successed!",
    data: task
  });
};

export const createNewTask = async (req, res) => {
  const { title, description } = req.body;
  if (!title || title.trim() === "") {
    return res.status(400).json({
      message: "Title cannot be empty"
    });
  }
  const task = await createTaskQuery(title, description);
  res.status(201).json({
    message: "Created new Task Done...",
    data: task
  });
};

export const updateTaskById = async (req, res) => {
  const { title, description, is_completed } = req.body;

  const existing = await getTaskByIdQuery(req.params.id);

  if (!existing) {
    return res.status(404).json({
      message: "Task not found"
    });
  }
  const updated = await updateTaskQuery(
    req.params.id,
    title,
    description,
    is_completed
  );
  res.status(200).json({
    message: "Updating Data Done...",
    data: updated
  });
};

export const deleteTaskById = async (req, res) => {
  const existing = await getTaskByIdQuery(req.params.id);

  if (!existing) {
    return res.status(404).json({
      message: "Task not found"
    });
  }
  await deleteTaskQuery(req.params.id);
  res.json({
    message: "Task deleted successfully"
  });
};