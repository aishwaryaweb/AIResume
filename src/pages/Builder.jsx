import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Plus,
  Trash2,
  Eye,
  Save,
  Sparkles,
  ArrowLeft,
  Wand2,
} from "lucide-react";
import { useResume } from "../context/ResumeContext";

const TABS = [
  { id: "personal", label: "Personal", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderGit2 },
];

export default function Builder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getResume, updateResume, createResume } = useResume();

  const [resume, setResume] = useState(null);
  const [activeTab, setActiveTab] = useState("personal");
  const [title, setTitle] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let r = id ? getResume(id) : null;
    if (!r) {
      r = createResume();
      navigate(`/builder/${r.id}`, { replace: true });
      return;
    }
    setResume(r);
    setTitle(r.title);
  }, [id]);

  function patch(data) {
    setResume((prev) => ({ ...prev, ...data }));
  }

  function handleSave() {
    if (!resume) return;
    updateResume(resume.id, { ...resume, title });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleAIGenerate() {
    if (!resume) return;
    setAiLoading(true);
    setTimeout(() => {
      const generated = generateAISummary(resume.personal);
      patch({ personal: { ...resume.personal, summary: generated } });
      setAiLoading(false);
    }, 1200);
  }

  if (!resume) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-brand-50 hover:text-brand-600"
          >
            <ArrowLeft size={18} />
          </button>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-transparent px-2 py-1.5 text-lg font-bold text-gray-900 transition-colors hover:border-gray-200 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(`/preview/${resume.id}`)} className="btn-secondary !py-2.5">
            <Eye size={16} /> Preview
          </button>
          <button onClick={handleSave} className="btn-primary !py-2.5">
            <Save size={16} /> {saved ? "Saved!" : "Save"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Form area */}
        <div className="lg:col-span-3">
          {/* Tabs */}
          <div className="card mb-4 flex flex-wrap gap-1 p-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-brand-600 text-white shadow-md shadow-brand-600/20"
                    : "text-gray-600 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="card p-6">
            {activeTab === "personal" && (
              <PersonalForm resume={resume} patch={patch} onAIGenerate={handleAIGenerate} aiLoading={aiLoading} />
            )}
            {activeTab === "experience" && <ExperienceForm resume={resume} patch={patch} />}
            {activeTab === "education" && <EducationForm resume={resume} patch={patch} />}
            {activeTab === "skills" && <SkillsForm resume={resume} patch={patch} />}
            {activeTab === "projects" && <ProjectsForm resume={resume} patch={patch} />}
          </div>
        </div>

        {/* Live preview */}
        <div className="lg:col-span-2">
          <div className="sticky top-20">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500">
              <Eye size={16} /> Live Preview
            </div>
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4 shadow-sm">
              <div className="rounded-lg bg-white p-5 shadow-sm">
                <ResumeMiniPreview resume={resume} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Personal Info ---------- */
function PersonalForm({ resume, patch, onAIGenerate, aiLoading }) {
  const p = resume.personal;
  function set(key, val) {
    patch({ personal: { ...p, [key]: val } });
  }
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name">
          <input className="input-field" value={p.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Jane Doe" />
        </Field>
        <Field label="Job Title">
          <input className="input-field" value={p.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} placeholder="Senior Product Designer" />
        </Field>
        <Field label="Email">
          <input className="input-field" value={p.email} onChange={(e) => set("email", e.target.value)} placeholder="jane@example.com" />
        </Field>
        <Field label="Phone">
          <input className="input-field" value={p.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+1 555 000 0000" />
        </Field>
        <Field label="Location">
          <input className="input-field" value={p.location} onChange={(e) => set("location", e.target.value)} placeholder="San Francisco, CA" />
        </Field>
        <Field label="Website">
          <input className="input-field" value={p.website} onChange={(e) => set("website", e.target.value)} placeholder="janedoe.com" />
        </Field>
      </div>

      <Field label="Professional Summary">
        <div className="relative">
          <textarea
            className="input-field min-h-[100px] resize-y pr-32"
            value={p.summary}
            onChange={(e) => set("summary", e.target.value)}
            placeholder="A brief summary of your professional background and key achievements..."
          />
          <button
            onClick={onAIGenerate}
            disabled={aiLoading}
            className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
          >
            {aiLoading ? (
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              <Sparkles size={13} />
            )}
            {aiLoading ? "Generating..." : "AI Write"}
          </button>
        </div>
        {aiLoading && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-brand-600">
            <Wand2 size={13} className="animate-pulse" />
            AI is crafting your summary...
          </p>
        )}
      </Field>
    </div>
  );
}

