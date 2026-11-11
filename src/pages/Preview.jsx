import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Edit3,
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Sparkles,
} from "lucide-react";
import { useResume } from "../context/ResumeContext";

export default function Preview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getResume } = useResume();
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const r = getResume(id);
    if (r) setResume(r);
  }, [id]);

  function handleDownload() {
    window.print();
  }

  if (!resume) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  const p = resume.personal;

  return (
    <div className="animate-fade-in mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toolbar */}
      <div className="no-print mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-brand-50 hover:text-brand-600"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{resume.title}</h1>
            <p className="text-sm text-gray-500">Resume Preview</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(`/builder/${resume.id}`)} className="btn-secondary !py-2.5">
            <Edit3 size={16} /> Edit
          </button>
          <button onClick={handleDownload} className="btn-primary !py-2.5">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {/* Resume document */}
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-8 shadow-xl shadow-brand-100/50 sm:p-12 print:shadow-none print:rounded-none">
          {/* Header */}
          <div className="border-b-3 border-brand-600 pb-6" style={{ borderBottomWidth: "3px" }}>
            <h1 className="text-3xl font-extrabold text-gray-900">
              {p.fullName || "Your Name"}
            </h1>
            {p.jobTitle && (
              <p className="mt-1 text-lg font-medium text-brand-600">{p.jobTitle}</p>
            )}
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-500">
              {p.email && (
                <span className="inline-flex items-center gap-1.5">
                  <Mail size={14} className="text-brand-500" /> {p.email}
                </span>
              )}
              {p.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone size={14} className="text-brand-500" /> {p.phone}
                </span>
              )}
              {p.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-brand-500" /> {p.location}
                </span>
              )}
              {p.website && (
                <span className="inline-flex items-center gap-1.5">
                  <Globe size={14} className="text-brand-500" /> {p.website}
                </span>
              )}
            </div>
          </div>

          {/* Summary */}
          {p.summary && (
            <Section title="Professional Summary" icon={Sparkles}>
              <p className="text-sm leading-relaxed text-gray-700">{p.summary}</p>
            </Section>
          )}

          {/* Experience */}
          {resume.experience.length > 0 && (
            <Section title="Work Experience" icon={Briefcase}>
              <div className="space-y-4">
                {resume.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <h3 className="text-base font-bold text-gray-900">
                        {exp.role || "Role"}
                        {exp.company && <span className="text-brand-600"> — {exp.company}</span>}
                      </h3>
                      {(exp.startDate || exp.endDate) && (
                        <span className="text-xs font-medium text-gray-400">
                          {exp.startDate} — {exp.endDate}
                        </span>
                      )}
                    </div>
                    {exp.description && (
                      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-gray-700">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <Section title="Education" icon={GraduationCap}>
              <div className="space-y-3">
                {resume.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <h3 className="text-base font-bold text-gray-900">
                        {edu.degree} {edu.field}
                      </h3>
                      {(edu.startDate || edu.endDate) && (
                        <span className="text-xs font-medium text-gray-400">
                          {edu.startDate} — {edu.endDate}
                        </span>
                      )}
                    </div>
                    {edu.institution && (
                      <p className="text-sm text-brand-600">{edu.institution}</p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Skills */}
          {resume.skills.length > 0 && (
            <Section title="Skills" icon={Wrench}>
              <div className="flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <Section title="Projects" icon={FolderGit2}>
              <div className="space-y-3">
                {resume.projects.map((proj) => (
                  <div key={proj.id}>
                    <h3 className="text-base font-bold text-gray-900">{proj.name}</h3>
                    {proj.url && (
                      <a href={proj.url} className="text-xs text-brand-600 hover:underline">{proj.url}</a>
                    )}
                    {proj.description && (
                      <p className="mt-1 text-sm leading-relaxed text-gray-700">{proj.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Empty state */}
          {!p.fullName && !p.summary && resume.experience.length === 0 && resume.education.length === 0 && resume.skills.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-gray-400">Your resume is empty. Start adding content in the builder.</p>
              <button onClick={() => navigate(`/builder/${resume.id}`)} className="btn-primary mt-4">
                <Edit3 size={16} /> Go to Builder
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center gap-2">
        <Icon size={18} className="text-brand-600" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-brand-600">{title}</h2>
      </div>
      {children}
    </div>
  );
}
