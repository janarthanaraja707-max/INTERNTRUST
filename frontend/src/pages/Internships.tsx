
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Wallet,
  Clock,
  ShieldCheck,
  BriefcaseBusiness,
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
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

function Internships() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const [savedInternships, setSavedInternships] = useState<Internship[]>(() => {
    try {
      const saved = localStorage.getItem(getSavedStorageKey());
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      getSavedStorageKey(),
      JSON.stringify(savedInternships)
    );
  }, [savedInternships]);

  function toggleSave(internship: Internship) {
    setSavedInternships((previous) => {
      const alreadySaved = previous.some(
        (item) => item.id === internship.id
      );

      if (alreadySaved) {
        return previous.filter((item) => item.id !== internship.id);
      }

      return [...previous, internship];
    });
  }

  useEffect(() => {
    async function fetchInternships() {
      try {
        const response = await fetch(
          "https://interntrust.onrender.com/public/internships/"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch internships");
        }

        const data: Internship[] = await response.json();
        setInternships(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchInternships();
  }, []);

  const filteredInternships = internships.filter((internship) => {
    const search = searchTerm.toLowerCase().trim();
    const location = locationSearch.toLowerCase().trim();

    const matchesSearch =
      internship.title.toLowerCase().includes(search) ||
      internship.description.toLowerCase().includes(search) ||
      (internship.location || "").toLowerCase().includes(search) ||
      internship.internship_type.toLowerCase().includes(search);

    const matchesLocation =
      location === "" ||
      (internship.location || "").toLowerCase().includes(location);

    const matchesType =
      selectedType === "all" ||
      internship.internship_type.toLowerCase() === selectedType;

    return matchesSearch && matchesLocation && matchesType;
  });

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
        {/* Page Heading */}
        <div>
          <p className="font-semibold text-teal-600">
            Find Your Opportunity
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-blue-950">
            Browse Internships
          </h1>

          <p className="mt-3 text-slate-500">
            Discover genuine internship opportunities verified by InternTrust.
          </p>
        </div>

        {/* General Search */}
        <div className="mt-6">
          <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 focus-within:border-teal-500">
            <Search className="text-slate-400" size={21} />

            <input
              type="text"
              placeholder="Search by title, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-slate-700 outline-none"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {/* Location Search */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <MapPin size={17} className="text-teal-600" />
              Search by Location
            </label>

            <input
              type="text"
              placeholder="Enter city or location (e.g. Chennai)"
              value={locationSearch}
              onChange={(e) => setLocationSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-teal-500"
            />
          </div>

          {/* Internship Type */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Filter size={17} className="text-teal-600" />
              Internship Type
            </label>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-teal-500"
            >
              <option value="all">All Types</option>
              <option value="remote">Remote</option>
              <option value="on-site">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        {/* Internship Count */}
        <div className="mt-8 flex items-center gap-3">
          <BriefcaseBusiness className="text-teal-600" size={22} />

          <p className="font-semibold text-slate-700">
            {loading
              ? "Loading internships..."
              : `${filteredInternships.length} Verified Internships Available`}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center text-slate-500">
            Loading internship opportunities...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-8 rounded-xl bg-red-50 p-5 text-red-600">
            {error}
          </div>
        )}

        {/* No Internships */}
        {!loading && !error && internships.length === 0 && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <BriefcaseBusiness className="mx-auto text-slate-400" size={40} />

            <h2 className="mt-4 text-xl font-bold text-blue-950">
              No Internships Available
            </h2>

            <p className="mt-2 text-slate-500">
              Verified internship opportunities will appear here.
            </p>
          </div>
        )}

        {/* No Matching Results */}
        {!loading &&
          !error &&
          internships.length > 0 &&
          filteredInternships.length === 0 && (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <Search className="mx-auto text-slate-400" size={40} />

              <h2 className="mt-4 text-xl font-bold text-blue-950">
                {locationSearch.trim()
                  ? `No Internships Found in ${locationSearch.trim()}`
                  : "No Matching Internships Found"}
              </h2>

              <p className="mt-2 text-slate-500">
                Try another location or change your filters.
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setLocationSearch("");
                  setSelectedType("all");
                }}
                className="mt-5 rounded-lg bg-teal-600 px-5 py-2.5 font-semibold text-white hover:bg-teal-700"
              >
                Clear Filters
              </button>
            </div>
          )}

        {/* Internship Cards */}
        {!loading && !error && filteredInternships.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {filteredInternships.map((internship) => {
              const isSaved = savedInternships.some(
                (item) => item.id === internship.id
              );

              return (
                <div
                  key={internship.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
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

                    <div className="flex shrink-0 flex-col items-end gap-3">
                      <span className="flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                        <ShieldCheck size={15} />
                        Verified
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleSave(internship)}
                        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                          isSaved
                            ? "bg-teal-100 text-teal-700 hover:bg-teal-200"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck size={17} />
                        ) : (
                          <Bookmark size={17} />
                        )}
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>

                  <Link
                    to={`/internships/${internship.id}`}
                    className="block"
                  >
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

                    <p className="mt-5 text-sm font-semibold text-teal-600">
                      View Internship Details →
                    </p>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Internships;
