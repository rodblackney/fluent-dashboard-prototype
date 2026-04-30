import svgPaths from "../../imports/svg-e0bckxgbub";
import { useState } from "react";

// ─── Detail grid row (2-column layout for expanded view) ─────────────────────

export interface GridDetailRow {
  left: { label: string; value: string };
  right: { label: string; value: string };
}

// ─── Public interfaces ───────────────────────────────────────────────────────

export interface FeedItem {
  id: string;
  event: string;
  subtitle: string;
  mode: "Container" | "AWB" | "BL" | "Vessel" | "Parcel";
  type: "ship" | "plane" | "container" | "parcel";
  timeAgo: string;
  date: string;
  statusLabel: string;
  statusColor: string;
  gridDetails?: GridDetailRow[];
}

export interface FeedSection {
  title: string;
  key: string;
  count?: number;
  defaultExpanded?: boolean;
  /** If true, this section shares the same bordered card as the previous section */
  continueCard?: boolean;
  /** If true, all items in this section start with their detail grids expanded */
  defaultItemsExpanded?: boolean;
  /** If false, hides the section header chevron and disables collapse. Default true. */
  collapsible?: boolean;
  items: FeedItem[];
}

export type SortOption =
  | "eta-soonest"
  | "eta-latest"
  | "status";

interface ActivityFeedCardProps {
  sections: FeedSection[];
  sortBy: SortOption;
}

// ─── Icon config ─────────────────────────────────────────────────────────────

const iconConfig: Record<string, { bg: string; stroke: string }> = {
  ship:      { bg: "#def3fa", stroke: "#0795FF" },
  plane:     { bg: "#e5f1d7", stroke: "#538615" },
  container: { bg: "#def3fa", stroke: "#0795FF" },
  parcel:    { bg: "#f0f0f0", stroke: "#7b7b7b" },
};

const DEFAULT_VISIBLE = 4;

// ─── 2-column expanded detail grid ───────────────────────────────────────────

