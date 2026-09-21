import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CreateProject from "../components/CreateProject";

function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateProject, setShowCreateProject] = useState(false);

  const fetchProjects = async () => {
    try {
      const response = await api.get("/projects");

      setProjects(response.data.projects);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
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
              <div
                key={project._id}
                className="rounded-2xl border border-gray-800 bg-gray-900 p-6"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold">{project.name}</h3>

                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-sm text-gray-400">
                  {project.description || "No description"}
                </p>

                <button
                  onClick={() => navigate(`/projects/${project._id}`)}
                  className="mt-6 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  View Project →
                </button>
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
    </div>
  );
}

export default Dashboard;
