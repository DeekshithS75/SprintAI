import {
  createTaskService,
  getTasksService,
} from "../services/task.service.js";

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
