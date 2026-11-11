import { Link } from "react-router-dom";
import {
  Sparkles,
  FileText,
  Zap,
  Layout,
  Download,
  CheckCircle2,
  ArrowRight,
  Wand2,
  Briefcase,
  GraduationCap,
  Star,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-10 h-72 w-72 animate-float rounded-full bg-brand-200/40 blur-3xl" />
          <div className="absolute right-1/4 top-40 h-96 w-96 rounded-full bg-brand-100/50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-slide-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-medium text-brand-700 shadow-sm">
                <Sparkles size={16} />
                AI-Powered Resume Builder
              </div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Build a <span className="gradient-text">standout resume</span> in minutes
              </h1>
              <p className="mt-6 max-w-lg text-lg text-gray-600">
                Create a professional, ATS-friendly resume with our AI-powered builder.
                Choose a template, fill in your details, and download — all in one place.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to={user ? "/dashboard" : "/signup"} className="btn-primary">
                  {user ? "Go to Dashboard" : "Start for Free"}
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn-secondary">
                  <FileText size={18} />
                  View Demo
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-brand-600" />
                  No credit card needed
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-brand-600" />
                  Free templates
                </div>
              </div>
            </div>

            {/* Hero preview card */}
            <div className="relative animate-slide-up lg:pl-8">
              <div className="card overflow-hidden p-0 shadow-2xl shadow-brand-200/40">
                <div className="bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-4">
                  <div className="flex items-center gap-2 text-white">
                    <Wand2 size={20} />
                    <span className="font-semibold">AI Resume Generator</span>
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <p className="text-xs font-medium text-gray-400">FULL NAME</p>
                    <p className="text-lg font-bold text-gray-900">Jane Doe</p>
                    <p className="text-sm text-brand-600">Senior Product Designer</p>
                  </div>
                  <div className="h-px bg-gray-100" />
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase text-gray-400">Experience</p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Briefcase size={16} className="mt-0.5 text-brand-500" />
                        <div>
                          <p className="text-sm font-semibold text-gray-800">Lead Designer — Acme Corp</p>
                          <p className="text-xs text-gray-500">2022 — Present</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <GraduationCap size={16} className="mt-0.5 text-brand-500" />
                        <div>
                          <p className="text-sm font-semibold text-gray-800">B.A. Design — Stanford</p>
                          <p className="text-xs text-gray-500">2016 — 2020</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase text-gray-400">Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {["Figma", "UI/UX", "Prototyping", "Research", "Design Systems"].map((s) => (
                        <span key={s} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 hidden rounded-2xl bg-white px-4 py-3 shadow-lg sm:block">
                <div className="flex items-center gap-2">
                  <Star size={18} className="fill-brand-500 text-brand-500" />
                  <span className="text-sm font-bold text-gray-900">4.9/5</span>
                  <span className="text-xs text-gray-400">rated by 10k+ users</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to land your dream job
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Powerful features designed to make resume building effortless and professional.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Wand2, title: "AI Writing Assistant", desc: "Generate compelling summaries and bullet points with a single click." },
            { icon: Layout, title: "Professional Templates", desc: "Choose from modern, minimal, and creative templates — all ATS-friendly." },
            { icon: Zap, title: "Instant Preview", desc: "See changes in real-time as you type. No more guessing how it looks." },
            { icon: Download, title: "PDF Export", desc: "Download your resume as a polished PDF ready to share with employers." },
            { icon: FileText, title: "Multiple Resumes", desc: "Create and manage multiple resumes tailored to different job applications." },
            { icon: Sparkles, title: "Smart Suggestions", desc: "Get tips and suggestions to improve your resume content and structure." },
          ].map((f) => (
            <div key={f.title} className="card p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-100">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <f.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-brand-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How it works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Three simple steps to your perfect resume.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "Pick a template", desc: "Choose from our collection of professionally designed templates." },
              { step: "02", title: "Fill in details", desc: "Add your experience, education, and skills with AI assistance." },
              { step: "03", title: "Download & apply", desc: "Export your resume as PDF and start applying to jobs." },
            ].map((s) => (
              <div key={s.step} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-xl font-bold text-white shadow-lg shadow-brand-600/30">
                  {s.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-14 text-center shadow-2xl shadow-brand-300/40">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-10 top-5 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-5 right-10 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to build your resume?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">
            Join thousands of job seekers who landed their dream jobs with ResumeAI.
          </p>
          <Link
            to={user ? "/dashboard" : "/signup"}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-brand-700 shadow-lg transition-all hover:bg-brand-50 active:scale-95"
          >
            {user ? "Go to Dashboard" : "Get Started — It's Free"}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
