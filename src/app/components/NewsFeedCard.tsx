import { useState } from "react";
import svgPaths from "../../imports/svg-kwjjr3sakp";

// ─── Public interfaces ───────────────────────────────────────────────────────

export interface NewsItem {
  id: string;
  /** Bold title text (e.g. "Air Capacity Constraint") */
  title: string;
  /** Regular weight suffix after title (e.g. "— Shanghai (CNSHA)") */
  titleSuffix?: string;
  /** Second line — description/severity text */
  description: string;
  /** Third line — grey metadata (e.g. "Air · Spot rates increasing · 27 Feb 2026") */
  meta: string;
  /** Icon type determines circle color + icon */
  iconType: "warning-red" | "warning-yellow" | "news";
}

export interface NewsFeedSection {
  title: string;
  key: string;
  count?: number;
  defaultExpanded?: boolean;
  /** If true, this section shares the same card as the previous section */
  continueCard?: boolean;
  /** If false, hides section header chevron and disables collapse. Default true. */
  collapsible?: boolean;
  items: NewsItem[];
}

export type NewsSortOption =
  | "latest"
  | "oldest"
  | "severity-high-low"
  | "severity-low-high";

interface NewsFeedCardProps {
  sections: NewsFeedSection[];
  sortBy: NewsSortOption;
}

// ─── Icon config ─────────────────────────────────────────────────────────────

const iconCfg: Record<string, { bg: string; stroke: string }> = {
  "warning-red":    { bg: "#ffd6d6", stroke: "#C92121" },
  "warning-yellow": { bg: "#fff3cd", stroke: "#8B6F22" },
  "news":           { bg: "#f6f6f6", stroke: "#7B7B7B" },
};

// Warning triangle path from imported SVG
const warningPath = svgPaths.p332bd000;
// Newspaper/document path from imported SVG
const newsPath = svgPaths.p17b8f900;

// ─── Single news feed row — 3-line layout ────────────────────────────────────

