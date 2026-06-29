//1. Import
import express from "express";

// 1.1. Import controller
import {
  getTasks,
  createTasks,
  updateTasks,
  deleteTasks,
} from "../controllers/tasksControllers.js";

//2. Initialize router
const router = express.Router();

//Routes
router.get("/", getTasks);

router.post("/", createTasks);

router.put("/:id", updateTasks);
router.delete("/:id", deleteTasks);

export default router;