/* ---------- Experience ---------- */
function ExperienceForm({ resume, patch }) {
  function add() {
    patch({
      experience: [...resume.experience, { id: crypto.randomUUID(), company: "", role: "", startDate: "", endDate: "", description: "" }],
    });
  }
  function update(itemId, key, val) {
    patch({ experience: resume.experience.map((e) => (e.id === itemId ? { ...e, [key]: val } : e)) });
  }
  function remove(itemId) {
    patch({ experience: resume.experience.filter((e) => e.id !== itemId) });
  }
  return (
    <div className="space-y-4">
      {resume.experience.length === 0 && (
        <EmptyHint text="No experience added yet. Click below to add your first role." />
      )}
      {resume.experience.map((exp) => (
        <div key={exp.id} className="rounded-xl border border-gray-100 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Experience Entry</span>
            <button onClick={() => remove(exp.id)} className="text-gray-400 hover:text-red-600">
              <Trash2 size={16} />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Company"><input className="input-field" value={exp.company} onChange={(e) => update(exp.id, "company", e.target.value)} placeholder="Acme Corp" /></Field>
            <Field label="Role"><input className="input-field" value={exp.role} onChange={(e) => update(exp.id, "role", e.target.value)} placeholder="Software Engineer" /></Field>
            <Field label="Start Date"><input className="input-field" value={exp.startDate} onChange={(e) => update(exp.id, "startDate", e.target.value)} placeholder="Jan 2022" /></Field>
            <Field label="End Date"><input className="input-field" value={exp.endDate} onChange={(e) => update(exp.id, "endDate", e.target.value)} placeholder="Present" /></Field>
          </div>
          <Field label="Description">
            <textarea className="input-field mt-3 min-h-[70px] resize-y" value={exp.description} onChange={(e) => update(exp.id, "description", e.target.value)} placeholder="Describe your responsibilities and achievements..." />
          </Field>
        </div>
      ))}
      <AddButton onClick={add} label="Add Experience" />
    </div>
  );
}

/* ---------- Education ---------- */
function EducationForm({ resume, patch }) {
  function add() {
    patch({ education: [...resume.education, { id: crypto.randomUUID(), institution: "", degree: "", field: "", startDate: "", endDate: "" }] });
  }
  function update(itemId, key, val) {
    patch({ education: resume.education.map((e) => (e.id === itemId ? { ...e, [key]: val } : e)) });
  }
  function remove(itemId) {
    patch({ education: resume.education.filter((e) => e.id !== itemId) });
  }
  return (
    <div className="space-y-4">
      {resume.education.length === 0 && <EmptyHint text="No education added yet." />}
      {resume.education.map((edu) => (
        <div key={edu.id} className="rounded-xl border border-gray-100 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Education Entry</span>
            <button onClick={() => remove(edu.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={16} /></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Institution"><input className="input-field" value={edu.institution} onChange={(e) => update(edu.id, "institution", e.target.value)} placeholder="Stanford University" /></Field>
            <Field label="Degree"><input className="input-field" value={edu.degree} onChange={(e) => update(edu.id, "degree", e.target.value)} placeholder="B.A." /></Field>
            <Field label="Field of Study"><input className="input-field" value={edu.field} onChange={(e) => update(edu.id, "field", e.target.value)} placeholder="Computer Science" /></Field>
            <Field label="Start Date"><input className="input-field" value={edu.startDate} onChange={(e) => update(edu.id, "startDate", e.target.value)} placeholder="2016" /></Field>
            <Field label="End Date"><input className="input-field" value={edu.endDate} onChange={(e) => update(edu.id, "endDate", e.target.value)} placeholder="2020" /></Field>
          </div>
        </div>
      ))}
      <AddButton onClick={add} label="Add Education" />
    </div>
  );
}

/* ---------- Skills ---------- */
function SkillsForm({ resume, patch }) {
  const [skill, setSkill] = useState("");
  function add() {
    const trimmed = skill.trim();
    if (!trimmed) return;
    if (resume.skills.includes(trimmed)) return;
    patch({ skills: [...resume.skills, trimmed] });
    setSkill("");
  }
  function remove(s) {
    patch({ skills: resume.skills.filter((x) => x !== s) });
  }
  function handleKey(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          className="input-field"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          onKeyDown={handleKey}
          placeholder="e.g. JavaScript, Figma, Project Management"
        />
        <button onClick={add} className="btn-primary !px-4 !py-3">
          <Plus size={18} />
        </button>
      </div>
      {resume.skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {resume.skills.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 py-1.5 pl-3 pr-2 text-sm font-medium text-brand-700">
              {s}
              <button onClick={() => remove(s)} className="flex h-5 w-5 items-center justify-center rounded-full text-brand-400 hover:bg-brand-200 hover:text-brand-700">
                ×
              </button>
            </span>
          ))}
        </div>
      ) : (
        <EmptyHint text="No skills added yet. Type a skill and press Enter or click +." />
      )}
    </div>
  );
}

