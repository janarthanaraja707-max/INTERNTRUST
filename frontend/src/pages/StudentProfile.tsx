
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  GraduationCap,
  Save,
  BookOpen,
  Code,
  CalendarDays,
  FileText,
} from "lucide-react";

interface StudentProfileData {
  id: number;
  user_id: number;
  college: string | null;
  degree: string | null;
  graduation_year: number | null;
  skills: string | null;
  resume_path: string | null;
  interests: string | null;
}

function StudentProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<StudentProfileData | null>(null);
  const [college, setCollege] = useState("");
  const [degree, setDegree] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user.role !== "student") {
        navigate("/login");
        return;
      }

      fetchProfile();
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("access_token");
      navigate("/login");
    }
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(
        "https://interntrust.onrender.com/student-profile/",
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

      if (response.status === 404) {
        setProfile(null);
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load student profile.");
      }

      const data: StudentProfileData = await response.json();

      setProfile(data);
      setCollege(data.college || "");
      setDegree(data.degree || "");
      setGraduationYear(
        data.graduation_year?.toString() || ""
      );
      setSkills(data.skills || "");
      setInterests(data.interests || "");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setMessage("");

    let year: number | null = null;

    if (graduationYear.trim()) {
      year = Number(graduationYear);

      if (
        !Number.isInteger(year) ||
        year < 2000 ||
        year > 2100
      ) {
        setError("Enter a valid graduation year.");
        return;
      }
    }

    setSaving(true);

    try {
      const response = await fetch(
        "https://interntrust.onrender.com/student-profile/",
        {
          method: profile ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            college: college.trim() || null,
            degree: degree.trim() || null,
            graduation_year: year,
            skills: skills.trim() || null,
            interests: interests.trim() || null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to save profile.");
      }

      setProfile(data);
      setMessage(
        profile
          ? "Student profile updated successfully!"
          : "Student profile created successfully!"
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading student profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate("/student-dashboard")}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="bg-blue-950 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-3 rounded-xl">
                <UserRound size={26} />
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  Student Profile
                </h1>
                <p className="text-blue-200 text-sm mt-1">
                  Manage your academic and professional details
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <GraduationCap size={17} />
                College Name
              </label>

              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="Enter your college name"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <BookOpen size={17} />
                Degree
              </label>

              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                placeholder="Example: B.Tech Information Technology"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <CalendarDays size={17} />
                Graduation Year
              </label>

              <input
                type="number"
                min="2000"
                max="2100"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                placeholder="Example: 2028"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <Code size={17} />
                Skills
              </label>

              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                rows={3}
                placeholder="Example: Java, Python, HTML, CSS"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Interests
              </label>

              <textarea
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                rows={3}
                placeholder="Example: Cloud Computing, AI, Web Development"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {profile?.resume_path && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <FileText size={18} />
                Resume: {profile.resume_path}
              </div>
            )}

            {error && (
              <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                {error}
              </p>
            )}

            {message && (
              <p className="bg-green-50 text-green-700 p-3 rounded-lg text-sm">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
            >
              <Save size={18} />
              {saving
                ? "Saving..."
                : profile
                  ? "Update Profile"
                  : "Create Profile"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
