
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Globe,
  MapPin,
  Save,
  ShieldCheck,
} from "lucide-react";

interface CompanyProfile {
  id: number;
  user_id: number;
  company_name: string;
  description: string | null;
  website: string | null;
  location: string | null;
  is_verified: boolean;
}

function CompanyProfilePage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(user);

      if (parsedUser.role !== "company") {
        navigate("/login");
        return;
      }
    } catch {
      navigate("/login");
      return;
    }

    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(
        "https://interntrust.onrender.com/company-profile/",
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
        throw new Error("Unable to load company profile.");
      }

      const data: CompanyProfile = await response.json();

      setProfile(data);
      setCompanyName(data.company_name || "");
      setDescription(data.description || "");
      setWebsite(data.website || "");
      setLocation(data.location || "");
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

    if (!companyName.trim()) {
      setError("Company name is required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "https://interntrust.onrender.com/company-profile/",
        {
          method: profile ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            company_name: companyName.trim(),
            description: description.trim() || null,
            website: website.trim() || null,
            location: location.trim() || null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to save company profile.");
      }

      setProfile(data);
      setMessage(
        profile
          ? "Company profile updated successfully!"
          : "Company profile created successfully!"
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
        <p className="text-slate-600">Loading company profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate("/company-dashboard")}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-3 rounded-xl">
                <Building2 size={26} />
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  Company Profile
                </h1>
                <p className="text-slate-300 text-sm mt-1">
                  Manage your company information
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {profile && (
              <div className="flex items-center gap-2 text-sm">
                <ShieldCheck
                  size={20}
                  className={
                    profile.is_verified
                      ? "text-green-600"
                      : "text-amber-600"
                  }
                />
                <span className="font-medium text-slate-700">
                  Verification Status:
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    profile.is_verified
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {profile.is_verified ? "Verified" : "Not Verified"}
                </span>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                placeholder="Enter company name"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Company Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe your company..."
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <Globe size={16} />
                Website
              </label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://example.com"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <MapPin size={16} />
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, State"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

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

export default CompanyProfilePage;