/* ---------- Projects ---------- */
function ProjectsForm({ resume, patch }) {
  function add() {
    patch({ projects: [...resume.projects, { id: crypto.randomUUID(), name: "", description: "", url: "" }] });
  }
  function update(itemId, key, val) {
    patch({ projects: resume.projects.map((p) => (p.id === itemId ? { ...p, [key]: val } : p)) });
  }
  function remove(itemId) {
    patch({ projects: resume.projects.filter((p) => p.id !== itemId) });
  }
  return (
    <div className="space-y-4">
      {resume.projects.length === 0 && <EmptyHint text="No projects added yet." />}
      {resume.projects.map((proj) => (
        <div key={proj.id} className="rounded-xl border border-gray-100 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Project Entry</span>
            <button onClick={() => remove(proj.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={16} /></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Project Name"><input className="input-field" value={proj.name} onChange={(e) => update(proj.id, "name", e.target.value)} placeholder="Portfolio Website" /></Field>
            <Field label="URL"><input className="input-field" value={proj.url} onChange={(e) => update(proj.id, "url", e.target.value)} placeholder="github.com/..." /></Field>
          </div>
          <Field label="Description">
            <textarea className="input-field mt-3 min-h-[70px] resize-y" value={proj.description} onChange={(e) => update(proj.id, "description", e.target.value)} placeholder="Describe what you built and your role..." />
          </Field>
        </div>
      ))}
      <AddButton onClick={add} label="Add Project" />
    </div>
  );
}

/* ---------- Shared UI helpers ---------- */
function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
}

function AddButton({ onClick, label }) {
  return (
    <button onClick={onClick} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-200 py-3 text-sm font-semibold text-brand-600 transition-colors hover:border-brand-400 hover:bg-brand-50">
      <Plus size={16} /> {label}
    </button>
  );
}

function EmptyHint({ text }) {
  return <p className="rounded-xl bg-gray-50 px-4 py-6 text-center text-sm text-gray-400">{text}</p>;
}

/* ---------- AI mock generator ---------- */
function generateAISummary(personal) {
  const name = personal.fullName || "the candidate";
  const title = personal.jobTitle || "professional";
  const summaries = [
    `Results-driven ${title} with a proven track record of delivering high-impact solutions. Passionate about leveraging expertise to drive growth and innovation. Seeking to bring strong analytical and collaborative skills to a forward-thinking team.`,
    `Dynamic ${title} with extensive experience building scalable solutions and leading cross-functional initiatives. Known for combining technical depth with strategic thinking to deliver measurable results. ${name} is eager to contribute to a high-performing organization.`,
    `Detail-oriented ${title} dedicated to excellence and continuous improvement. Adept at translating complex requirements into actionable deliverables. Committed to professional growth and making a meaningful impact in every role.`,
  ];
  return summaries[Math.floor(Math.random() * summaries.length)];
}

/* ---------- Mini Preview (builder sidebar) ---------- */
function ResumeMiniPreview({ resume }) {
  const p = resume.personal;
  return (
    <div className="text-xs">
      {p.fullName ? (
        <div className="border-b-2 border-brand-600 pb-2">
          <p className="text-base font-bold text-gray-900">{p.fullName}</p>
          {p.jobTitle && <p className="text-brand-600">{p.jobTitle}</p>}
          <div className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-gray-500">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>• {p.phone}</span>}
            {p.location && <span>• {p.location}</span>}
          </div>
        </div>
      ) : (
        <div className="border-b-2 border-brand-600 pb-2">
          <p className="text-base font-bold text-gray-300">Your Name</p>
          <p className="text-brand-300">Job Title</p>
        </div>
      )}

      {p.summary && (
        <div className="mt-2">
          <p className="mb-1 text-[10px] font-bold uppercase text-brand-600">Summary</p>
          <p className="text-gray-600">{p.summary}</p>
        </div>
      )}

      {resume.experience.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[10px] font-bold uppercase text-brand-600">Experience</p>
          {resume.experience.map((e) => (
            <div key={e.id} className="mb-1.5">
              <p className="font-semibold text-gray-800">{e.role || "Role"} — {e.company || "Company"}</p>
              <p className="text-[10px] text-gray-400">{e.startDate} — {e.endDate}</p>
              {e.description && <p className="text-gray-600">{e.description}</p>}
            </div>
          ))}
        </div>
      )}

      {resume.education.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[10px] font-bold uppercase text-brand-600">Education</p>
          {resume.education.map((e) => (
            <div key={e.id} className="mb-1">
              <p className="font-semibold text-gray-800">{e.degree} {e.field}</p>
              <p className="text-[10px] text-gray-500">{e.institution} • {e.startDate} — {e.endDate}</p>
            </div>
          ))}
        </div>
      )}

      {resume.skills.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[10px] font-bold uppercase text-brand-600">Skills</p>
          <div className="flex flex-wrap gap-1">
            {resume.skills.map((s) => (
              <span key={s} className="rounded bg-brand-50 px-1.5 py-0.5 text-brand-700">{s}</span>
            ))}
          </div>
        </div>
      )}

      {resume.projects.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[10px] font-bold uppercase text-brand-600">Projects</p>
          {resume.projects.map((proj) => (
            <div key={proj.id} className="mb-1">
              <p className="font-semibold text-gray-800">{proj.name}</p>
              {proj.description && <p className="text-gray-600">{proj.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
