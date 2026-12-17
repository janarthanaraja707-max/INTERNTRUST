
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  PlusCircle,
  Building2,
  LogOut,
  RefreshCw,
  UserRound,
  CheckCircle2,
  XCircle,
  FileText,
  Mail,
  GraduationCap,
  CalendarDays,
  Code,
  Heart,
} from "lucide-react";

interface Internship {
  id: number;
  company_id: number;
  title: string;
  description: string;
  location: string;
  internship_type: string;
  stipend: string;
  duration: string;
  status: string;
  created_at: string;
}

interface Application {
  id: number;
  student_id: number;
  student_name: string | null;
  student_email: string | null;
  college: string | null;
  degree: string | null;
  graduation_year: number | null;
  skills: string | null;
  interests: string | null;
  internship_id: number;
  internship_title: string | null;
  company_name: string | null;
  location: string | null;
  cover_letter: string | null;
  status: string;
  applied_at: string;
}

function getApiError(data: any, fallback: string): string {
  const detail = data?.detail;

  if (Array.isArray(detail)) {
    return detail
      .map((item: any) => {
        const field = Array.isArray(item.loc)
          ? item.loc.join(".")
          : "Field";

        return `${field}: ${item.msg || "Invalid value"}`;
      })
      .join("\n");
  }

  if (typeof detail === "string") {
    return detail;
  }

  if (detail && typeof detail === "object") {
    return JSON.stringify(detail);
  }

  return fallback;
}

