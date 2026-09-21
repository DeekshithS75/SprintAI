import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CreateProject from "../components/CreateProject";
import EditProject from "../components/EditProject";
import getErrorMessage from "../utils/getErrorMessage";

function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProjectId, setDeletingProjectId] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        const response = await api.get("/projects");

        if (isMounted) {
          setProjects(response.data.projects);
        }
      } catch (error) {
        if (isMounted) {
          setError(getErrorMessage(error, "Failed to load projects"));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDeleteProject = async (project) => {
    const confirmed = window.confirm(
      `Delete "${project.name}" and all of its tasks?`,
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setDeletingProjectId(project._id);

    try {
      await api.delete(`/projects/${project._id}`);
      setProjects((currentProjects) =>
        currentProjects.filter((currentProject) => {
          return currentProject._id !== project._id;
        }),
      );
    } catch (error) {
      setError(getErrorMessage(error, "Failed to delete project"));
    } finally {
      setDeletingProjectId("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="border-b border-gray-800 px-8 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold">SprintAI</h1>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 font-medium hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-8 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Projects</h2>

            <p className="mt-2 text-gray-400">
              Manage your projects and tasks.
            </p>
          </div>

          <button
            onClick={() => setShowCreateProject(true)}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
          >
            + New Project
          </button>
        </div>

        {loading && <p className="mt-10 text-gray-400">Loading projects...</p>}

        {error && (
          <p className="mt-10 rounded-lg bg-red-500/10 p-4 text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-gray-700 p-12 text-center">
            <h3 className="text-xl font-semibold">No projects yet</h3>

            <p className="mt-2 text-gray-400">
              Create your first project to get started.
            </p>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project._id} className="rounded-lg border border-gray-800 bg-gray-900 p-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold">{project.name}</h3>

                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-sm text-gray-400">
                  {project.description || "No description"}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate(`/projects/${project._id}`)}
                    className="rounded-lg bg-gray-800 px-3 py-2 text-sm font-medium text-blue-400 hover:bg-gray-700 hover:text-blue-300"
                  >
                    View
                  </button>

                  <button
                    onClick={() => setEditingProject(project)}
                    className="rounded-lg bg-gray-800 px-3 py-2 text-sm font-medium text-gray-200 hover:bg-gray-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteProject(project)}
                    disabled={deletingProjectId === project._id}
                    className="rounded-lg bg-red-600/20 px-3 py-2 text-sm font-medium text-red-300 hover:bg-red-600/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingProjectId === project._id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      {showCreateProject && (
        <CreateProject
          onProjectCreated={(project) => {
            setProjects((currentProjects) => [project, ...currentProjects]);
          }}
          onClose={() => setShowCreateProject(false)}
        />
      )}
      {editingProject && (
        <EditProject
          project={editingProject}
          onProjectUpdated={(updatedProject) => {
            setProjects((currentProjects) =>
              currentProjects.map((project) =>
                project._id === updatedProject._id ? updatedProject : project,
              ),
            );
          }}
          onClose={() => setEditingProject(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
