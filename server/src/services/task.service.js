import Task from "../models/task.model.js";
import Project from "../models/project.model.js";

// CREATE
export const createTaskService = async (projectId, userId, taskData) => {
  const { title, description, status, priority } = taskData;

  const project = await Project.findOne({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    project: projectId,
    owner: userId,
  });

  return {
    success: true,
    statusCode: 201,
    message: "Task created successfully",
    task,
  };
};

// READ ALL
export const getTasksService = async (projectId, userId) => {
  const project = await Project.findOne({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const tasks = await Task.find({
    project: projectId,
    owner: userId,
  }).sort({ createdAt: -1 });

  return {
    success: true,
    statusCode: 200,
    tasks,
  };
};

// READ ONE
export const getTaskService = async (taskId, userId) => {
  const task = await Task.findOne({
    _id: taskId,
    owner: userId,
  });

  if (!task) {
    throw new Error("Task not found");
  }

  return {
    success: true,
    statusCode: 200,
    task,
  };
};

// UPDATE
export const updateTaskService = async (taskId, userId, taskData) => {
  const { title, description, status, priority } = taskData;

  const task = await Task.findOneAndUpdate(
    {
      _id: taskId,
      owner: userId,
    },
    {
      title,
      description,
      status,
      priority,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!task) {
    throw new Error("Task not found");
  }

  return {
    success: true,
    statusCode: 200,
    message: "Task updated successfully",
    task,
  };
};

// DELETE
export const deleteTaskService = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({
    _id: taskId,
    owner: userId,
  });

  if (!task) {
    throw new Error("Task not found");
  }

  return {
    success: true,
    statusCode: 200,
    message: "Task deleted successfully",
  };
};
