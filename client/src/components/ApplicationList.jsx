function ApplicationList({ applications, onDelete, onEdit }) {
  if (applications.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-md">
        <div className="mb-3 text-5xl">📭</div>

        <h2 className="text-xl font-semibold text-slate-800">
          No applications found
        </h2>

        <p className="mt-2 text-slate-500">
          Add a new job application or change your search filters.
        </p>
      </div>
    );
  }

  const getStatusClasses = (status) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-700";

      case "OA":
        return "bg-purple-100 text-purple-700";

      case "Interview":
        return "bg-yellow-100 text-yellow-700";

      case "Selected":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityClasses = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";

      case "Medium":
        return "bg-orange-100 text-orange-700";

      case "Low":
        return "bg-green-100 text-green-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "Not provided";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">
          Applications
        </h2>

        <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-700">
          {applications.length} Total
        </span>
      </div>

      <div className="space-y-4">
        {applications.map((application) => (
          <div
            key={application._id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  {application.companyName}
                </h3>

                <p className="mt-1 font-medium text-slate-600">
                  {application.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${getStatusClasses(
                    application.status
                  )}`}
                >
                  {application.status}
                </span>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${getPriorityClasses(
                    application.priority
                  )}`}
                >
                  {application.priority || "Medium"} Priority
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Application Date
                </p>

                <p className="mt-1 font-medium text-slate-700">
                  {formatDate(application.applicationDate)}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Current Status
                </p>

                <p className="mt-1 font-medium text-slate-700">
                  {application.status}
                </p>
              </div>
            </div>

            <div className="mt-4 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-slate-700">
                  Notes:
                </span>{" "}
                {application.notes || "No notes added"}
              </p>

              {application.jobLink && (
                <a
                  href={application.jobLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block font-semibold text-blue-600 transition hover:text-blue-800 hover:underline"
                >
                  View Job Posting ↗
                </a>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => onEdit(application)}
                className="rounded-lg bg-slate-800 px-4 py-2 font-semibold text-white transition hover:bg-slate-700"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => onDelete(application._id)}
                className="rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-700 transition hover:bg-red-200"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApplicationList;