

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  GraduationCap,
  Building2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { registerUser } from "../services/api";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "company">("student");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await registerUser({
        full_name: fullName,
        email: email,
        password: password,
        role: role,
      });

      setSuccess("Account created successfully! You can now login.");

      setFullName("");
      setEmail("");
      setPassword("");
      setRole("student");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

        <Link to="/" className="text-2xl font-extrabold text-blue-950">
          InternTrust<span className="text-teal-500">.</span>
        </Link>

        <div className="mt-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
            <ShieldCheck size={30} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-blue-950">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Join InternTrust and discover genuine opportunities.
          </p>
        </div>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4">
              <User size={19} className="text-slate-400" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4">
              <Mail size={19} className="text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4">
              <Lock size={19} className="text-slate-400" />
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full py-3 outline-none"
              />
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Minimum 8 characters
            </p>
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              Select Account Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-semibold transition ${
                  role === "student"
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-slate-300 text-slate-600"
                }`}
              >
                <GraduationCap size={20} />
                Student
              </button>

              <button
                type="button"
                onClick={() => setRole("company")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-semibold transition ${
                  role === "company"
                    ? "border-teal-500 bg-teal-50 text-teal-700"
                    : "border-slate-300 text-slate-600"
                }`}
              >
                <Building2 size={20} />
                Company
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {success && (
            <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
              <div className="mt-2">
                <Link to="/login" className="font-bold underline">
                  Go to Login
                </Link>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 py-4 font-bold text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
            {!loading && <ArrowRight size={19} />}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-teal-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
