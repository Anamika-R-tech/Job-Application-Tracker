import { useEffect, useState } from "react";
import api from "../services/api";

const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

function ApplicationForm({
  onApplicationAdded,
  editingApplication,
  onApplicationUpdated,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    status: "Applied",
    priority: "Medium",
    applicationDate: getTodayDate(),
    jobLink: "",
    notes: "",
  });

  const resetForm = () => {
    setFormData({
      companyName: "",
      role: "",
      status: "Applied",
      priority: "Medium",
      applicationDate: getTodayDate(),
      jobLink: "",
      notes: "",
    });
  };

  useEffect(() => {
    if (editingApplication) {
      setFormData({
        companyName: editingApplication.companyName || "",
        role: editingApplication.role || "",
        status: editingApplication.status || "Applied",
        priority: editingApplication.priority || "Medium",
        applicationDate: editingApplication.applicationDate
          ? new Date(editingApplication.applicationDate)
              .toISOString()
              .split("T")[0]
          : getTodayDate(),
        jobLink: editingApplication.jobLink || "",
        notes: editingApplication.notes || "",
      });
    } else {
      resetForm();
    }
  }, [editingApplication]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingApplication) {
        const response = await api.put(
          `/applications/${editingApplication._id}`,
          formData
        );

        onApplicationUpdated(response.data.data);
      } else {
        await api.post("/applications", formData);
        onApplicationAdded();
      }

      resetForm();
    } catch (error) {
      console.error("Unable to save application:", error);
    }
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        {editingApplication
          ? "Update Application"
          : "Add Application"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="companyName"
            className="mb-1 block text-sm font-semibold text-slate-700"
          >
            Company name
          </label>

          <input
            id="companyName"
            type="text"
            name="companyName"
            placeholder="For example, Google"
            value={formData.companyName}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="role"
            className="mb-1 block text-sm font-semibold text-slate-700"
          >
            Job role
          </label>

          <input
            id="role"
            type="text"
            name="role"
            placeholder="For example, Software Engineer"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="status"
              className="mb-1 block text-sm font-semibold text-slate-700"
            >
              Status
            </label>

            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-blue-500 focus:outline-none"
            >
              <option value="Applied">Applied</option>
              <option value="OA">OA</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="priority"
              className="mb-1 block text-sm font-semibold text-slate-700"
            >
              Priority
            </label>

            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-blue-500 focus:outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="applicationDate"
            className="mb-1 block text-sm font-semibold text-slate-700"
          >
            Application date
          </label>

          <input
            id="applicationDate"
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="jobLink"
            className="mb-1 block text-sm font-semibold text-slate-700"
          >
            Job link
          </label>

          <input
            id="jobLink"
            type="url"
            name="jobLink"
            placeholder="https://..."
            value={formData.jobLink}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="notes"
            className="mb-1 block text-sm font-semibold text-slate-700"
          >
            Notes
          </label>

          <textarea
            id="notes"
            name="notes"
            rows="4"
            placeholder="Interview details, referral information, preparation notes..."
            value={formData.notes}
            onChange={handleChange}
            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            {editingApplication
              ? "Update Application"
              : "Add Application"}
          </button>

          {editingApplication && (
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg bg-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ApplicationForm;