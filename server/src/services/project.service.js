import Project from "../models/project.model.js";
import Task from "../models/task.model.js";

const buildUpdateData = (data, fields) =>
  fields.reduce((updateData, field) => {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }

    return updateData;
  }, {});

export const createProjectService = async (projectData, userId) => {
  const { name, description, status } = projectData;

  const project = await Project.create({
    name,
    description,
    status,
    owner: userId,
  });

  return {
    success: true,
    statusCode: 201,
    message: "Project created successfully",
    project,
  };
};

export const getProjectsService = async (userId) => {
  const projects = await Project.find({
    owner: userId,
  }).sort({ createdAt: -1 });

  return {
    success: true,
    statusCode: 200,
    projects,
  };
};

export const getProjectService = async (projectId, userId) => {
  const project = await Project.findOne({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return {
    success: true,
    statusCode: 200,
    project,
  };
};

export const updateProjectService = async (projectId, userId, projectData) => {
  const updateData = buildUpdateData(projectData, [
    "name",
    "description",
    "status",
  ]);

  const project = await Project.findOneAndUpdate(
    {
      _id: projectId,
      owner: userId,
    },
    updateData,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!project) {
    throw new Error("Project not found");
  }

  await Task.deleteMany({
    project: projectId,
    owner: userId,
  });

  return {
    success: true,
    statusCode: 200,
    message: "Project updated successfully",
    project,
  };
};

export const deleteProjectService = async (projectId, userId) => {
  const project = await Project.findOneAndDelete({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return {
    success: true,
    statusCode: 200,
    message: "Project deleted successfully",
  };
};
