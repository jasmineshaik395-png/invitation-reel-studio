import { useState } from "react";
import { FolderOpen, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { t } from "@/lib/i18n";

const formatWhen = (value) => {
  try {
    return new Date(value).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
  } catch {
    return "";
  }
};

export default function ProjectsPanel({ studio }) {
  const { design, projects, saveProject, openProject, deleteProject, activeProjectId, saveError } = studio;
  const lang = design.language;
  const [name, setName] = useState("");

  const save = () => {
    const entry = saveProject(name);
    if (entry) {
      toast.success(`${t(lang, "saved")} · ${entry.name}`);
      setName("");
    }
  };

  return (
    <div className="space-y-2.5">
      <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8c7b6a]">{t(lang, "projects")}</h3>

      <div className="flex gap-1.5">
        <input
          className="studio-field"
          value={name}
          maxLength={60}
          placeholder={t(lang, "projectName")}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") save();
          }}
        />
        <button
          type="button"
          onClick={save}
          title={t(lang, "saveProject")}
          className="grid w-10 shrink-0 place-items-center border border-line bg-ink text-cream transition-colors hover:bg-[#43332a]"
        >
          <Save className="h-4 w-4" />
        </button>
      </div>

      {saveError && <p className="text-[10px] leading-snug text-destructive">{saveError}</p>}

      {projects.length === 0 ? (
        <p className="text-[10.5px] leading-snug text-muted-foreground">{t(lang, "noProjects")}</p>
      ) : (
        <ul className="space-y-1.5">
          {projects.map((project) => (
            <li
              key={project.id}
              className={
                activeProjectId === project.id
                  ? "flex items-center gap-2 border border-gold/60 bg-gold/[0.06] px-2 py-1.5"
                  : "flex items-center gap-2 border border-line px-2 py-1.5"
              }
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-ink">{project.name}</p>
                <p className="text-[9.5px] text-muted-foreground">{formatWhen(project.updatedAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => openProject(project.id)}
                title={t(lang, "open")}
                className="grid h-7 w-7 place-items-center text-[#7a6b63] hover:text-gold"
              >
                <FolderOpen className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => deleteProject(project.id)}
                title={t(lang, "delete")}
                className="grid h-7 w-7 place-items-center text-[#7a6b63] hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}