"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, House, LayoutGrid } from "lucide-react";
import { PortfolioCard } from "@/app/(website)/(components)/portfolio-card";
import {
  PORTFOLIO_CATEGORIES,
  categoriesFor,
  type PortfolioCategory,
} from "@/lib/portfolio-categories";

type Project = {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  categories?: string[] | null;
  images: { asset?: { url?: string }; alt?: string }[];
  siteUrl?: string;
  isCaseStudy?: boolean;
  slug?: string;
};

// null = the folder overview, "all" = every project, otherwise a category value.
type View = null | "all" | string;

const GROUPS = ["Development", "Design"] as const;

export default function PortfolioBrowser({
  portfolios,
}: {
  portfolios: Project[];
}) {
  const [view, setViewState] = useState<View>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Switching folders from far down the list jumps back to the top of the
  // browser, so the new folder starts in view.
  const setView = (next: View) => {
    setViewState(next);
    const top = rootRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) {
      window.scrollTo({ top: window.scrollY + top - 24, behavior: "smooth" });
    }
  };

  const byCategory = useMemo(() => {
    const map = new Map<string, Project[]>();
    for (const c of PORTFOLIO_CATEGORIES) map.set(c.value, []);
    for (const p of portfolios) {
      for (const value of categoriesFor(p)) map.get(value)?.push(p);
    }
    return map;
  }, [portfolios]);

  // Only show folders that have something in them.
  const folders = PORTFOLIO_CATEGORIES.filter(
    (c) => (byCategory.get(c.value)?.length ?? 0) > 0
  );
  const current = folders.find((c) => c.value === view);
  const projects =
    view === "all" ? portfolios : current ? byCategory.get(current.value)! : [];

  const title = view === null ? "Pick a folder to dive in" : view === "all" ? "All projects" : current?.label;

  return (
    <div
      ref={rootRef}
      className="mt-12 overflow-hidden rounded-[2rem] border border-white bg-white/50 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04),0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-md md:rounded-[2.5rem]"
    >
      <div className="flex min-h-[640px]">
        {/* ── Sidebar ── */}
        <aside className="hidden w-60 shrink-0 flex-col gap-5 border-r border-gray-900/5 px-3 py-6 md:flex">
          <SidebarItem
            active={view === null}
            onClick={() => setView(null)}
            icon={<House size={15} strokeWidth={1.6} />}
            label="All folders"
            count={folders.length}
          />
          <SidebarItem
            active={view === "all"}
            onClick={() => setView("all")}
            icon={<LayoutGrid size={15} strokeWidth={1.6} />}
            label="All projects"
            count={portfolios.length}
          />
          {GROUPS.map((group) => {
            const items = folders.filter((c) => c.group === group);
            if (!items.length) return null;
            return (
              <div key={group}>
                <h3 className="mb-1.5 px-3 font-dm-sans text-[10px] font-medium uppercase tracking-[0.15em] text-gray-400">
                  {group}
                </h3>
                <ul className="space-y-0.5">
                  {items.map((c) => (
                    <li key={c.value}>
                      <SidebarItem
                        active={view === c.value}
                        onClick={() => setView(c.value)}
                        icon={<FolderIcon color={c.color} />}
                        label={c.label}
                        count={byCategory.get(c.value)!.length}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </aside>

        {/* ── Main ── */}
        <div className="min-w-0 flex-1 px-4 py-6 md:px-8">
          {/* Mobile: folders as chips */}
          <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 md:hidden">
            {[
              { value: null as View, label: "Folders" },
              { value: "all" as View, label: "All" },
              ...folders.map((c) => ({ value: c.value as View, label: c.label })),
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => setView(chip.value)}
                className={`shrink-0 rounded-full px-4 py-1.5 font-dm-sans text-sm transition-colors ${
                  view === chip.value
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Breadcrumb + title */}
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <nav className="flex items-center gap-1 font-dm-sans text-xs text-gray-500">
                <button
                  type="button"
                  onClick={() => setView(null)}
                  className="transition-colors hover:text-gray-900"
                >
                  Portfolio
                </button>
                {view !== null && (
                  <>
                    <ChevronRight size={12} />
                    <span className="text-gray-900">{title}</span>
                  </>
                )}
              </nav>
              <h3 className="mt-1 font-newsreader text-3xl font-light italic text-gray-900 md:text-4xl">
                {title}
              </h3>
            </div>
            <span className="shrink-0 font-dm-sans text-xs tabular-nums text-gray-500">
              {view === null
                ? `${folders.length} folders`
                : `${projects.length} project${projects.length === 1 ? "" : "s"}`}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view ?? "folders"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {view === null ? (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
                  {folders.map((c) => (
                    <FolderCard
                      key={c.value}
                      category={c}
                      projects={byCategory.get(c.value)!}
                      onOpen={() => setView(c.value)}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {projects.map((item, index) => (
                    <PortfolioCard
                      key={item._id}
                      index={index}
                      title={item.title}
                      description={item.description}
                      images={item.images}
                      tags={item.tags}
                      siteUrl={item.siteUrl}
                      caseStudySlug={item.isCaseStudy ? item.slug : undefined}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 font-dm-sans text-sm transition-colors ${
        active
          ? "bg-gray-900/[0.06] font-medium text-gray-900"
          : "text-gray-600 hover:bg-gray-900/[0.03] hover:text-gray-900"
      }`}
    >
      {icon}
      <span className="flex-1 truncate text-left">{label}</span>
      <span className="text-[10px] tabular-nums text-gray-400">{count}</span>
    </button>
  );
}

function FolderIcon({ color }: { color: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 7.5C3 6.4 3.9 5.5 5 5.5H10L11.5 7.5H19C20.1 7.5 21 8.4 21 9.5V17C21 18.1 20.1 19 19 19H5C3.9 19 3 18.1 3 17V7.5Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// A folder with the first few project screenshots peeking out of it.
function FolderCard({
  category,
  projects,
  onOpen,
}: {
  category: PortfolioCategory;
  projects: Project[];
  onOpen: () => void;
}) {
  const previews = projects
    .map((p) => p.images?.[0]?.asset?.url)
    .filter(Boolean)
    .slice(0, 3) as string[];
  const tilt = ["-rotate-6 -translate-x-6", "rotate-0", "rotate-6 translate-x-6"];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group rounded-2xl border border-white bg-white/70 p-3 text-left shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5"
    >
      <div className="relative h-36 md:h-40">
        {/* Folder back + tab. They meet edge to edge instead of overlapping,
            so the translucent colour doesn't double up into a darker band. */}
        <div className="absolute inset-x-1 bottom-0 top-3 rounded-xl rounded-tl-none" style={{ backgroundColor: `${category.color}26` }} />
        <div className="absolute left-1 top-0 h-3 w-16 rounded-t-lg" style={{ backgroundColor: `${category.color}26` }} />
        <div className="absolute inset-x-0 bottom-6 top-6 flex items-start justify-center">
          {previews.map((src, i) => (
            <div
              key={src}
              className={`absolute aspect-[4/3] w-[58%] overflow-hidden rounded-md border-2 border-white bg-white shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-3 ${tilt[previews.length === 1 ? 1 : i]}`}
              style={{ zIndex: i }}
            >
              <Image src={src} alt="" fill sizes="200px" className="object-cover object-top" />
            </div>
          ))}
        </div>
        <div
          className="absolute inset-x-0 bottom-0 z-10 h-[46%] rounded-xl border border-white/60 backdrop-blur-md"
          style={{ background: `linear-gradient(180deg, ${category.color}40, ${category.color}66)` }}
        />
      </div>
      <div className="mt-3 flex items-center gap-2 px-1">
        <FolderIcon color={category.color} />
        <span className="flex-1 truncate font-dm-sans text-sm font-medium text-gray-900">{category.label}</span>
      </div>
      <p className="px-1 font-dm-sans text-xs text-gray-500">
        {projects.length} project{projects.length === 1 ? "" : "s"}
      </p>
    </button>
  );
}
