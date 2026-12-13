
import type { ReactNode } from "react";
import {
  ShieldCheck,
  Search,
  BriefcaseBusiness,
  BadgeCheck,
  Users,
  ArrowRight,
  CheckCircle2,
  Building2,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link to="/" className="text-2xl font-extrabold tracking-tight text-blue-950">
            InternTrust<span className="text-teal-500">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <Link to="/" className="hover:text-teal-600">Home</Link>
            <a href="#internships" className="hover:text-teal-600">Internships</a>
            <a href="#about" className="hover:text-teal-600">About Us</a>
            <a href="#how" className="hover:text-teal-600">How It Works</a>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden rounded-lg px-4 py-2 font-semibold text-blue-950 hover:bg-slate-100 sm:block">
              Login
            </Link>
            <Link to="/register" className="rounded-lg bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-600">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="overflow-hidden bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-700">
              <ShieldCheck size={17} />
              Your Trusted Internship Platform
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-blue-950 md:text-6xl">
              Find Genuine Internships.
              <span className="text-teal-600"> Build Your Future.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Stop worrying about fake internship offers.
              Discover verified opportunities, explore trusted companies
              and take the next step in your career.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#internships" className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-7 py-4 font-bold text-white shadow-lg transition hover:bg-teal-600">
                Explore Internships <ArrowRight size={19} />
              </a>

              <a href="#how" className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-bold text-blue-950 transition hover:bg-slate-100">
                How It Works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-600" size={18} />
                Verified opportunities
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-600" size={18} />
                Student focused
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-teal-100 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    InternTrust Platform
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-blue-950">
                    Your career starts here.
                  </h2>
                </div>

                <div className="rounded-2xl bg-teal-50 p-4 text-teal-600">
                  <GraduationCap size={35} />
                </div>
              </div>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
                  <div className="rounded-xl bg-blue-100 p-3 text-blue-800">
                    <Building2 size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-blue-950">Trusted Companies</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Company verification process
                    </p>
                  </div>

                  <BadgeCheck className="ml-auto text-teal-600" size={25} />
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
                  <div className="rounded-xl bg-teal-100 p-3 text-teal-700">
                    <BriefcaseBusiness size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-blue-950">Genuine Internships</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Reviewed before publishing
                    </p>
                  </div>

                  <ShieldCheck className="ml-auto text-teal-600" size={25} />
                </div>

                <div className="rounded-2xl bg-blue-950 p-5 text-white">
                  <p className="text-sm text-blue-200">Our Mission</p>
                  <p className="mt-2 text-lg font-bold">
                    Making internship discovery safer for every student.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Features */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-teal-600">
            Why InternTrust?
          </p>

          <h2 className="mt-4 text-4xl font-extrabold text-blue-950">
            Your Trust Comes First.
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            We help students make better internship decisions through
            verification and transparent information.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          <Feature
            icon={<ShieldCheck size={30} />}
            title="Verified Companies"
            description="Company details are reviewed before internship opportunities are approved."
          />

          <Feature
            icon={<BadgeCheck size={30} />}
            title="Genuine Opportunities"
            description="Only approved internship listings are displayed in public discovery."
          />

          <Feature
            icon={<Users size={30} />}
            title="Student Focused"
            description="Explore opportunities and make informed career decisions."
          />
        </div>
      </section>

      {/* Internship Preview */}
      <section id="internships" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-widest text-teal-600">
                Discover Opportunities
              </p>

              <h2 className="mt-3 text-4xl font-extrabold text-blue-950">
                Explore Internships
              </h2>

              <p className="mt-3 text-slate-500">
                Find opportunities that help you grow.
              </p>
            </div>

            <p className="text-sm text-slate-500">
              Live internship listings coming soon.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Search size={30} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-blue-950">
              Your Next Opportunity Is Waiting
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
              Verified internship listings will be loaded from our backend.
              Only approved opportunities will be shown here.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-teal-600">
            Simple Process
          </p>

          <h2 className="mt-3 text-4xl font-extrabold text-blue-950">
            How InternTrust Works
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          <Step
            number="01"
            title="Discover"
            description="Explore internship opportunities based on your interests and skills."
          />

          <Step
            number="02"
            title="Verify"
            description="Check the verification status of companies and internship listings."
          />

          <Step
            number="03"
            title="Apply"
            description="Choose suitable opportunities and move forward with confidence."
          />
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-950 px-8 py-16 text-center text-white">

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Ready to Find Your Next Internship?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-200">
            Start exploring opportunities and take control of your career journey.
          </p>

          <Link to="/register" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-4 font-bold text-white transition hover:bg-teal-400">
            Get Started <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

          <div>
            <h2 className="text-2xl font-extrabold">
              InternTrust<span className="text-teal-400">.</span>
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Find Genuine Internships. Build Your Future.
            </p>
          </div>

          <div className="text-sm text-slate-400">
            <p>Discover. Verify. Apply.</p>
            <p className="mt-3">© 2026 InternTrust. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

function Feature({ icon, title, description }: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="inline-flex rounded-xl bg-teal-50 p-4 text-teal-600">
        {icon}
      </div>

      <h3 className="mt-6 text-xl font-bold text-blue-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-500">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 p-8 text-center">
      <div className="text-4xl font-extrabold text-teal-500">{number}</div>
      <h3 className="mt-5 text-xl font-bold text-blue-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-500">{description}</p>
    </div>
  );
}

export default Home;
