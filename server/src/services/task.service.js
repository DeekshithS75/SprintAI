import Task from "../models/task.model.js";
import Project from "../models/project.model.js";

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
