import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import CreateTask from "../components/CreateTask";
import EditProject from "../components/EditProject";
import EditTask from "../components/EditTask";
import getErrorMessage from "../utils/getErrorMessage";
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
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Tasks</h2>

              <p className="mt-1 text-gray-400">
                Tasks belonging to this project
              </p>
            </div>

            <button
              onClick={() => setShowCreateTask(true)}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
            >
              + New Task
            </button>
          </div>

          {actionError && (
            <p className="mt-6 rounded-lg bg-red-500/10 p-4 text-red-400">
              {actionError}
            </p>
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
                        {deletingTaskId === task._id
                          ? "Deleting..."
                          : "Delete"}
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