function ExpandedGrid({ rows }: { rows: GridDetailRow[] }) {
  return (
    <div className="pl-[40px]">
      <div className="bg-white relative rounded-[4px] w-full">
        <div
          aria-hidden="true"
          className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]"
        />
        <div className="flex items-start p-[16px] relative w-full">
          <div className="flex-1 gap-x-[4px] gap-y-[4px] grid grid-cols-[repeat(2,minmax(0,1fr))] text-[14px] leading-[19px] text-[#2d3237]">
            {rows.map((row, idx) => (
              <div key={idx} className="contents">
                <p className="whitespace-nowrap">
                  <span className="font-['SF_Pro_Text:Semibold',sans-serif]">
                    {row.left.label}:
                  </span>
                  <span className="font-['SF_Pro_Text:Regular',sans-serif]">
                    {" "}{row.left.value}
                  </span>
                </p>
                <p>
                  <span className="font-['SF_Pro_Text:Semibold',sans-serif]">
                    {row.right.label}:
                  </span>
                  <span className="font-['SF_Pro_Text:Regular',sans-serif]">
                    {" "}{row.right.value}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Chevron button matching Figma's exact nesting ───────────────────────────

function ChevronButton({ isExpanded }: { isExpanded: boolean }) {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[24px] flex flex-col items-center justify-center p-[8px]">
      <div
        aria-hidden="true"
        className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]"
      />
      <div className="overflow-clip relative shrink-0 size-[16px]">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]">
          <div className="absolute inset-[-12.5%_-6.25%]">
            <svg
              className={`block size-full transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 9 5"
            >
              <path
                d="M0.5 0.5L4.5 4.5L8.5 0.5"
                stroke="#7B7B7B"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Single feed row ─────────────────────────────────────────────────────────

function FeedItemRow({
  item,
  isExpanded,
  onToggle,
}: {
  item: FeedItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const getIconPath = (type: string) => {
    switch (type) {
      case "ship":
        return svgPaths.p37db8270;
      case "plane":
        return svgPaths.p37181900;
      case "parcel":
      case "container":
      default:
        return svgPaths.p31cecd00 || svgPaths.p37db8270;
    }
  };

  const getIconViewBox = (type: string) => {
    return type === "plane" ? "0 0 14 14" : "0 0 16 16";
  };

  const cfg = iconConfig[item.type] || iconConfig.container;
  const hasExpandedDetails = item.gridDetails && item.gridDetails.length > 0;

  return (
    <div className="flex flex-col gap-[8px] w-full">
      {/* Main row — 38px height */}
      <div
        className="flex gap-[8px] h-[38px] items-center w-full cursor-pointer group"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        {/* Mode icon — 32px circle */}
        <div className="shrink-0 flex flex-col items-center self-stretch">
          <div
            className="rounded-[52px] size-[32px] flex items-center justify-center shrink-0 p-[8px]"
            style={{ backgroundColor: cfg.bg }}
          >
            <svg
              className="size-[16px] shrink-0"
              fill="none"
              viewBox={getIconViewBox(item.type)}
            >
              <path
                d={getIconPath(item.type)}
                stroke={cfg.stroke}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>

        {/* Content — title + subtitle, two lines */}
        <div className="flex-1 min-w-0 flex items-center self-stretch">
          <div className="flex-1 min-w-0 flex flex-col justify-center font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[19px] overflow-hidden">
            <div className="overflow-hidden text-[#2d3237] w-full">
              <p className="overflow-hidden text-ellipsis whitespace-nowrap">
                <span className="font-['SF_Pro_Text:Semibold',sans-serif]">
                  {item.id}
                </span>
                <span>{` — `}</span>
                <span className="font-['SF_Pro_Text:Regular',sans-serif]">
                  {item.event}
                </span>
              </p>
            </div>
            <div className="overflow-hidden text-[#7b7b7b] w-full">
              <p className="leading-[19px] overflow-hidden text-ellipsis whitespace-nowrap">
                {item.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Right side — status + date stacked, bordered chevron */}
        <div className="flex gap-[8px] items-start justify-end shrink-0 self-stretch">
          {/* Status + date stacked */}
          <div className="flex flex-col items-end text-[14px] whitespace-nowrap leading-[19px]">
            <p
              className="font-['SF_Pro_Text:Semibold',sans-serif]"
              style={{ color: item.statusColor }}
            >
              {item.statusLabel}
            </p>
            <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[#7b7b7b]">
              {item.date}
            </p>
          </div>

          {/* Chevron in bordered box — exact Figma sizing */}
          <ChevronButton isExpanded={isExpanded} />
        </div>
      </div>

      {/* Expanded detail card */}
      {isExpanded && hasExpandedDetails && (
        <ExpandedGrid rows={item.gridDetails!} />
      )}
    </div>
  );
}

// ─── Sort logic ──────────────────────────────────────────────────────────────

function sortItems(items: FeedItem[], sortBy: SortOption): FeedItem[] {
  if (sortBy === "eta-soonest") return items;
  if (sortBy === "eta-latest") return [...items].reverse();
  // "status" — no re-ordering needed; section grouping already handles Exceptions → At Risk → On Track
  return items;
}

// ─── Section header with divider ─────────────────────────────────────────────

function SectionHeader({
  section,
  isCollapsed,
  onToggle,
}: {
  section: FeedSection;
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
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] text-[#2d3237] text-[16px] whitespace-nowrap shrink-0">
        <span className="leading-[24px]">{section.title}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] text-[#7b7b7b]">
          ({section.count ?? section.items.length})
        </span>
      </p>
      <div className="bg-[#dbdee1] flex-[1_0_0] h-px min-h-px min-w-px" />
    </div>
  );
}

// ─── Section content (items + show more) ─────────────────────────────────────

function SectionContent({
  section,
  sortBy,
  expandedKeys,
  toggleItem,
  showingAll,
  toggleShowMore,
}: {
  section: FeedSection;
  sortBy: SortOption;
  expandedKeys: Set<string>;
  toggleItem: (key: string) => void;
  showingAll: boolean;
  toggleShowMore: () => void;
}) {
  const sorted = sortItems(section.items, sortBy);
  const visible = showingAll ? sorted : sorted.slice(0, DEFAULT_VISIBLE);
  const canShowMore =
    sorted.length > DEFAULT_VISIBLE ||
    (section.count !== undefined && section.count > sorted.length);
  const isEmpty =
    section.count === 0 ||
    (section.count === undefined && section.items.length === 0);

  if (isEmpty) {
    return (
      <div className="flex items-center justify-center py-[24px]">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#7b7b7b] leading-[19px]">
          No shipments in this category
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-[24px]">
        {visible.map((item, idx) => {
          const itemKey = `${section.key}-${item.id}-${idx}`;
          return (
            <FeedItemRow
              key={itemKey}
              item={item}
              isExpanded={expandedKeys.has(itemKey)}
              onToggle={() => toggleItem(itemKey)}
            />
          );
        })}
      </div>
      {canShowMore && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleShowMore();
          }}
          className="mt-[16px] font-['SF_Pro_Text:Regular',sans-serif] text-[16px] text-[#7b7b7b] leading-[24px] cursor-pointer bg-transparent border-none p-0 hover:text-[#0795ff] transition-colors"
        >
          {showingAll ? "Show less" : "Show more"}
        </button>
      )}
    </>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export function ActivityFeedCard({ sections, sortBy }: ActivityFeedCardProps) {
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    sections.forEach((section) => {
      if (section.defaultItemsExpanded) {
        section.items.forEach((item, idx) => {
          if (item.gridDetails && item.gridDetails.length > 0) {
            initial.add(`${section.key}-${item.id}-${idx}`);
          }
        });
      }
    });
    return initial;
  });
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >(() => {
    const init: Record<string, boolean> = {};
    sections.forEach((s) => {
      init[s.key] = s.defaultExpanded === false;
    });
    return init;
  });
  const [showMoreSections, setShowMoreSections] = useState<
    Record<string, boolean>
  >({});

  const toggleItem = (key: string) => {
    setExpandedKeys((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const toggleSectionCollapse = (sectionKey: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const toggleShowMore = (sectionKey: string) => {
    setShowMoreSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  // ─── Group sections into card groups ───────────────────────────────────────
  // Sections with `continueCard: true` share the same card as the previous section

  const cardGroups: FeedSection[][] = [];
  for (const section of sections) {
    if (section.continueCard && cardGroups.length > 0) {
      cardGroups[cardGroups.length - 1].push(section);
    } else {
      cardGroups.push([section]);
    }
  }

  return (
    <div className="flex flex-col gap-[0px]">
      {cardGroups.map((group, groupIdx) => {
        // Check if all sections in the group are collapsed
        const allCollapsed = group.every(
          (s) => collapsedSections[s.key] ?? false
        );
        const anyVisible = group.some(
          (s) => !(collapsedSections[s.key] ?? false)
        );

        return (
          <div key={groupIdx}>
            {group.length === 1 ? (
              /* ── Single-section card (e.g. Exceptions) ─────────────── */
              (() => {
                const section = group[0];
                const isCollapsed = collapsedSections[section.key] ?? false;
                return (
                  <div className="bg-white rounded-[4px] relative mt-[16px] first:mt-0">
                    <div
                      aria-hidden="true"
                      className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]"
                    />
                    <div className="relative px-[16px] pt-[16px] pb-[24px]">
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
                            expandedKeys={expandedKeys}
                            toggleItem={toggleItem}
                            showingAll={showMoreSections[section.key] || false}
                            toggleShowMore={() => toggleShowMore(section.key)}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              /* ── Multi-section card (At Risk + On Track grouped) ──── */
              <>
                {/* Shared bordered card wrapping all sections */}
                <div className="bg-white rounded-[4px] relative mt-[16px]">
                  <div
                    aria-hidden="true"
                    className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]"
                  />
                  <div className="relative px-[16px] pt-[16px] pb-[24px]">
                    <div className="flex flex-col gap-[16px]">
                      {group.map((section, sIdx) => {
                        const isCollapsed =
                          collapsedSections[section.key] ?? false;
                        return (
                          <div key={section.key}>
                            {/* Section header inside the card */}
                            <SectionHeader
                              section={section}
                              isCollapsed={isCollapsed}
                              onToggle={() =>
                                toggleSectionCollapse(section.key)
                              }
                            />
                            {/* Section items */}
                            {!isCollapsed && (
                              <div className="mt-[16px]">
                                <SectionContent
                                  section={section}
                                  sortBy={sortBy}
                                  expandedKeys={expandedKeys}
                                  toggleItem={toggleItem}
                                  showingAll={
                                    showMoreSections[section.key] || false
                                  }
                                  toggleShowMore={() =>
                                    toggleShowMore(section.key)
                                  }
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}