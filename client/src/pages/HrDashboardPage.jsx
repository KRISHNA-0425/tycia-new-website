import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RichTextEditor from "../components/RichTextEditor";
import {
  archiveJob,
  clearHrToken,
  createJob,
  deleteJob,
  getCurrentHr,
  getHrJobs,
  getJobOptions,
  resolveImageUrl,
  restoreJob,
  updateJob,
} from "../utils/careersApi";

const INITIAL_FORM = {
  title: "",
  location: "",
  workMode: "Hybrid",
  employmentType: "Full-time",
  googleFormUrl: "",
  durationDays: 30,
  description: "",
};

export default function HrDashboardPage() {
  const navigate = useNavigate();
  const [hrUser, setHrUser] = useState(null);
  const [options, setOptions] = useState({
    workModes: ["Hybrid", "Remote", "In Office"],
    employmentTypes: ["Internship", "Part-time", "Full-time", "Contract", "Consultant"],
  });
  const [activeTab, setActiveTab] = useState("active");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const loadJobs = useCallback(async (tab) => {
    const data = await getHrJobs(tab);
    setJobs(data.jobs || []);
  }, []);

  useEffect(() => {
    let mounted = true;
    async function init() {
      try {
        const [meData, optsData] = await Promise.all([
          getCurrentHr(),
          getJobOptions().catch(() => null),
        ]);
        if (!mounted) return;
        setHrUser(meData.user);
        if (optsData) setOptions(optsData);
        await loadJobs(activeTab);
      } catch {
        clearHrToken();
        navigate("/hr/login", { replace: true });
      } finally {
        if (mounted) setLoading(false);
      }
    }
    init();
    return () => {
      mounted = false;
    };
  }, [activeTab, loadJobs, navigate]);

  const handleTabChange = async (tab) => {
    setActiveTab(tab);
    setError("");
    try {
      await loadJobs(tab);
    } catch (err) {
      setError(err.message);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
    setSelectedFiles([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("location", form.location);
      fd.append("workMode", form.workMode);
      fd.append("employmentType", form.employmentType);
      fd.append("googleFormUrl", form.googleFormUrl);
      fd.append("durationDays", String(form.durationDays));
      fd.append("description", form.description);
      selectedFiles.forEach((file) => fd.append("images", file));

      if (editingId) {
        await updateJob(editingId, fd);
        setSuccess("Job updated successfully.");
      } else {
        await createJob(fd);
        setSuccess("Job created and published to Careers page.");
      }

      resetForm();
      await loadJobs(activeTab);
    } catch (err) {
      setError(err.message || "Failed to save job.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (job) => {
    setEditingId(job._id);
    setForm({
      title: job.title,
      location: job.location,
      workMode: job.workMode,
      employmentType: job.employmentType,
      googleFormUrl: job.googleFormUrl,
      durationDays: 30,
      description: job.description,
    });
    setSelectedFiles([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleArchive = async (id) => {
    await archiveJob(id);
    setSuccess("Job moved to archive.");
    await loadJobs(activeTab);
  };

  const handleRestore = async (id) => {
    await restoreJob(id, 30);
    setSuccess("Job restored to active listings for 30 days.");
    await loadJobs(activeTab);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this job?")) return;
    await deleteJob(id);
    setSuccess("Job deleted.");
    await loadJobs(activeTab);
  };

  const handleLogout = () => {
    clearHrToken();
    navigate("/hr/login");
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-600">
        Loading HR Portal...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">HR Careers Portal</h1>
          <p className="text-sm text-gray-600">
            Signed in as {hrUser?.name} ({hrUser?.email})
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/careers"
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            View Public Careers Page
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-6 p-3 rounded-lg bg-green-50 border border-green-200 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Create / Edit Job Form */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {editingId ? "Edit Job Opening" : "Create New Job Opening"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-sm text-gray-600 hover:text-gray-900 underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Program Coordinator"
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location *
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. New Delhi, India"
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Work Mode *
              </label>
              <select
                value={form.workMode}
                onChange={(e) => setForm({ ...form, workMode: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white"
              >
                {options.workModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Employment Type *
              </label>
              <select
                value={form.employmentType}
                onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white"
              >
                {options.employmentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Google Form URL (Apply Now Link) *
              </label>
              <input
                type="url"
                required
                value={form.googleFormUrl}
                onChange={(e) => setForm({ ...form, googleFormUrl: e.target.value })}
                placeholder="https://forms.gle/..."
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Auto-Archive After (Days) *
              </label>
              <input
                type="number"
                min={1}
                required
                value={form.durationDays}
                onChange={(e) => setForm({ ...form, durationDays: Number(e.target.value) })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Description (Rich Text) *
            </label>
            <RichTextEditor
              value={form.description}
              onChange={(html) => setForm((prev) => ({ ...prev, description: html }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Attach Images (optional, up to 5)
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
              className="block text-sm text-gray-600"
            />
            {selectedFiles.length > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                {selectedFiles.length} image(s) selected
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 disabled:opacity-60 cursor-pointer"
          >
            {submitting
              ? "Saving..."
              : editingId
              ? "Update Job"
              : "Publish Job Opening"}
          </button>
        </form>
      </div>

      {/* Job Listings Tabs (Active vs Archived) */}
      <div>
        <div className="flex gap-2 mb-4 border-b border-gray-200">
          <button
            type="button"
            onClick={() => handleTabChange("active")}
            className={`px-4 py-2 text-sm font-medium border-b-2 cursor-pointer ${
              activeTab === "active"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            Active Jobs
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("archived")}
            className={`px-4 py-2 text-sm font-medium border-b-2 cursor-pointer ${
              activeTab === "archived"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            Archived Jobs (HR Only)
          </button>
        </div>

        {jobs.length === 0 ? (
          <p className="text-sm text-gray-500 py-8 text-center">
            No {activeTab} jobs found.
          </p>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-gray-900">
                      {job.title}
                    </h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                      {job.workMode}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                      {job.employmentType}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {job.location} • Expires:{" "}
                    {new Date(job.expiresAt).toLocaleDateString()}
                  </p>
                  {job.images?.length > 0 && (
                    <div className="flex gap-2 pt-2">
                      {job.images.map((img, idx) => (
                        <img
                          key={img._id || idx}
                          src={resolveImageUrl(img.url)}
                          alt={img.alt || job.title}
                          className="w-12 h-12 object-cover rounded border border-gray-200"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={job.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Form Link
                  </a>
                  <button
                    type="button"
                    onClick={() => handleEdit(job)}
                    className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    Edit
                  </button>
                  {activeTab === "active" ? (
                    <button
                      type="button"
                      onClick={() => handleArchive(job._id)}
                      className="px-3 py-1.5 text-xs font-medium border border-amber-300 text-amber-800 rounded-lg hover:bg-amber-50 cursor-pointer"
                    >
                      Archive
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRestore(job._id)}
                      className="px-3 py-1.5 text-xs font-medium border border-green-300 text-green-800 rounded-lg hover:bg-green-50 cursor-pointer"
                    >
                      Restore
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(job._id)}
                    className="px-3 py-1.5 text-xs font-medium border border-red-300 text-red-700 rounded-lg hover:bg-red-50 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
