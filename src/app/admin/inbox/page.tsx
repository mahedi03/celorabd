"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Briefcase,
  Download,
  Mail,
  Phone,
  Search,
  Trash2,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import {
  getAdminInboxItems,
  updateInboxItemStatus,
  deleteInboxItem,
} from "@/lib/firebase";
import type { AdminInboxItem, InquiryStatus } from "@/types/blog";

type FilterTab = "all" | "contact" | "career";

export default function AdminInboxPage() {
  const [items, setItems] = useState<AdminInboxItem[]>([]);
  const [selected, setSelected] = useState<AdminInboxItem | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await getAdminInboxItems();
        if (cancelled) return;
        setItems(list);
        setSelected(list[0] || null);
      } catch (err) {
        if (!cancelled) {
          setStatusMessage(
            err instanceof Error ? err.message : "Could not load submissions."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const tabOk = activeTab === "all" || item.kind === activeTab;
      if (!tabOk) return false;
      if (!q) return true;
      const haystack =
        item.kind === "contact"
          ? `${item.name} ${item.email} ${item.phone} ${item.subject} ${item.message}`
          : `${item.name} ${item.email} ${item.position} ${item.cvFileName}`;
      return haystack.toLowerCase().includes(q);
    });
  }, [items, activeTab, search]);

  const counts = useMemo(() => {
    const contact = items.filter((i) => i.kind === "contact").length;
    const career = items.filter((i) => i.kind === "career").length;
    const unread = items.filter((i) => i.status === "unread").length;
    return { contact, career, unread };
  }, [items]);

  async function handleChangeStatus(
    item: AdminInboxItem,
    nextStatus: InquiryStatus
  ) {
    const res = await updateInboxItemStatus(item, nextStatus);
    if (!res.success) {
      setStatusMessage(res.error || "Could not update status.");
      return;
    }
    const updated = { ...item, status: nextStatus };
    setItems((prev) =>
      prev.map((it) =>
        it.id === item.id && it.kind === item.kind ? updated : it
      )
    );
    if (selected?.id === item.id && selected.kind === item.kind) {
      setSelected(updated);
    }
  }

  async function handleDelete(item: AdminInboxItem) {
    if (!confirm(`Delete submission from "${item.name}" permanently?`)) return;
    const res = await deleteInboxItem(item);
    if (!res.success) {
      setStatusMessage(res.error || "Delete failed.");
      return;
    }
    const remaining = items.filter(
      (it) => !(it.id === item.id && it.kind === item.kind)
    );
    setItems(remaining);
    if (selected?.id === item.id && selected.kind === item.kind) {
      setSelected(remaining[0] || null);
    }
    setStatusMessage("Submission deleted.");
  }

  function formatDate(iso?: string) {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  return (
    <AdminShell
      title="Contact & Career Inbox."
      subtitle="Review messages from /contact and job applications with CVs from /career."
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">TOTAL SUBMISSIONS</p>
          <p className="type-display-md mt-2 text-ink">{items.length}</p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">UNREAD</p>
          <p className="type-display-md mt-2 text-ink">{counts.unread}</p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">CONTACT MESSAGES</p>
          <p className="type-display-md mt-2 text-ink">{counts.contact}</p>
        </div>
        <div className="rounded-[6px] border border-hairline bg-canvas p-5">
          <p className="type-mono-eyebrow text-ink-muted">
            CAREER APPLICATIONS
          </p>
          <p className="type-display-md mt-2 text-ink">{counts.career}</p>
        </div>
      </div>

      {statusMessage ? (
        <div
          role="status"
          className="mt-6 rounded-[6px] border border-hairline bg-canvas px-4 py-3 text-sm text-ink"
        >
          {statusMessage}
        </div>
      ) : null}

      {/* Filter Toolbar */}
      <div className="mt-6 flex flex-col gap-3 rounded-[6px] border border-hairline bg-canvas p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: `All (${items.length})` },
              { id: "contact", label: `Contact (${counts.contact})` },
              { id: "career", label: `Career (${counts.career})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-[6px] px-3.5 py-2 text-xs font-medium cursor-pointer ${
                activeTab === tab.id
                  ? "bg-canvas-dark text-canvas"
                  : "border border-hairline bg-surface-light text-ink hover:border-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, position..."
            className="h-10 w-full rounded-[6px] border border-hairline bg-surface-light pl-9 pr-3 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
          />
        </div>
      </div>

      {/* Split List + Detail Inspector */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left List */}
        <div className="lg:col-span-5 space-y-2">
          {loading ? (
            <div className="rounded-[6px] border border-hairline bg-canvas p-6 text-center text-sm text-ink-muted">
              Loading submissions...
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[6px] border border-hairline bg-canvas p-8 text-center text-sm text-ink-muted">
              No submissions yet.
            </div>
          ) : (
            filtered.map((item) => {
              const isSelected =
                selected?.id === item.id && selected.kind === item.kind;
              return (
                <button
                  key={`${item.kind}-${item.id}`}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`w-full rounded-[6px] border p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-ink bg-canvas"
                      : "border-hairline bg-canvas/75 hover:border-ink-muted"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                      {item.kind === "career" ? (
                        <Briefcase className="h-3.5 w-3.5 text-ink" />
                      ) : (
                        <Mail className="h-3.5 w-3.5 text-ink" />
                      )}
                      <span>{item.kind}</span>
                    </span>
                    <span
                      className={`rounded-[6px] px-2 py-0.5 text-[10px] font-medium uppercase ${
                        item.status === "unread"
                          ? "bg-primary/25 text-ink"
                          : item.status === "reviewed"
                            ? "bg-surface-sand text-ink"
                            : "bg-surface-light text-ink-muted"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-2 truncate text-sm font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-ink-soft">
                    {item.kind === "contact"
                      ? item.subject
                      : `Position: ${item.position}`}
                  </p>
                  <p className="mt-1.5 text-[11px] text-ink-muted">
                    {formatDate(item.createdAt)}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7">
          {selected ? (
            <div className="rounded-[6px] border border-hairline bg-canvas p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <span className="type-mono-eyebrow text-ink-muted">
                    {selected.kind === "career"
                      ? "CAREER APPLICATION"
                      : "CONTACT MESSAGE"}
                  </span>
                  <h2 className="type-display-md mt-1 text-ink">
                    {selected.name}
                  </h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    Submitted {formatDate(selected.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Submission status"
                    value={selected.status}
                    onChange={(e) =>
                      handleChangeStatus(
                        selected,
                        e.target.value as InquiryStatus
                      )
                    }
                    className="h-9 rounded-[6px] border border-hairline bg-surface-light px-3 text-xs font-medium text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="unread">Unread</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(selected)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-hairline px-3 text-xs font-medium text-red-700 hover:border-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${selected.email}`}
                  className="flex items-center gap-2.5 rounded-[6px] border border-hairline bg-surface-light px-4 py-3 text-xs text-ink hover:border-ink"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{selected.email}</span>
                </a>

                {selected.kind === "contact" && selected.phone ? (
                  <a
                    href={`tel:${selected.phone}`}
                    className="flex items-center gap-2.5 rounded-[6px] border border-hairline bg-surface-light px-4 py-3 text-xs text-ink hover:border-ink"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{selected.phone}</span>
                  </a>
                ) : selected.kind === "career" ? (
                  <div className="flex items-center gap-2.5 rounded-[6px] border border-hairline bg-surface-light px-4 py-3 text-xs text-ink">
                    <Briefcase className="h-4 w-4 shrink-0" />
                    <span className="truncate">{selected.position}</span>
                  </div>
                ) : null}
              </div>

              {/* Body */}
              {selected.kind === "contact" ? (
                <div className="space-y-3">
                  <div>
                    <p className="type-mono-eyebrow text-ink-muted">SUBJECT</p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {selected.subject}
                    </p>
                  </div>
                  <div>
                    <p className="type-mono-eyebrow text-ink-muted">MESSAGE</p>
                    <div className="mt-1.5 whitespace-pre-line rounded-[6px] border border-hairline bg-surface-light p-4 text-sm leading-relaxed text-ink-soft">
                      {selected.message}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-[6px] border border-hairline bg-surface-light p-4">
                    <p className="type-mono-eyebrow text-ink-muted">
                      ATTACHED CV
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {selected.cvFileName}
                        </p>
                        {selected.cvFileSize ? (
                          <p className="text-xs text-ink-muted">
                            {selected.cvFileSize}
                          </p>
                        ) : null}
                      </div>

                      {selected.cvDataUrl ? (
                        <a
                          href={selected.cvDataUrl}
                          download={selected.cvFileName || "CV.pdf"}
                          className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-primary px-4 text-xs font-medium text-ink transition-colors hover:bg-[#00b85d]"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download CV</span>
                        </a>
                      ) : (
                        <span className="text-xs text-ink-muted">
                          No file payload attached
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="border-t border-hairline pt-4">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    selected.kind === "contact"
                      ? `Re: ${selected.subject}`
                      : `Regarding your application for ${selected.position} — Celero Group`
                  )}`}
                  className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-canvas-dark px-4 text-xs font-medium text-canvas hover:bg-surface-2"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Reply via Email</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-[6px] border border-hairline bg-canvas p-10 text-center text-sm text-ink-muted">
              Select a contact message or career application to view full
              details.
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
