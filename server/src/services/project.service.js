import Project from "../models/project.model.js";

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

export const updateProjectValidation = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Project name cannot be empty"),

  body("description").optional().trim(),

  body("status")
    .optional()
    .isIn(["PLANNING", "ACTIVE", "COMPLETED"])
    .withMessage("Invalid project status"),
];
