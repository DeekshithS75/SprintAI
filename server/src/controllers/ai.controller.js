import Project from "../models/project.model.js";
import { generateProjectTasks } from "../services/ai.service.js";

export const generateTasksController = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findOne({
      _id: projectId,
      owner: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    if (!project.description) {
      return res.status(400).json({
        success: false,
        message: "Project description is required for AI task generation",
      });
    }

    const result = await generateProjectTasks(
      project.name,
      project.description,
    );

    return res.status(200).json({
      success: true,
      tasks: result.tasks,
    });
  } catch (error) {
    console.error("AI task generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI tasks",
    });
  }
};
