
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  LogOut,
  Globe,
  MapPin,
  FileText,
  LayoutDashboard,
  AlertCircle,
  BriefcaseBusiness,
  Wallet,
} from "lucide-react";

import {
  getPendingCompanies,
  approveCompany,
  rejectCompany,
  getPendingInternships,
  approveInternship,
  rejectInternship,
  type CompanyData,
  type InternshipData,
} from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState<CompanyData[]>([]);
  const [internships, setInternships] = useState<InternshipData[]>([]);

  const [companyLoading, setCompanyLoading] = useState(true);
  const [internshipLoading, setInternshipLoading] = useState(true);

  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // CHECK ADMIN LOGIN
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(userData);

      if (user.role !== "admin") {
        navigate("/login");
        return;
      }

      fetchPendingCompanies();
      fetchPendingInternships();
    } catch {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  }, [navigate]);

  // FETCH PENDING COMPANIES
  async function fetchPendingCompanies() {
    setCompanyLoading(true);
    setError("");

    try {
      const data = await getPendingCompanies();
      setCompanies(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load companies"
      );
    } finally {
      setCompanyLoading(false);
    }
  }

  // FETCH PENDING INTERNSHIPS
  async function fetchPendingInternships() {
    setInternshipLoading(true);
    setError("");

    try {
      const data = await getPendingInternships();
      setInternships(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load internships"
      );
    } finally {
      setInternshipLoading(false);
    }
  }

  // APPROVE OR REJECT COMPANY
  async function handleCompanyAction(
    companyId: number,
    action: "approve" | "reject"
  ) {
    const company = companies.find((item) => item.id === companyId);
    if (!company) return;

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${company.company_name}?`
    );

    if (!confirmed) return;

    setActionLoading(`company-${companyId}`);
    setError("");
    setSuccess("");

    try {
      if (action === "approve") {
        await approveCompany(companyId);
        setSuccess(`${company.company_name} approved successfully.`);
      } else {
        await rejectCompany(companyId);
        setSuccess(`${company.company_name} rejected.`);
      }

      setCompanies((previous) =>
        previous.filter((item) => item.id !== companyId)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : `Company ${action} failed`
      );
    } finally {
      setActionLoading(null);
    }
  }

  // APPROVE OR REJECT INTERNSHIP
  async function handleInternshipAction(
    internshipId: number,
    action: "approve" | "reject"
  ) {
    const internship = internships.find(
      (item) => item.id === internshipId
    );

    if (!internship) return;

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${internship.title}"?`
    );

    if (!confirmed) return;

    setActionLoading(`internship-${internshipId}`);
    setError("");
    setSuccess("");

    try {
      if (action === "approve") {
        await approveInternship(internshipId);
        setSuccess(`"${internship.title}" approved successfully.`);
      } else {
        await rejectInternship(internshipId);
        setSuccess(`"${internship.title}" rejected.`);
      }

      setInternships((previous) =>
        previous.filter((item) => item.id !== internshipId)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : `Internship ${action} failed`
      );
    } finally {
      setActionLoading(null);
    }
  }

  // ADMIN LOGOUT
  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* TOP NAVIGATION */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-950 text-white">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-blue-950">
                InternTrust<span className="text-teal-500">.</span>
              </h1>
              <p className="text-xs font-medium text-slate-500">
                Administration Panel
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-5 py-10">

        {/* PAGE HEADING */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-600">
            <LayoutDashboard size={17} />
            Admin Dashboard
          </div>

          <h2 className="text-3xl font-extrabold text-blue-950">
            Welcome, Admin!
          </h2>

          <p className="mt-2 text-slate-500">
            Manage company and internship verification on InternTrust.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Pending Companies
            </p>
            <h3 className="mt-3 text-3xl font-extrabold text-blue-950">
              {companies.length}
            </h3>
            <Building2 className="mt-3 text-teal-600" size={24} />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Pending Internships
            </p>
            <h3 className="mt-3 text-3xl font-extrabold text-blue-950">
              {internships.length}
            </h3>
            <BriefcaseBusiness className="mt-3 text-teal-600" size={24} />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Verification System
            </p>
            <h3 className="mt-3 text-xl font-extrabold text-teal-600">
              Active
            </h3>
            <ShieldCheck className="mt-3 text-teal-600" size={24} />
          </div>

        </div>

        {/* GLOBAL SUCCESS MESSAGE */}
        {success && (
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle2 size={19} className="shrink-0" />
            {success}
          </div>
        )}

        {/* GLOBAL ERROR MESSAGE */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="shrink-0" />
            {error}
          </div>
        )}

        {/* COMPANY VERIFICATION */}
        <section className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Building2 className="text-teal-600" size={22} />
                <h3 className="text-xl font-extrabold text-blue-950">
                  Company Verification
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Review company profiles before approving them.
              </p>
            </div>

            <button
              onClick={fetchPendingCompanies}
              disabled={companyLoading}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={17} className={companyLoading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          {companyLoading ? (
            <div className="py-16 text-center">
              <RefreshCw size={30} className="mx-auto animate-spin text-teal-600" />
              <p className="mt-4 text-slate-500">Loading companies...</p>
            </div>
          ) : companies.length === 0 ? (
            <div className="py-16 text-center">
              <CheckCircle2 size={38} className="mx-auto text-teal-600" />
              <h4 className="mt-4 text-xl font-bold text-blue-950">
                No Pending Companies
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                All company verification requests have been processed.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {companies.map((company) => (
                <div key={company.id} className="p-6">
                  <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-lg font-extrabold text-blue-950">
                          {company.company_name}
                        </h4>
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                          Pending Verification
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {company.description || "No description provided."}
                      </p>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <MapPin size={17} className="text-teal-600" />
                          {company.location || "Location not provided"}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <FileText size={17} className="text-teal-600" />
                          Company ID: #{company.id}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <ShieldCheck size={17} className="text-teal-600" />
                          User ID: #{company.user_id}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Globe size={17} className="text-teal-600" />
                          {company.website ? (
                            <a
                              href={company.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all font-medium text-blue-700 hover:underline"
                            >
                              Visit Website
                            </a>
                          ) : (
                            "Website not provided"
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row lg:min-w-48 lg:flex-col">
                      <button
                        onClick={() => handleCompanyAction(company.id, "approve")}
                        disabled={actionLoading !== null}
                        className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700 disabled:opacity-50"
                      >
                        <CheckCircle2 size={18} />
                        {actionLoading === `company-${company.id}` ? "Processing..." : "Approve Company"}
                      </button>

                      <button
                        onClick={() => handleCompanyAction(company.id, "reject")}
                        disabled={actionLoading !== null}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <XCircle size={18} />
                        Reject Company
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* INTERNSHIP VERIFICATION */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <BriefcaseBusiness className="text-teal-600" size={22} />
                <h3 className="text-xl font-extrabold text-blue-950">
                  Internship Verification
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Review internship details before making them visible to students.
              </p>
            </div>

            <button
              onClick={fetchPendingInternships}
              disabled={internshipLoading}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={17} className={internshipLoading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          {internshipLoading ? (
            <div className="py-16 text-center">
              <RefreshCw size={30} className="mx-auto animate-spin text-teal-600" />
              <p className="mt-4 text-slate-500">Loading pending internships...</p>
            </div>
          ) : internships.length === 0 ? (
            <div className="py-16 text-center">
              <CheckCircle2 size={38} className="mx-auto text-teal-600" />
              <h4 className="mt-4 text-xl font-bold text-blue-950">
                No Pending Internships
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                New internship posts awaiting verification will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {internships.map((internship) => (
                <div key={internship.id} className="p-6">
                  <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-lg font-extrabold text-blue-950">
                          {internship.title}
                        </h4>
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                          Pending Verification
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {internship.description}
                      </p>

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Building2 size={17} className="text-teal-600" />
                          Company ID: #{internship.company_id}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <FileText size={17} className="text-teal-600" />
                          Internship ID: #{internship.id}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <MapPin size={17} className="text-teal-600" />
                          {internship.location || "Location not provided"}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <BriefcaseBusiness size={17} className="text-teal-600" />
                          {internship.internship_type}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Wallet size={17} className="text-teal-600" />
                          {internship.stipend || "Stipend not specified"}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock size={17} className="text-teal-600" />
                          {internship.duration || "Duration not specified"}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row lg:min-w-48 lg:flex-col">
                      <button
                        onClick={() => handleInternshipAction(internship.id, "approve")}
                        disabled={actionLoading !== null}
                        className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700 disabled:opacity-50"
                      >
                        <CheckCircle2 size={18} />
                        {actionLoading === `internship-${internship.id}` ? "Processing..." : "Approve Internship"}
                      </button>

                      <button
                        onClick={() => handleInternshipAction(internship.id, "reject")}
                        disabled={actionLoading !== null}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <XCircle size={18} />
                        Reject Internship
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <p className="mt-8 text-center text-xs text-slate-400">
          InternTrust Admin Panel · Company & Internship Verification
        </p>

      </main>
    </div>
  );
}

export default AdminDashboard;
