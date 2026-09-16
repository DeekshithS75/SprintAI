import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="border-b border-gray-800 px-8 py-5">
        <div className="flex items-center justify-between">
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
        <h2 className="text-3xl font-bold">Dashboard</h2>

        <p className="mt-2 text-gray-400">Manage your projects and tasks.</p>
      </main>
    </div>
  );
}

export default Dashboard;
