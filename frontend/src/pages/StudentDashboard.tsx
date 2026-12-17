
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  Bookmark,
  FileText,
  User,
  LogOut,
  ShieldCheck,
  BriefcaseBusiness,
  Bell,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

interface StudentUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
}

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

function StudentDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState<StudentUser | null>(null);
  const [internshipCount, setInternshipCount] = useState(0);
  const [savedCount, setSavedCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);
  const [internshipLoading, setInternshipLoading] = useState(true);
  const [internshipError, setInternshipError] = useState("");

  // Check student authentication
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("access_token");

    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser: StudentUser = JSON.parse(savedUser);

      if (parsedUser.role !== "student") {
        navigate("/login");
        return;
      }

      setUser(parsedUser);
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("access_token");
      navigate("/login");
    }
  }, [navigate]);

  // Get saved internship count
  useEffect(() => {
    function updateSavedCount() {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem("user") || "null"
        );

        const userId = savedUser?.id ?? savedUser?.email ?? "guest";

        const saved = localStorage.getItem(
          `interntrust_saved_internships_${userId}`
        );

        const savedList: Internship[] = saved ? JSON.parse(saved) : [];

        setSavedCount(savedList.length);
      } catch {
        setSavedCount(0);
      }
    }

    updateSavedCount();

    window.addEventListener("focus", updateSavedCount);

    return () => {
      window.removeEventListener("focus", updateSavedCount);
    };
  }, []);

  // Fetch verified internships from backend
  useEffect(() => {
    async function fetchInternships() {
      try {
        const response = await fetch(
          "https://interntrust.onrender.com/public/internships/"
        );

        if (!response.ok) {
          throw new Error("Unable to load internships");
        }

        const data: Internship[] = await response.json();

        setInternshipCount(data.length);
        setInternshipError("");
      } catch (error) {
        setInternshipError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setInternshipLoading(false);
      }
    }

    fetchInternships();
  }, []);

  // Fetch student's application count
  useEffect(() => {
    async function fetchApplicationCount() {
      const token = localStorage.getItem("access_token");

      if (!token) return;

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
          throw new Error("Unable to load application count");
        }

        const data = await response.json();

        setApplicationCount(data.length);
      } catch (error) {
        console.error("Application count error:", error);
      }
    }

    fetchApplicationCount();
  }, []);

  // Logout
  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  if (!user) {
    return <div className="p-10">Loading dashboard...</div>;
  }

  // Sidebar menu items
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/student-dashboard",
    },
    {
      name: "Browse Internships",
      icon: Search,
      path: "/internships",
    },
    {
      name: "Saved Internships",
      icon: Bookmark,
      path: "/saved-internships",
    },
    {
      name: "My Applications",
      icon: FileText,
      path: "/my-applications",
    },
    {
      name: "My Profile",
      icon: User,
      path: "/student-profile",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white p-6 md:flex">

        <Link to="/" className="text-2xl font-extrabold text-blue-950">
          InternTrust<span className="text-teal-500">.</span>
        </Link>

        <p className="mt-10 text-xs font-bold uppercase tracking-wider text-slate-400">
          Menu
        </p>

        <nav className="mt-4 flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.path === "/student-dashboard";

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => navigate(item.path)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                  isActive
                    ? "bg-blue-950 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Topbar */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-5 md:px-10">

          <div>
            <p className="text-sm text-slate-500">Student Portal</p>
            <h2 className="font-bold text-blue-950">Dashboard</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="rounded-full bg-slate-100 p-2 text-slate-600">
              <Bell size={20} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-700">
              {user.full_name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-5 md:p-10">

          {/* Welcome Section */}
          <section className="rounded-3xl bg-gradient-to-r from-blue-950 to-blue-800 p-8 text-white">

            <p className="text-sm font-medium text-teal-300">
              Welcome to InternTrust
            </p>

            <h1 className="mt-3 text-3xl font-extrabold">
              Hello, {user.full_name}!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
              Find genuine internships, explore career opportunities,
              and take the next step towards your professional journey.
            </p>

            <button
              onClick={() => navigate("/internships")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-white hover:bg-teal-400"
            >
              Explore Internships <ArrowRight size={18} />
            </button>
          </section>

          {/* Statistics */}
          <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {/* Verified Internships - Clickable */}
            <button
              type="button"
              onClick={() => navigate("/internships")}
              className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Verified Internships
                </p>

                <ShieldCheck className="text-teal-600" size={23} />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950">
                {internshipLoading ? "..." : internshipCount}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                {internshipError || "Genuine verified opportunities · View all →"}
              </p>
            </button>

            {/* Saved Internships */}
            <button
              type="button"
              onClick={() => navigate("/saved-internships")}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Saved Internships
                </p>

                <Bookmark className="text-amber-500" size={23} />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950">
                {savedCount}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                Your saved opportunities · View all →
              </p>
            </button>

            {/* My Applications */}
            <button
              type="button"
              onClick={() => navigate("/my-applications")}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  My Applications
                </p>

                <BriefcaseBusiness className="text-blue-600" size={23} />
              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-blue-950">
                {applicationCount}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                Track your applications · View all →
              </p>
            </button>

          </section>

          {/* Getting Started */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-7">

            <h2 className="text-xl font-extrabold text-blue-950">
              Get Started
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Complete these steps to make the most of InternTrust.
            </p>

            <div className="mt-6 space-y-4">

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-teal-600" size={22} />

                <span className="text-sm font-medium text-slate-700">
                  Create your InternTrust account
                </span>

                <span className="ml-auto text-xs font-bold text-teal-600">
                  Completed
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate("/student-profile")}
                className="flex w-full items-center gap-3 text-left"
              >
                <User className="text-slate-400" size={22} />

                <span className="text-sm font-medium text-slate-700">
                  Complete your student profile
                </span>

                <span className="ml-auto text-xs text-blue-600">
                  Complete now →
                </span>
              </button>

              <div className="flex items-center gap-3">
                <Search className="text-slate-400" size={22} />

                <span className="text-sm font-medium text-slate-700">
                  Explore verified internships
                </span>

                <span className="ml-auto text-xs text-slate-400">
                  Pending
                </span>
              </div>

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
