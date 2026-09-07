import {
  createProjectService,
  getProjectsService,
} from "../services/project.service.js";
export const createProject = async (req, res) => {
  try {
    const result = await createProjectService(req.body, req.user._id);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProjects = async (req, res) => {
  try {
    const result = await getProjectsService(req.user._id);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
