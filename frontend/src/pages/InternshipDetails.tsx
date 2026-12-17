
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Wallet,
  Clock,
  ShieldCheck,
  BriefcaseBusiness,
  Building2,
  Send,
} from "lucide-react";

interface Internship {
  id: number;
  company_id: number;
  title: string;
  description: string;
  location: string | null;
  internship_type: string;
  stipend: string | null;
  duration: string | null;
  status: string;
  created_at: string;
}

function InternshipDetails() {
  const { id } = useParams();

  const [internship, setInternship] = useState<Internship | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [coverLetter, setCoverLetter] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [applicationError, setApplicationError] = useState("");
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    async function fetchInternshipDetails() {
      try {
        const response = await fetch(
          `https://interntrust.onrender.com/public/internships/${id}`
        );

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Internship not found or not verified.");
          }

          throw new Error("Failed to load internship details.");
        }

        const data: Internship = await response.json();
        setInternship(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchInternshipDetails();
  }, [id]);

  async function handleApply() {
    setApplicationMessage("");
    setApplicationError("");

    const token = localStorage.getItem("access_token");

    if (!token) {
      setApplicationError("Please login as a student before applying.");
      return;
    }

    if (!id) {
      setApplicationError("Invalid internship ID.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch("https://interntrust.onrender.com/applications/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          internship_id: Number(id),
          cover_letter: coverLetter.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("user");
          throw new Error("Session expired. Please login again.");
        }

        throw new Error(
          data.detail || "Unable to submit your application."
        );
      }

      setApplied(true);
      setApplicationMessage(
        "Application submitted successfully! You can track it in My Applications."
      );
      setCoverLetter("");
    } catch (err) {
      setApplicationError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold text-blue-950">
            InternTrust<span className="text-teal-500">.</span>
          </Link>

          <Link
            to="/internships"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-600"
          >
            <ArrowLeft size={18} />
            Browse Internships
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        {loading && (
          <div className="rounded-2xl bg-white p-10 text-center text-slate-500">
            Loading internship details...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-red-600">
              Unable to Load Internship
            </h2>

            <p className="mt-3 text-slate-600">{error}</p>

            <Link
              to="/internships"
              className="mt-6 inline-block rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700"
            >
              Back to Internships
            </Link>
          </div>
        )}

        {!loading && !error && internship && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-700">
                  <ShieldCheck size={18} />
                  Verified Internship
                </span>

                <span className="text-sm text-slate-500">
                  Internship ID: {internship.id}
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-extrabold text-blue-950">
                {internship.title}
              </h1>

              <p className="mt-3 flex items-center gap-2 text-slate-500">
                <Building2 size={18} />
                Company ID: {internship.company_id}
              </p>
            </div>

            <div className="grid gap-6 border-b border-slate-100 p-8 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 text-teal-600" size={21} />
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="mt-1 font-semibold text-blue-950">
                    {internship.location || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Wallet className="mt-1 text-teal-600" size={21} />
                <div>
                  <p className="text-sm text-slate-500">Stipend</p>
                  <p className="mt-1 font-semibold text-blue-950">
                    {internship.stipend || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BriefcaseBusiness className="mt-1 text-teal-600" size={21} />
                <div>
                  <p className="text-sm text-slate-500">Internship Type</p>
                  <p className="mt-1 font-semibold text-blue-950">
                    {internship.internship_type}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 text-teal-600" size={21} />
                <div>
                  <p className="text-sm text-slate-500">Duration</p>
                  <p className="mt-1 font-semibold text-blue-950">
                    {internship.duration || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8">
              <h2 className="text-xl font-bold text-blue-950">
                Internship Description
              </h2>

              <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
                {internship.description}
              </p>

              <div className="mt-8 rounded-xl bg-teal-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-teal-800">
                  <ShieldCheck size={20} />
                  InternTrust Verification
                </div>

                <p className="mt-2 text-sm leading-6 text-teal-700">
                  This internship has been reviewed and verified by the
                  InternTrust admin team.
                </p>
              </div>

              {/* Application Section */}
              <div className="mt-10 border-t border-slate-200 pt-8">
                <h2 className="text-xl font-bold text-blue-950">
                  Apply for this Internship
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Write a short cover letter explaining why you are interested.
                </p>

                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={5}
                  maxLength={5000}
                  disabled={applied || submitting}
                  placeholder="I am interested in this internship because..."
                  className="mt-5 w-full rounded-xl border border-slate-300 p-4 text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 disabled:bg-slate-100"
                />

                {applicationError && (
                  <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {applicationError}
                    {applicationError.includes("login") ||
                    applicationError.includes("Session expired") ? (
                      <>
                        {" "}
                        <Link
                          to="/login"
                          className="font-bold underline"
                        >
                          Login here
                        </Link>
                      </>
                    ) : null}
                  </p>
                )}

                {applicationMessage && (
                  <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {applicationMessage}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleApply}
                  disabled={submitting || applied}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-7 py-3 font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  <Send size={18} />
                  {submitting
                    ? "Submitting..."
                    : applied
                      ? "Application Submitted"
                      : "Apply Now"}
                </button>

                {applied && (
                  <Link
                    to="/my-applications"
                    className="ml-4 inline-block text-sm font-semibold text-teal-700 hover:underline"
                  >
                    View My Applications
                  </Link>
                )}
              </div>

              <Link
                to="/internships"
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft size={18} />
                Back to Internships
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default InternshipDetails;
