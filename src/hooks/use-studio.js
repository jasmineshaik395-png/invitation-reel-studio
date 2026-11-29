import { useCallback, useEffect, useRef, useState } from "react";
import { defaultDesign, templateToDesign } from "@/lib/studio-data";

const DRAFT_KEY = "irs:draft:v1";
const PROJECTS_KEY = "irs:projects:v1";
const MAX_HISTORY = 60;

const readJson = (key, fallback) => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const hydrate = (draft) => ({
  ...defaultDesign,
  ...draft,
  photo: { ...defaultDesign.photo, ...(draft?.photo || {}) },
});

export function useStudio() {
  const [design, setDesign] = useState(defaultDesign);
  const [projects, setProjects] = useState([]);
  const [savedAt, setSavedAt] = useState(null);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [, setHistoryTick] = useState(0);

  const designRef = useRef(defaultDesign);
  const pastRef = useRef([]);
  const futureRef = useRef([]);
  const lastCommitRef = useRef(0);
  const hydratedRef = useRef(false);

  // The draft is read after hydration so the server and first client render match.
  useEffect(() => {
    const draft = readJson(DRAFT_KEY, null);
    if (draft && typeof draft === "object") {
      designRef.current = hydrate(draft);
      setDesign(designRef.current);
    }
    setProjects(readJson(PROJECTS_KEY, []));
    hydratedRef.current = true;
  }, []);

  const commit = useCallback((next, opts = {}) => {
    const previous = designRef.current;
    const now = Date.now();
    const coalesce = opts.coalesce && now - lastCommitRef.current < 700 && pastRef.current.length > 0;
    if (!coalesce) {
      pastRef.current = [...pastRef.current.slice(-(MAX_HISTORY - 1)), previous];
    }
    futureRef.current = [];
    lastCommitRef.current = now;
    designRef.current = next;
    setDesign(next);
    setHistoryTick((v) => v + 1);
  }, []);

  const update = useCallback(
    (patch, opts) => {
      const previous = designRef.current;
      const next = typeof patch === "function" ? patch(previous) : { ...previous, ...patch };
      commit(next, opts);
    },
    [commit],
  );

  const undo = useCallback(() => {
    const previous = pastRef.current.pop();
    if (!previous) return;
    futureRef.current = [designRef.current, ...futureRef.current];
    designRef.current = previous;
    setDesign(previous);
    setHistoryTick((v) => v + 1);
  }, []);

  const redo = useCallback(() => {
    const next = futureRef.current.shift();
    if (!next) return;
    pastRef.current = [...pastRef.current, designRef.current];
    designRef.current = next;
    setDesign(next);
    setHistoryTick((v) => v + 1);
  }, []);

  const reset = useCallback(() => {
    commit({ ...defaultDesign, language: designRef.current.language });
    setActiveProjectId(null);
  }, [commit]);

  const applyTemplate = useCallback(
    (template) => {
      commit(templateToDesign(template));
      setActiveProjectId(null);
    },
    [commit],
  );

  // Auto-save the working draft in this browser.
  useEffect(() => {
    if (!hydratedRef.current) return undefined;
    const id = setTimeout(() => {
      const ok = writeJson(DRAFT_KEY, design);
      setSavedAt(ok ? Date.now() : null);
      setSaveError(ok ? "" : "This browser's storage is full — remove a saved project or use a smaller photo.");
    }, 500);
    return () => clearTimeout(id);
  }, [design]);

  const saveProject = useCallback(
    (name) => {
      const trimmed = (name || "").trim() || "Untitled invitation";
      const id = activeProjectId || `p_${Date.now()}`;
      const entry = { id, name: trimmed, updatedAt: Date.now(), design: designRef.current };
      const next = [entry, ...projects.filter((p) => p.id !== id)];
      if (!writeJson(PROJECTS_KEY, next)) {
        setSaveError("This browser's storage is full — try a smaller photo.");
        return null;
      }
      setProjects(next);
      setActiveProjectId(id);
      setSaveError("");
      return entry;
    },
    [activeProjectId, projects],
  );

  const openProject = useCallback(
    (id) => {
      const project = projects.find((p) => p.id === id);
      if (!project) return;
      commit(hydrate(project.design));
      setActiveProjectId(id);
    },
    [projects, commit],
  );

  const deleteProject = useCallback(
    (id) => {
      const next = projects.filter((p) => p.id !== id);
      writeJson(PROJECTS_KEY, next);
      setProjects(next);
      if (activeProjectId === id) setActiveProjectId(null);
    },
    [projects, activeProjectId],
  );

  return {
    design,
    update,
    undo,
    redo,
    reset,
    canUndo: pastRef.current.length > 0,
    canRedo: futureRef.current.length > 0,
    savedAt,
    saveError,
    projects,
    activeProjectId,
    saveProject,
    openProject,
    deleteProject,
    applyTemplate,
  };
}