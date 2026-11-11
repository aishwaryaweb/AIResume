import { useNavigate } from "react-router-dom";
import {
  Plus,
  FileText,
  Eye,
  Trash2,
  Calendar,
  Sparkles,
  TrendingUp,
  Clock,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useResume } from "../context/ResumeContext";

export default function Dashboard() {
  const { user } = useAuth();
  const { resumes, createResume, deleteResume } = useResume();
  const navigate = useNavigate();

  function handleCreate() {
    const r = createResume();
    navigate(`/builder/${r.id}`);
  }

  function handleDelete(id, e) {
    e.stopPropagation();
    deleteResume(id);
  }

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Welcome back, <span className="gradient-text">{user?.name}</span>
          </h1>
          <p className="mt-1 text-gray-600">Manage your resumes and create new ones.</p>
        </div>
        <button onClick={handleCreate} className="btn-primary">
          <Plus size={18} />
          New Resume
        </button>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Resumes</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{resumes.length}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <FileText size={22} />
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">AI Generations</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">0</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <Sparkles size={22} />
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Profile Strength</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {resumes.length > 0 ? "85%" : "0%"}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <TrendingUp size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Resumes grid */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Your Resumes</h2>
      </div>

      {resumes.length === 0 ? (
        <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
            <FileText size={32} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">No resumes yet</h3>
          <p className="mt-1 max-w-sm text-sm text-gray-500">
            Create your first resume to get started. It only takes a few minutes.
          </p>
          <button onClick={handleCreate} className="btn-primary mt-6">
            <Plus size={18} />
            Create Your First Resume
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              onClick={() => navigate(`/builder/${resume.id}`)}
              className="card group cursor-pointer p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-100"
            >
              <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100">
                <FileText size={48} className="text-brand-300" />
              </div>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-gray-900">{resume.title}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock size={12} />
                    Updated {new Date(resume.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <button
                  onClick={(e) => handleDelete(resume.id, e)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600"
                  aria-label="Delete resume"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/builder/${resume.id}`); }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                >
                  <FileText size={14} /> Edit
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/preview/${resume.id}`); }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <Eye size={14} /> Preview
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
