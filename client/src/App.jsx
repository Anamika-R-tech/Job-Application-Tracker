import { useEffect, useState } from "react";
import api from "./services/api";
import Dashboard from "./components/Dashboard";
import SearchBar from "./components/SearchBar";
import StatusFilter from "./components/StatusFilter";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./components/ApplicationList";
import SortDropdown from "./components/SortDropdown";
import Analytics from "./components/Analytics";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [editingApplication, setEditingApplication] = useState(null);
  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/applications?search=${search}&status=${status}`
      );

      setApplications(response.data.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [search, status]);

  const handleApplicationAdded = () => {
    fetchApplications();
    showMessage("Application added successfully");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await api.delete(`/applications/${id}`);

      setApplications((previousApplications) =>
        previousApplications.filter(
          (application) => application._id !== id
        )
      );

      showMessage("Application deleted successfully");
    } catch (err) {
      console.error(err);
      setError("Unable to delete application");
    }
  };

  const handleEdit = (application) => {
    setEditingApplication(application);
  };

  const handleApplicationUpdated = (updatedApplication) => {
    setApplications((previousApplications) =>
      previousApplications.map((application) =>
        application._id === updatedApplication._id
          ? updatedApplication
          : application
      )
    );

    setEditingApplication(null);
    showMessage("Application updated successfully");
  };

  const handleCancelEdit = () => {
    setEditingApplication(null);
  };

  const sortedApplications = [...applications];

  if (sortBy === "company") {
    sortedApplications.sort((a, b) =>
      (a.companyName || "").localeCompare(b.companyName || "")
    );
  }

  if (sortBy === "status") {
    sortedApplications.sort((a, b) =>
      (a.status || "").localeCompare(b.status || "")
    );
  }

  if (sortBy === "latest") {
    sortedApplications.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      {message && (
        <div className="fixed right-5 top-5 z-50 rounded-lg bg-green-600 px-5 py-3 font-medium text-white shadow-lg">
          {message}
        </div>
      )}

      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-lg">
          <h1 className="text-3xl font-bold md:text-4xl">
            Job Application Tracker
          </h1>

          <p className="mt-2 text-blue-100">
            Track, manage, and organize your job applications.
          </p>
        </div>

        <Dashboard applications={applications} />

        <Analytics applications={applications} />

        <div className="mb-6 grid gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3">
          <SearchBar search={search} setSearch={setSearch} />

          <StatusFilter status={status} setStatus={setStatus} />

          <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <div>
            <ApplicationForm
              onApplicationAdded={handleApplicationAdded}
              editingApplication={editingApplication}
              onApplicationUpdated={handleApplicationUpdated}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div>
            {loading && (
              <div className="rounded-xl bg-white p-6 text-center shadow-sm">
                <p className="text-slate-600">
                  Loading applications...
                </p>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-red-100 p-4 text-red-700">
                {error}
              </div>
            )}

            {!loading && !error && (
              <ApplicationList
                applications={sortedApplications}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;