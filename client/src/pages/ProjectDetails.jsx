import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import CreateTask from "../components/CreateTask";
function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProjectData = async () => {
    try {
      const [projectResponse, tasksResponse] = await Promise.all([
        api.get(`/projects/${projectId}`),
        api.get(`/projects/${projectId}/tasks`),
      ]);

      setProject(projectResponse.data.project);
      setTasks(tasksResponse.data.tasks);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load project");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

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
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
          <div className="flex items-start justify-between">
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
              className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold transition"
            >
              + New Task
            </button>
          </div>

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
                  className="rounded-xl border border-gray-800 bg-gray-900 p-5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{task.title}</h3>

                      <p className="mt-2 text-sm text-gray-400">
                        {task.description || "No description"}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <span className="rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-300">
                        {task.status}
                      </span>

                      <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                        {task.priority}
                      </span>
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
    </div>
  );
}

export default ProjectDetails;
