import {
  createTaskService,
  getTasksService,
  getTaskService,
  updateTaskService,
  deleteTaskService,
} from "../services/task.service.js";

// CREATE
export const createTask = async (req, res) => {
  try {
    const result = await createTaskService(
      req.params.projectId,
      req.user._id,
      req.body,
    );

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// READ ALL
export const getTasks = async (req, res) => {
  try {
    const result = await getTasksService(req.params.projectId, req.user._id);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// READ ONE
export const getTask = async (req, res) => {
  try {
    const result = await getTaskService(req.params.id, req.user._id);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE
export const updateTask = async (req, res) => {
  try {
    const result = await updateTaskService(
      req.params.id,
      req.user._id,
      req.body,
    );

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
export const deleteTask = async (req, res) => {
  try {
    const result = await deleteTaskService(req.params.id, req.user._id);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
