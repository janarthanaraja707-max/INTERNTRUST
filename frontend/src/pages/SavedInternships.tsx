
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bookmark,
  BookmarkX,
  MapPin,
  Wallet,
  Clock,
  BriefcaseBusiness,
  ShieldCheck,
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

function getSavedStorageKey() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const userId = user?.id ?? user?.email ?? "guest";
    return `interntrust_saved_internships_${userId}`;
  } catch {
    return "interntrust_saved_internships_guest";
  }
}

function SavedInternships() {
  const [savedInternships, setSavedInternships] = useState<Internship[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(getSavedStorageKey());
      setSavedInternships(saved ? JSON.parse(saved) : []);
    } catch {
      setSavedInternships([]);
    }
  }, []);

  function removeSavedInternship(id: number) {
    const updated = savedInternships.filter(
      (internship) => internship.id !== id
    );

    setSavedInternships(updated);

    localStorage.setItem(
      getSavedStorageKey(),
      JSON.stringify(updated)
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold text-blue-950">
            InternTrust<span className="text-teal-500">.</span>
          </Link>

          <Link
            to="/student-dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-600"
          >
            <ArrowLeft size={18} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <p className="font-semibold text-teal-600">
          Your Opportunities
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-blue-950">
          Saved Internships
        </h1>

        <p className="mt-3 text-slate-500">
          Keep track of internship opportunities you are interested in.
        </p>

        <div className="mt-8 flex items-center gap-3">
          <Bookmark className="text-teal-600" size={22} />
          <p className="font-semibold text-slate-700">
            {savedInternships.length} Saved Internships
          </p>
        </div>

        {savedInternships.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Bookmark className="mx-auto text-slate-400" size={42} />

            <h2 className="mt-4 text-xl font-bold text-blue-950">
              No Saved Internships Yet
            </h2>

            <p className="mt-2 text-slate-500">
              Browse internships and save the opportunities you like.
            </p>

            <Link
              to="/internships"
              className="mt-6 inline-block rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700"
            >
              Browse Internships
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {savedInternships.map((internship) => (
              <div
                key={internship.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-blue-950">
                      {internship.title}
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Company ID: {internship.company_id}
                    </p>
                  </div>

                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                    <ShieldCheck size={15} />
                    Verified
                  </span>
                </div>

                <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-600">
                  {internship.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin size={17} className="text-teal-600" />
                    {internship.location || "Not specified"}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Wallet size={17} className="text-teal-600" />
                    {internship.stipend || "Unpaid / Not specified"}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <BriefcaseBusiness size={17} className="text-teal-600" />
                    {internship.internship_type}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock size={17} className="text-teal-600" />
                    {internship.duration || "Not specified"}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <Link
                    to={`/internships/${internship.id}`}
                    className="text-sm font-semibold text-teal-600 hover:text-teal-700"
                  >
                    View Details →
                  </Link>

                  <button
                    type="button"
                    onClick={() => removeSavedInternship(internship.id)}
                    className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                  >
                    <BookmarkX size={17} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default SavedInternships;
