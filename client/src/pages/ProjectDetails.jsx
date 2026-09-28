import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import CreateTask from "../components/CreateTask";
import EditProject from "../components/EditProject";
import EditTask from "../components/EditTask";
import getErrorMessage from "../utils/getErrorMessage";
import { generateAITasks } from "../services/api";

function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showEditProject, setShowEditProject] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState("");
  const [deletingProject, setDeletingProject] = useState(false);
  const [aiTasks, setAiTasks] = useState([]);
  const [showAITasks, setShowAITasks] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [selectedAITasks, setSelectedAITasks] = useState([]);
  const [addingAITasks, setAddingAITasks] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProjectData = async () => {
      try {
        const [projectResponse, tasksResponse] = await Promise.all([
          api.get(`/projects/${projectId}`),
          api.get(`/projects/${projectId}/tasks`),
        ]);

        if (isMounted) {
          setProject(projectResponse.data.project);
          setTasks(tasksResponse.data.tasks);
          setError("");
        }
      } catch (error) {
        if (isMounted) {
          setError(getErrorMessage(error, "Failed to load project"));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjectData();

    return () => {
      isMounted = false;
    };
  }, [projectId]);

  const replaceTask = (updatedTask) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task._id === updatedTask._id ? updatedTask : task,
      ),
    );
  };

  const handleTaskQuickUpdate = async (task, updates) => {
    setActionError("");

    try {
      const response = await api.patch(`/tasks/${task._id}`, updates);
      replaceTask(response.data.task);
    } catch (error) {
      setActionError(getErrorMessage(error, "Failed to update task"));
    }
  };

  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"?`);

    if (!confirmed) {
      return;
    }

    setActionError("");
    setDeletingTaskId(task._id);

    try {
      await api.delete(`/tasks/${task._id}`);
      setTasks((currentTasks) =>
        currentTasks.filter((currentTask) => currentTask._id !== task._id),
      );
    } catch (error) {
      setActionError(getErrorMessage(error, "Failed to delete task"));
    } finally {
      setDeletingTaskId("");
    }
  };

  const handleDeleteProject = async () => {
    const confirmed = window.confirm(
      `Delete "${project.name}" and all of its tasks?`,
    );

    if (!confirmed) {
      return;
    }

    setActionError("");
    setDeletingProject(true);

    try {
      await api.delete(`/projects/${projectId}`);
      navigate("/dashboard");
    } catch (error) {
      setActionError(getErrorMessage(error, "Failed to delete project"));
      setDeletingProject(false);
    }
  };

  const handleGenerateAITasks = async () => {
    setActionError("");

    try {
      setAiLoading(true);

      const data = await generateAITasks(projectId);

      setAiTasks(data.tasks || []);
      setSelectedAITasks(data.tasks || []);
      setShowAITasks(true);
    } catch (error) {
      setActionError(getErrorMessage(error, "Failed to generate AI tasks"));
    } finally {
      setAiLoading(false);
    }
  };

  const handleToggleAITask = (task) => {
    setSelectedAITasks((currentTasks) => {
      const exists = currentTasks.some(
        (selectedTask) => selectedTask.title === task.title,
      );

      if (exists) {
        return currentTasks.filter(
          (selectedTask) => selectedTask.title !== task.title,
        );
      }

      return [...currentTasks, task];
    });
  };

  const handleToggleAllAITasks = () => {
    if (selectedAITasks.length === aiTasks.length) {
      setSelectedAITasks([]);
      return;
    }

    setSelectedAITasks(aiTasks);
  };

  const handleAddSelectedAITasks = async () => {
    if (selectedAITasks.length === 0) {
      setActionError("Select at least one AI task");
      return;
    }

    setActionError("");
    setAddingAITasks(true);

    try {
      const createdTasks = [];

      for (const task of selectedAITasks) {
        const response = await api.post(`/projects/${projectId}/tasks`, {
          title: task.title,
          description: task.description,
          priority: task.priority,
        });

        createdTasks.push(response.data.task);
      }

      setTasks((currentTasks) => [...createdTasks, ...currentTasks]);

      setAiTasks([]);
      setSelectedAITasks([]);
      setShowAITasks(false);
    } catch (error) {
      setActionError(getErrorMessage(error, "Failed to add AI tasks"));
    } finally {
      setAddingAITasks(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 p-8 text-gray-400">
        Loading project...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 p-8 text-red-400">{error}</div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="border-b border-gray-800 px-8 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-gray-400 hover:text-white"
          >
            ← Dashboard
          </button>

          <h1 className="text-2xl font-bold">SprintAI</h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-8 py-10">
        <div className="rounded-lg border border-gray-800 bg-gray-900 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-3xl font-bold">{project.name}</h2>

              <p className="mt-3 max-w-2xl text-gray-400">
                {project.description || "No description"}
              </p>
            </div>

            <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              {project.status}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setShowEditProject(true)}
              className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-gray-200 hover:bg-gray-700"
            >
              Edit Project
            </button>

            <button
              onClick={handleDeleteProject}
              disabled={deletingProject}
              className="rounded-lg bg-red-600/20 px-4 py-2 text-sm font-medium text-red-300 hover:bg-red-600/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {deletingProject ? "Deleting..." : "Delete Project"}
            </button>
          </div>
        </div>

        <div className="mt-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Tasks</h2>

              <p className="mt-1 text-gray-400">
                Tasks belonging to this project
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleGenerateAITasks}
                disabled={aiLoading}
                className="rounded-lg bg-purple-600 px-5 py-3 font-semibold transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {aiLoading ? "Generating..." : "✨ Generate Tasks with AI"}
              </button>

              <button
                onClick={() => setShowCreateTask(true)}
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
              >
                + New Task
              </button>
            </div>
          </div>

          {actionError && (
            <p className="mt-6 rounded-lg bg-red-500/10 p-4 text-red-400">
              {actionError}
            </p>
          )}

          {showAITasks && (
            <div className="mt-6 rounded-2xl border border-purple-500/30 bg-gray-900 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold">✨ AI Suggested Tasks</h2>

                  <p className="mt-1 text-sm text-gray-400">
                    Review the suggestions and select the tasks you want to add.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setShowAITasks(false);
                    setSelectedAITasks([]);
                  }}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={handleToggleAllAITasks}
                  className="text-sm font-medium text-purple-400 hover:text-purple-300"
                >
                  {selectedAITasks.length === aiTasks.length
                    ? "Deselect All"
                    : "Select All"}
                </button>

                <span className="text-sm text-gray-400">
                  {selectedAITasks.length} of {aiTasks.length} selected
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {aiTasks.map((task, index) => {
                  const isSelected = selectedAITasks.some(
                    (selectedTask) => selectedTask.title === task.title,
                  );

                  return (
                    <div
                      key={`${task.title}-${index}`}
                      className={`rounded-xl border p-4 transition ${
                        isSelected
                          ? "border-purple-500/50 bg-purple-500/5"
                          : "border-gray-800 bg-gray-950"
                      }`}
                    >
                      <label className="flex cursor-pointer gap-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleAITask(task)}
                          className="mt-1 h-5 w-5 accent-purple-600"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="font-semibold text-white">
                              {task.title}
                            </h3>

                            <span
                              className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                                task.priority === "HIGH"
                                  ? "bg-red-500/10 text-red-400"
                                  : task.priority === "MEDIUM"
                                    ? "bg-yellow-500/10 text-yellow-400"
                                    : "bg-green-500/10 text-green-400"
                              }`}
                            >
                              {task.priority}
                            </span>
                          </div>

                          <p className="mt-2 text-sm text-gray-400">
                            {task.description}
                          </p>
                        </div>
                      </label>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  onClick={() => {
                    setShowAITasks(false);
                    setSelectedAITasks([]);
                  }}
                  className="rounded-lg bg-gray-800 px-5 py-3 text-sm font-medium text-gray-200 hover:bg-gray-700"
                >
                  Cancel
                </button>

                <button
                  onClick={handleAddSelectedAITasks}
                  disabled={addingAITasks || selectedAITasks.length === 0}
                  className="rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {addingAITasks
                    ? "Adding Tasks..."
                    : `Add Selected Tasks (${selectedAITasks.length})`}
                </button>
              </div>
            </div>
          )}

          {tasks.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-700 p-10 text-center">
              <h3 className="text-xl font-semibold">No tasks yet</h3>

              <p className="mt-2 text-gray-400">
                Create a task to start working on this project.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="rounded-lg border border-gray-800 bg-gray-900 p-5"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{task.title}</h3>

                      <p className="mt-2 text-sm text-gray-400">
                        {task.description || "No description"}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleTaskQuickUpdate(task, {
                            status: e.target.value,
                          })
                        }
                        className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 outline-none focus:border-blue-500"
                      >
                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="DONE">Done</option>
                      </select>

                      <select
                        value={task.priority}
                        onChange={(e) =>
                          handleTaskQuickUpdate(task, {
                            priority: e.target.value,
                          })
                        }
                        className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 outline-none focus:border-blue-500"
                      >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                      </select>

                      <button
                        onClick={() => setEditingTask(task)}
                        className="rounded-lg bg-gray-800 px-3 py-2 text-sm font-medium text-gray-200 hover:bg-gray-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDeleteTask(task)}
                        disabled={deletingTaskId === task._id}
                        className="rounded-lg bg-red-600/20 px-3 py-2 text-sm font-medium text-red-300 hover:bg-red-600/30 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingTaskId === task._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {showCreateTask && (
        <CreateTask
          projectId={projectId}
          onTaskCreated={(task) => {
            setTasks((currentTasks) => [task, ...currentTasks]);
          }}
          onClose={() => setShowCreateTask(false)}
        />
      )}

      {showEditProject && (
        <EditProject
          project={project}
          onProjectUpdated={(updatedProject) => setProject(updatedProject)}
          onClose={() => setShowEditProject(false)}
        />
      )}

      {editingTask && (
        <EditTask
          task={editingTask}
          onTaskUpdated={(updatedTask) => {
            replaceTask(updatedTask);
          }}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
}

export default ProjectDetails;