function CompanyDashboard() {
  const navigate = useNavigate();

  const [internships, setInternships] = useState<Internship[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  const [loading, setLoading] = useState(true);
  const [applicationsLoading, setApplicationsLoading] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [applicationError, setApplicationError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [updatingApplicationId, setUpdatingApplicationId] =
    useState<number | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    internship_type: "remote",
    stipend: "",
    duration: "",
  });

  const token = localStorage.getItem("access_token");

  // Fetch company internships
  const fetchInternships = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://interntrust.onrender.com/internships/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          getApiError(data, "Unable to load your internships.")
        );
      }

      const data: Internship[] = await response.json();
      setInternships(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch student applications
  const fetchApplications = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setApplicationsLoading(true);
      setApplicationError("");

      const response = await fetch(
        "https://interntrust.onrender.com/applications/company",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getApiError(data, "Unable to load applications.")
        );
      }

      setApplications(data);
    } catch (err) {
      setApplicationError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setApplicationsLoading(false);
    }
  };

  // Check login and company role
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user.role !== "company") {
        navigate("/login");
        return;
      }

      fetchInternships();
      fetchApplications();
    } catch {
      localStorage.removeItem("user");
      navigate("/login");
    }
  }, []);

  // Form input handling
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Post new internship
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        "https://interntrust.onrender.com/internships/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getApiError(data, "Unable to create internship.")
        );
      }

      setSuccess(
        "Internship posted successfully! Waiting for admin verification."
      );

      setFormData({
        title: "",
        description: "",
        location: "",
        internship_type: "remote",
        stipend: "",
        duration: "",
      });

      setShowForm(false);
      await fetchInternships();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Approve or reject student application
  const handleApplicationStatus = async (
    applicationId: number,
    status: "approved" | "rejected"
  ) => {
    if (!token) {
      navigate("/login");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${status} this application?`
    );

    if (!confirmed) return;

    try {
      setUpdatingApplicationId(applicationId);
      setApplicationError("");

      const response = await fetch(
        `https://interntrust.onrender.com/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getApiError(data, "Unable to update application.")
        );
      }

      await fetchApplications();
    } catch (err) {
      setApplicationError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Internship status styling
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  // Application status styling
  const getApplicationStatusStyle = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const totalInternships = internships.length;

  const verifiedCount = internships.filter(
    (item) => item.status === "verified"
  ).length;

  const pendingCount = internships.filter(
    (item) => item.status === "pending_verification"
  ).length;

  const pendingApplications = applications.filter(
    (item) => item.status === "pending"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Building2 className="text-blue-600" size={30} />
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                InternTrust
              </h1>
              <p className="text-sm text-slate-500">
                Company Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/company-profile")}
              className="flex items-center gap-2 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg"
            >
              <UserRound size={18} />
              My Profile
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Welcome, Company!
            </h2>
            <p className="text-slate-500 mt-1">
              Manage your internship opportunities.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
          >
            <PlusCircle size={20} />
            Post Internship
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-5 p-4 rounded-lg bg-red-50 text-red-700 whitespace-pre-line">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 p-4 rounded-lg bg-green-50 text-green-700">
            {success}
          </div>
        )}

        {/* Internship Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl border p-6">
            <p className="text-slate-500">Total Internships</p>
            <h3 className="text-3xl font-bold mt-2">
              {totalInternships}
            </h3>
          </div>

          <div className="bg-white rounded-2xl border p-6">
            <p className="text-slate-500">Verified</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {verifiedCount}
            </h3>
          </div>

          <div className="bg-white rounded-2xl border p-6">
            <p className="text-slate-500">Pending Verification</p>
            <h3 className="text-3xl font-bold text-yellow-600 mt-2">
              {pendingCount}
            </h3>
          </div>
        </div>

        {/* Post Internship Form */}
        {showForm && (
          <section className="bg-white rounded-2xl border p-6 mb-8">
            <h3 className="text-xl font-bold mb-5">
              Post a New Internship
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Internship Title
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Example: Python Developer Intern"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe the internship responsibilities..."
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Location
                  </label>
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="Example: Karur, Tamil Nadu"
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Internship Type
                  </label>
                  <select
                    name="internship_type"
                    value={formData.internship_type}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                  >
                    <option value="remote">Remote</option>
                    <option value="onsite">Onsite</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Stipend
                  </label>
                  <input
                    name="stipend"
                    value={formData.stipend}
                    onChange={handleChange}
                    required
                    placeholder="Example: ₹10000/month"
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Duration
                  </label>
                  <input
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                    placeholder="Example: 3 months"
                    className="w-full border rounded-lg p-3"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? "Posting..." : "Submit Internship"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-slate-100 px-6 py-3 rounded-lg hover:bg-slate-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* My Internships */}
        <section className="bg-white rounded-2xl border overflow-hidden">
          <div className="flex justify-between items-center p-6 border-b">
            <h3 className="text-xl font-bold">My Internships</h3>

            <button
              onClick={fetchInternships}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="p-8 text-center text-slate-500">
              Loading internships...
            </p>
          ) : internships.length === 0 ? (
            <div className="p-10 text-center">
              <BriefcaseBusiness
                size={42}
                className="mx-auto text-slate-300 mb-3"
              />
              <p className="font-semibold text-slate-700">
                No internships posted yet.
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Click Post Internship to create your first opportunity.
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {internships.map((internship) => (
                <div key={internship.id} className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-lg text-slate-900">
                        {internship.title}
                      </h4>
                      <p className="text-sm text-slate-500 mt-1">
                        {internship.location} • {internship.internship_type}
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        {internship.stipend} • {internship.duration}
                      </p>
                    </div>

                    <div>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                          internship.status
                        )}`}
                      >
                        {internship.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm mt-4">
                    {internship.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Student Applications */}
        <section className="bg-white rounded-2xl border overflow-hidden mt-8">
          <div className="flex flex-col sm:flex-row justify-between gap-3 items-start sm:items-center p-6 border-b">
            <div>
              <h3 className="text-xl font-bold">
                Student Applications
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {pendingApplications} application(s) waiting for review
              </p>
            </div>

            <button
              onClick={fetchApplications}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>

          {applicationError && (
            <div className="m-5 p-4 rounded-lg bg-red-50 text-red-700 whitespace-pre-line">
              {applicationError}
            </div>
          )}

          {applicationsLoading ? (
            <p className="p-8 text-center text-slate-500">
              Loading applications...
            </p>
          ) : applications.length === 0 ? (
            <div className="p-10 text-center">
              <FileText
                size={42}
                className="mx-auto text-slate-300 mb-3"
              />
              <p className="font-semibold text-slate-700">
                No applications received yet.
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Student applications will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {applications.map((application) => (
                <div key={application.id} className="p-6">
                  {/* Application heading */}
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">
                        {application.internship_title || "Internship"}
                      </h4>
                      <p className="text-sm text-slate-500 mt-2">
                        Application ID: {application.id}
                      </p>
                      <p className="text-sm text-slate-500">
                        Student ID: {application.student_id}
                      </p>
                      <p className="text-sm text-slate-500">
                        Applied on:{" "}
                        {new Date(application.applied_at).toLocaleDateString()}
                      </p>
                    </div>

                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${getApplicationStatusStyle(
                          application.status
                        )}`}
                      >
                        {application.status}
                      </span>
                    </div>
                  </div>

                  {/* Student Profile Details */}
                  <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <UserRound className="text-blue-600" size={21} />
                      <h5 className="font-bold text-slate-900">
                        Student Profile
                      </h5>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex gap-3">
                        <UserRound className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">Full Name</p>
                          <p className="font-semibold text-slate-800">
                            {application.student_name || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Mail className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">Email</p>
                          <p className="font-semibold text-slate-800 break-all">
                            {application.student_email || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <GraduationCap className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">College</p>
                          <p className="font-semibold text-slate-800">
                            {application.college || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <GraduationCap className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">Degree</p>
                          <p className="font-semibold text-slate-800">
                            {application.degree || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <CalendarDays className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">
                            Graduation Year
                          </p>
                          <p className="font-semibold text-slate-800">
                            {application.graduation_year ?? "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Code className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">Skills</p>
                          <p className="font-semibold text-slate-800">
                            {application.skills || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 sm:col-span-2">
                        <Heart className="text-slate-400 mt-1" size={18} />
                        <div>
                          <p className="text-xs text-slate-500">Interests</p>
                          <p className="font-semibold text-slate-800">
                            {application.interests || "Not provided"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cover Letter */}
                  <div className="mt-4 rounded-lg bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-700">
                      Cover Letter
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-600">
                      {application.cover_letter || "No cover letter provided."}
                    </p>
                  </div>

                  {/* Approve and Reject */}
                  {application.status === "pending" && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        onClick={() =>
                          handleApplicationStatus(application.id, "approved")
                        }
                        disabled={updatingApplicationId === application.id}
                        className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                      >
                        <CheckCircle2 size={18} />
                        {updatingApplicationId === application.id
                          ? "Updating..."
                          : "Approve"}
                      </button>

                      <button
                        onClick={() =>
                          handleApplicationStatus(application.id, "rejected")
                        }
                        disabled={updatingApplicationId === application.id}
                        className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        <XCircle size={18} />
                        {updatingApplicationId === application.id
                          ? "Updating..."
                          : "Reject"}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default CompanyDashboard;
