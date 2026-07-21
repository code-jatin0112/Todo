import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";

const router = express.Router();

router.use(protect);

router.route("/")
.post(createTodo)
.get(getTodos);

router.route("/:id")
.get(getTodoById)
.put(updateTodo)
.delete(deleteTodo);

export default router;