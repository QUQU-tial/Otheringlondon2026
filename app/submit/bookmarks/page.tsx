"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SubmitShell } from "../../components/SubmitShell";
import { getCurrentUser } from "../../lib/auth";
import { getSubmissions, type Submission } from "../../lib/storage";
import { OLD_SUBMIT_FORM_STORAGE_KEY, SUBMIT_FORM_STORAGE_KEY } from "../form/form-helpers";

type ProjectBookmark = { id: string; title: string; status: string; href: string; updated: string };
const editableStatuses = new Set(["draft", "pending_review", "approved", "published"]);

function readLocalDraft(): ProjectBookmark | null {
  try {
    const raw = localStorage.getItem(SUBMIT_FORM_STORAGE_KEY) || localStorage.getItem(OLD_SUBMIT_FORM_STORAGE_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw) as Record<string, unknown>;
    const hasContent = ["activity_title", "author_name", "activity_type", "activity_description", "activity_location", "activity_date", "primary_image", "body_text_1", "body_text_2", "organizer", "partner"].some((key) => {
      const value = draft[key];
      return typeof value === "string" ? value.trim().length > 0 : Array.isArray(value) ? value.length > 0 : Boolean(value);
    });
    if (!hasContent) return null;
    return { id: "local-draft", title: typeof draft.activity_title === "string" && draft.activity_title.trim() ? draft.activity_title.trim() : "Untitled project", status: "Saved on this device", href: "/submit/form", updated: "" };
  } catch { return null; }
}

function submissionBookmark(row: Submission): ProjectBookmark {
  return { id: row.id, title: row.activity_title.trim() || "Untitled project", status: row.status.replaceAll("_", " "), href: "/submit/form?submissionId=" + encodeURIComponent(row.id), updated: row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "" };
}

export default function SubmitBookmarksPage() {
  const [projects, setProjects] = useState<ProjectBookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const user = await getCurrentUser();
        let saved: ProjectBookmark[] = [];
        if (user) {
          const rows = await getSubmissions({ includeDrafts: true, userId: user.id });
          saved = rows.filter((row) => editableStatuses.has(row.status) && !row.is_deleted).map(submissionBookmark);
        }
        if (!saved.length) { const local = readLocalDraft(); if (local) saved = [local]; }
        if (!cancelled) setProjects(saved);
      } catch {
        if (!cancelled) { const local = readLocalDraft(); if (local) setProjects([local]); else setLoadError("We couldn’t load your saved projects. Please try again."); }
      } finally { if (!cancelled) setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, []);
  return (
    <SubmitShell>
      <main className="mx-auto w-full max-w-[874px] px-[36px] py-10">
        {loading ? (
          <p role="status" className="text-[15px] text-black/60" style={{ fontFamily: "var(--font-inter)" }}>Loading your saved projects…</p>
        ) : loadError ? (
          <div className="border-y border-black/15 py-8"><h1 className="mb-4 text-[clamp(36px,5vw,56px)] font-medium leading-tight tracking-tight text-[#1C1C1C]" style={{ fontFamily: "var(--font-inter)" }}>Your saved projects</h1><p role="alert" className="mb-5 text-[15px] leading-6 text-black/65" style={{ fontFamily: "var(--font-inter)" }}>{loadError}</p><button type="button" onClick={() => window.location.reload()} className="text-[14px] underline underline-offset-4" style={{ fontFamily: "var(--font-inter)" }}>Try again</button></div>
        ) : projects.length === 0 ? (
          <div className="border-y border-black/15 py-8"><p className="mb-3 text-[12px] uppercase tracking-[0.12em] text-black/50" style={{ fontFamily: "var(--font-inter)" }}>Take part</p><h1 className="mb-4 text-[clamp(36px,5vw,56px)] font-medium leading-tight tracking-tight text-[#1C1C1C]" style={{ fontFamily: "var(--font-inter)" }}>Your saved projects</h1><p className="mb-5 text-[15px] leading-6 text-black/65" style={{ fontFamily: "var(--font-inter)" }}>You don’t have any saved projects yet. Start a project and save a draft to find it here.</p><Link href="/submit/form" className="inline-flex bg-black px-5 py-3 text-[13px] uppercase tracking-wide text-white" style={{ fontFamily: "var(--font-inter)" }}>Start a project</Link></div>
        ) : (
          <><p className="mb-3 text-[12px] uppercase tracking-[0.12em] text-black/50" style={{ fontFamily: "var(--font-inter)" }}>Take part</p><h1 className="mb-4 text-[clamp(36px,5vw,56px)] font-medium leading-tight tracking-tight text-[#1C1C1C]" style={{ fontFamily: "var(--font-inter)" }}>Your saved projects</h1><p className="mb-8 max-w-[58ch] text-[15px] leading-6 text-black/65" style={{ fontFamily: "var(--font-inter)" }}>Choose a project to continue editing. Your saved answers will be restored in its form.</p><ul className="divide-y divide-black/15 border-y border-black/15">{projects.map((project) => (<li key={project.id}><Link href={project.href} className="group flex flex-wrap items-center justify-between gap-3 py-5 text-[#1C1C1C] hover:opacity-65"><span className="text-[20px] font-medium underline underline-offset-4" style={{ fontFamily: "var(--font-inter)" }}>{project.title}</span><span className="text-[12px] uppercase tracking-[0.08em] text-black/50">{project.status}{project.updated ? " · " + project.updated : ""} <span aria-hidden>→</span></span></Link></li>))}</ul></>
        )}
      </main>
    </SubmitShell>
  );
}
