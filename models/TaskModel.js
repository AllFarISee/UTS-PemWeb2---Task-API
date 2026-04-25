import pool from "../config/Database.js";

export const getAllTasksQuery = async () => {
  const result = await pool.query("SELECT * FROM tasks ORDER BY id ASC");
  return result.rows;
};

export const getTaskByIdQuery = async (id) => {
  const result = await pool.query(
    "SELECT * FROM tasks WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

export const createTaskQuery = async (title, description) => {
  const result = await pool.query(
    "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *",
    [title, description]
  );
  return result.rows[0];
};

export const updateTaskQuery = async (id, title, description, is_completed) => {
  const result = await pool.query(
    `UPDATE tasks 
     SET title=$1, description=$2, is_completed=$3 
     WHERE id=$4 RETURNING *`,
    [title, description, is_completed, id]
  );
  return result.rows[0];
};

export const deleteTaskQuery = async (id) => {
  await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
};