function NewsItemRow({ item }: { item: NewsItem }) {
  const cfg = iconCfg[item.iconType] || iconCfg.news;
  const isWarning = item.iconType.startsWith("warning");

  return (
    <div className="flex gap-[8px] items-start w-full">
      {/* 32px circle icon */}
      <div className="shrink-0">
        <div
          className="rounded-[52px] size-[32px] flex items-center justify-center p-[8px]"
          style={{ backgroundColor: cfg.bg }}
        >
          <div className="overflow-clip relative shrink-0 size-[16px]">
            {isWarning ? (
              <div className="absolute inset-[12.44%_8.34%_12.5%_8.26%]">
                <div className="absolute inset-[-6.25%_-5.62%]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 14.844 13.5093"
                  >
                    <path
                      d={warningPath}
                      stroke={cfg.stroke}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>
            ) : (
              <div className="absolute inset-[8.33%]">
                <div className="absolute inset-[-5.63%_-5.62%_-5.62%_-5.63%]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 14.8333 14.8333"
                  >
                    <path
                      d={newsPath}
                      stroke={cfg.stroke}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Three-line content */}
      <div className="flex-1 min-w-0 flex flex-col justify-center font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[19px]">
        {/* Line 1: Bold title — regular suffix */}
        <div className="overflow-hidden text-[#2d3237] w-full">
          <p className="overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="font-['SF_Pro_Text:Semibold',sans-serif]">
              {item.title}
            </span>
            {item.titleSuffix && (
              <span>{` ${item.titleSuffix}`}</span>
            )}
          </p>
        </div>
        {/* Line 2: Description */}
        <div className="overflow-hidden text-[#2d3237] w-full">
          <p className="leading-[19px] overflow-hidden text-ellipsis whitespace-nowrap">
            {item.description}
          </p>
        </div>
        {/* Line 3: Grey metadata */}
        <div className="overflow-hidden text-[#7b7b7b] w-full">
          <p className="leading-[19px] overflow-hidden text-ellipsis whitespace-nowrap">
            {item.meta}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Sort logic ──────────────────────────────────────────────────────────────

function sortNewsItems(items: NewsItem[], sortBy: NewsSortOption): NewsItem[] {
  if (sortBy === "latest") return items;
  if (sortBy === "oldest") return [...items].reverse();

  const severityOrder: Record<string, number> = {
    "warning-red": 3,
    "warning-yellow": 2,
    "news": 1,
  };

  if (sortBy === "severity-high-low") {
    return [...items].sort(
      (a, b) => (severityOrder[b.iconType] || 0) - (severityOrder[a.iconType] || 0)
    );
  }
  if (sortBy === "severity-low-high") {
    return [...items].sort(
      (a, b) => (severityOrder[a.iconType] || 0) - (severityOrder[b.iconType] || 0)
    );
  }

  return items;
}

// ─── Section header ──────────────────────────────────────────────────────────

function SectionHeader({
  section,
  isCollapsed,
  onToggle,
}: {
  section: NewsFeedSection;
  isCollapsed: boolean;
  onToggle: () => void;
}) {
  const isCollapsible = section.collapsible !== false;

  return (
    <div
      onClick={isCollapsible ? onToggle : undefined}
      role={isCollapsible ? "button" : undefined}
      className={`flex gap-[8px] h-[32px] items-center w-full bg-transparent border-none p-0 ${
        isCollapsible ? "cursor-pointer" : ""
      }`}
    >
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] text-[#2d3237] text-[16px] whitespace-nowrap shrink-0">
        {section.title}
      </p>
      <div className="bg-[#dbdee1] flex-[1_0_0] h-px min-h-px min-w-px" />
    </div>
  );
}

// ─── Section content ─────────────────────────────────────────────────────────

function SectionContent({
  section,
  sortBy,
}: {
  section: NewsFeedSection;
  sortBy: NewsSortOption;
}) {
  const sorted = sortNewsItems(section.items, sortBy);
  const isEmpty =
    section.count === 0 ||
    (section.count === undefined && section.items.length === 0);

  if (isEmpty) {
    return (
      <div className="flex items-center justify-center py-[24px]">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#7b7b7b] leading-[19px]">
          No alerts in this category
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[16px]">
      {sorted.map((item, idx) => (
        <NewsItemRow key={`${item.id}-${idx}`} item={item} />
      ))}
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export function NewsFeedCard({ sections, sortBy }: NewsFeedCardProps) {
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >(() => {
    const init: Record<string, boolean> = {};
    sections.forEach((s) => {
      init[s.key] = s.defaultExpanded === false;
    });
    return init;
  });

  const toggleSectionCollapse = (sectionKey: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  // ─── Group sections into card groups ───────────────────────────────────────
  const cardGroups: NewsFeedSection[][] = [];
  for (const section of sections) {
    if (section.continueCard && cardGroups.length > 0) {
      cardGroups[cardGroups.length - 1].push(section);
    } else {
      cardGroups.push([section]);
    }
  }

  return (
    <div className="flex flex-col gap-[0px]">
      {cardGroups.map((group, groupIdx) => (
        <div key={groupIdx}>
          {group.length === 1 ? (
            /* ── Single-section card ─────────────── */
            (() => {
              const section = group[0];
              const isCollapsed = collapsedSections[section.key] ?? false;
              return (
                <div className={`bg-white rounded-[4px] relative ${groupIdx > 0 ? "mt-[16px]" : ""}`}>
                  <div
                    aria-hidden="true"
                    className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]"
                  />
                  <div className="p-[16px] relative">
                    <div className="flex flex-col gap-[16px]">
                      <SectionHeader
                        section={section}
                        isCollapsed={isCollapsed}
                        onToggle={() => toggleSectionCollapse(section.key)}
                      />
                      {!isCollapsed && (
                        <SectionContent
                          section={section}
                          sortBy={sortBy}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            /* ── Multi-section card ──────────────── */
            <div className={`bg-white rounded-[4px] relative ${groupIdx > 0 ? "mt-[16px]" : ""}`}>
              <div
                aria-hidden="true"
                className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]"
              />
              <div className="p-[16px] relative">
                <div className="flex flex-col gap-[16px]">
                  {group.map((section) => {
                    const isCollapsed =
                      collapsedSections[section.key] ?? false;
                    return (
                      <div key={section.key} className="flex flex-col gap-[16px]">
                        <SectionHeader
                          section={section}
                          isCollapsed={isCollapsed}
                          onToggle={() =>
                            toggleSectionCollapse(section.key)
                          }
                        />
                        {!isCollapsed && (
                          <SectionContent
                            section={section}
                            sortBy={sortBy}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}