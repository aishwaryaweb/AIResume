import { createContext, useContext, useEffect, useState } from "react";

const ResumeContext = createContext(null);

const emptyResume = {
  template: "modern",
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
};

function loadResumes() {
  const stored = localStorage.getItem("resumeai_resumes");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

export function ResumeProvider({ children }) {
  const [resumes, setResumes] = useState([]);
  const [activeResume, setActiveResume] = useState(null);

  useEffect(() => {
    setResumes(loadResumes());
  }, []);

  function persist(newResumes) {
    localStorage.setItem("resumeai_resumes", JSON.stringify(newResumes));
    setResumes(newResumes);
  }

  function createResume() {
    const newResume = {
      ...JSON.parse(JSON.stringify(emptyResume)),
      id: crypto.randomUUID(),
      title: "Untitled Resume",
      updatedAt: new Date().toISOString(),
    };
    persist([newResume, ...resumes]);
    setActiveResume(newResume);
    return newResume;
  }

  function getResume(id) {
    return resumes.find((r) => r.id === id) || null;
  }

  function updateResume(id, data) {
    const updated = resumes.map((r) =>
      r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r
    );
    persist(updated);
    const fresh = updated.find((r) => r.id === id);
    if (fresh) setActiveResume(fresh);
    return fresh;
  }

  function deleteResume(id) {
    persist(resumes.filter((r) => r.id !== id));
    if (activeResume?.id === id) setActiveResume(null);
  }

  return (
    <ResumeContext.Provider
      value={{
        resumes,
        activeResume,
        setActiveResume,
        createResume,
        getResume,
        updateResume,
        deleteResume,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
}
