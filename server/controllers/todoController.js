import Todo from "../models/Todo.js";
import Activity from "../models/Activity.js";

// ===========================
// Create Task
// ===========================
export const createTodo = async (req, res) => {
  try {
    const { task, startTime, endTime } = req.body;

    if (!task || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const todo = await Todo.create({
      task,
      startTime,
      endTime,
      user: req.user._id,
    });

    await Activity.create({
      task: todo.task,
      startTime: todo.startTime,
      endTime: todo.endTime,
      action: "Created",
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Task Added Successfully",
      data: todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Get All Tasks
// ===========================
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({
      user: req.user._id,
    });

    todos.sort((a, b) => {
      return a.startTime.localeCompare(b.startTime);
    });

    res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Get Single Task
// ===========================
export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Update Task
// ===========================
export const updateTodo = async (req, res) => {
  try {
    const { task, startTime, endTime } = req.body;

    const todo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      {
        task,
        startTime,
        endTime,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await Activity.create({
      task: todo.task,
      startTime: todo.startTime,
      endTime: todo.endTime,
      action: "Updated",
      user: req.user._id,
    });

    res.status(200).json({
      success: true,
      message: "Task Updated Successfully",
      data: todo,
    });

      } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Delete Task
// ===========================
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await Activity.create({
      task: todo.task,
      startTime: todo.startTime,
      endTime: todo.endTime,
      action: "Deleted",
      user: req.user._id,
    });

    await Todo.findByIdAndDelete(todo._id);

    res.status(200).json({
      success: true,
      message: "Task Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};