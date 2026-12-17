
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  MapPin,
  Building2,
} from "lucide-react";

interface Application {
  id: number;
  student_id: number;
  internship_id: number;
  internship_title: string | null;
  company_name: string | null;
  location: string | null;
  cover_letter: string | null;
  status: string;
  applied_at: string;
}

function MyApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(userData);

      if (user.role !== "student") {
        navigate("/login");
        return;
      }
    } catch {
      navigate("/login");
      return;
    }

    const fetchApplications = async () => {
      try {
        const response = await fetch(
          "https://interntrust.onrender.com/applications/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load applications.");
        }

        const data = await response.json();
        setApplications(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [navigate]);

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return <CheckCircle2 size={16} />;
      case "rejected":
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Student Portal</p>
            <h1 className="text-2xl font-extrabold text-blue-950">
              My Applications
            </h1>
          </div>

          <Link
            to="/student-dashboard"
            className="flex items-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-5 py-10 md:px-10">
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-950 to-blue-800 p-8 text-white">
          <BriefcaseBusiness size={32} className="text-teal-300" />

          <h2 className="mt-4 text-2xl font-extrabold">
            Track Your Applications
          </h2>

          <p className="mt-2 text-sm text-blue-100">
            Check your internship application history and company decisions.
          </p>

          <p className="mt-5 text-3xl font-extrabold">
            {applications.length}
          </p>

          <p className="text-sm text-blue-200">
            Total Applications
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-blue-950">
            <Loader2 className="animate-spin" />
            Loading applications...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
            {error}
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <BriefcaseBusiness size={45} className="mx-auto text-slate-300" />

            <h2 className="mt-4 text-xl font-bold text-blue-950">
              No Applications Yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Explore verified internships and apply for opportunities.
            </p>

            <Link
              to="/internships"
              className="mt-6 inline-block rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700"
            >
              Explore Internships
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {applications.map((application) => (
              <div
                key={application.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Application #{application.id}
                    </p>

                    <h3 className="mt-2 text-xl font-extrabold text-blue-950">
                      {application.internship_title || `Internship #${application.internship_id}`}
                    </h3>

                    {application.company_name && (
                      <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                        <Building2 size={16} />
                        {application.company_name}
                      </p>
                    )}

                    {application.location && (
                      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={16} />
                        {application.location}
                      </p>
                    )}

                    <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={16} />
                      Applied on{" "}
                      {new Date(application.applied_at).toLocaleDateString()}
                    </p>
                  </div>

                  <span
                    className={`flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-bold capitalize ${getStatusStyle(application.status)}`}
                  >
                    {getStatusIcon(application.status)}
                    {application.status}
                  </span>
                </div>

                {application.cover_letter && (
                  <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase text-slate-400">
                      Your Cover Letter
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {application.cover_letter}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default MyApplications;
