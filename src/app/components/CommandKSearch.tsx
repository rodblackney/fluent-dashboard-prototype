import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Page } from "./Navigation";
import svgPaths from "../../imports/svg-iujr17j5yd";

// Suggested items data
interface SuggestedItem {
  label: string;
  description: string;
  category: string;
  page: Page;
}

const suggestedItems: SuggestedItem[] = [
  { label: "Tracking", description: "Track any shipment by container, PO, or tracking number.", category: "TRACKING", page: "tracking" },
  { label: "Emissions", description: "Estimate and compare carbon emissions for any route.", category: "EMISSIONS", page: "emissions" },
  { label: "Rates", description: "Check current freight rates across major trade lanes.", category: "RATES", page: "rates" },
  { label: "Insights", description: "View performance insights, trends, and shipment history.", category: "INSIGHTS", page: "insights" },
  { label: "Schedules", description: "Find upcoming vessel and flight schedules by port or carrier.", category: "SCHEDULES", page: "schedules" },
];

const filterPills = ["Tracking", "Schedules", "Insights", "Emissions", "Market Rates"];

// Map pill labels to page keys for filtering
const pillToPages: Record<string, Page> = {
  "Tracking": "tracking",
  "Schedules": "schedules",
  "Insights": "insights",
  "Emissions": "emissions",
  "Market Rates": "rates",
};

interface CommandKSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: Page) => void;
}

export function CommandKSearch({ isOpen, onClose, onNavigate }: CommandKSearchProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [activePill, setActivePill] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Filter suggested items based on query and active pill
  const filteredItems = suggestedItems.filter((item) => {
    const matchesQuery = !query || 
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase());
    const matchesPill = !activePill || item.page === pillToPages[activePill];
    return matchesQuery && matchesPill;
  });

  // Include Ask Fluent as a selectable item at the end
  const totalSelectableItems = filteredItems.length + 1; // +1 for Ask Fluent CTA

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(-1);
      setActivePill(null);
      // Focus the input after animation starts
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case "Escape":
        e.preventDefault();
        onClose();
        break;
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, totalSelectableItems - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < filteredItems.length) {
          onNavigate(filteredItems[selectedIndex].page);
          onClose();
        } else if (selectedIndex === filteredItems.length) {
          // Ask Fluent CTA selected
          onNavigate("ask-fluent");
          onClose();
        }
        break;
    }
  }, [isOpen, selectedIndex, filteredItems, totalSelectableItems, onClose, onNavigate]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Reset selected index when query or pill changes
  useEffect(() => {
    setSelectedIndex(-1);
  }, [query, activePill]);

  // Click outside to close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const handleSelectItem = (page: Page) => {
    onNavigate(page);
    onClose();
  };

  const handlePillClick = (pill: string) => {
    setActivePill(prev => prev === pill ? null : pill);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={handleBackdropClick}
        >
          {/* Dimmed backdrop */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Search Panel */}
          <motion.div
            ref={panelRef}
            className="fixed z-10 flex flex-col w-full max-w-[662px] shadow-[0px_16px_70px_-12px_rgba(0,0,0,0.3)]"
            style={{ top: 104, left: "50%", x: "-50%" }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Search Input */}
            <div className="bg-white h-[48px] relative rounded-tl-[6px] rounded-tr-[6px] shrink-0 w-full">
              <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-tl-[6px] rounded-tr-[6px]" />
              <div className="flex items-center justify-center size-full">
                <div className="flex items-center p-[16px] size-full">
                  <div className="flex flex-1 gap-[8px] items-center">
                    {/* Search Icon */}
                    <div className="relative shrink-0 size-[16px]">
                      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                        <path d={svgPaths.p3114e300} stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search or ask a question"
                      className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237] placeholder:text-[#2d3237] outline-none bg-transparent leading-[19px]"
                      onKeyDown={(e) => {
                        // Prevent default only for arrow keys to avoid cursor movement
                        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                          e.preventDefault();
                        }
                      }}
                    />
                  </div>
                  {/* Close Button */}
                  <div
                    className="flex items-center justify-center p-[4px] rounded-[4px] shrink-0 size-[24px] cursor-pointer hover:bg-[#f6f6f6]"
                    onClick={onClose}
                  >
                    <div className="relative shrink-0 size-[16px]">
                      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                        <path d="M12 4L4 12M4 4L12 12" stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="bg-white relative shrink-0 w-full rounded-[0px]">
              <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-r border-solid inset-0 pointer-events-none" />
              <div className="flex flex-col gap-[16px] items-start p-[16px] relative w-full">
                {/* Filter Pills */}
                <div className="flex gap-[4px] items-center shrink-0 flex-wrap">
                  {filterPills.map((pill) => (
                    <div
                      key={pill}
                      className={`flex h-[32px] items-center px-[12px] rounded-[30px] shrink-0 cursor-pointer relative ${activePill === pill ? "bg-[#0795ff]" : ""}`}
                      onClick={() => handlePillClick(pill)}
                    >
                      <div aria-hidden="true" className={`absolute border-[1.5px] border-solid inset-0 pointer-events-none rounded-[30px] ${activePill === pill ? "border-[#0795ff]" : "border-[#dbdee1]"}`} />
                      <p className={`font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-center leading-none ${activePill === pill ? "text-white" : "text-[#2c3238]"}`}>{pill}</p>
                    </div>
                  ))}
                </div>

                {/* Suggested Section */}
                <div className="flex flex-col gap-[16px] items-start shrink-0 w-full">
                  <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[14px] text-[#2d3237]">Suggested</p>
                  <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
                    {filteredItems.length > 0 ? (
                      filteredItems.map((item, index) => (
                        <div
                          key={item.label}
                          className={`flex items-center justify-between shrink-0 w-full cursor-pointer rounded-[4px] px-[4px] py-[2px] ${selectedIndex === index ? "bg-[#f0f7ff]" : "hover:bg-[#f6f6f6]"}`}
                          onClick={() => handleSelectItem(item.page)}
                          onMouseEnter={() => setSelectedIndex(index)}
                        >
                          <div className="flex gap-[8px] items-center shrink-0">
                            <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2c3238] leading-none overflow-hidden text-ellipsis whitespace-nowrap">{item.description}</p>
                          </div>
                          <div className="bg-[#f6f6f6] flex flex-col items-start px-[4px] py-[5px] shrink-0">
                            <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] text-center text-[#2d3237] leading-[normal]">{item.category}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#7b7b7b] leading-[19px]">No results found.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Ask Fluent CTA */}
            <div className="bg-white relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-r border-solid inset-0 pointer-events-none" />
              <div className="flex flex-col items-start p-[16px] relative w-full">
                <div
                  className={`bg-[#f6f6f6] relative shrink-0 w-full cursor-pointer rounded-[4px] ${selectedIndex === filteredItems.length ? "ring-2 ring-[#0795ff] ring-inset" : "hover:bg-[#eeeeee]"}`}
                  onClick={() => handleSelectItem("ask-fluent")}
                  onMouseEnter={() => setSelectedIndex(filteredItems.length)}
                >
                  <div className="flex items-center size-full">
                    <div className="flex gap-[12px] items-center px-[12px] py-[10px] w-full">
                      {/* Logo */}
                      <div className="bg-[#2c3238] flex flex-col items-start p-[8px] shrink-0 w-[45px]">
                        <div className="h-[29.394px] relative shrink-0 w-[30px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.0002 29.3935">
                            <path d={svgPaths.p28291b00} fill="#0795FF" />
                            <path d={svgPaths.p9e21200} fill="#0795FF" />
                            <path d={svgPaths.p13cdce00} fill="#0795FF" />
                            <path d={svgPaths.p356c0f80} fill="#0795FF" />
                            <path d={svgPaths.pa807500} fill="white" />
                          </svg>
                        </div>
                      </div>
                      {/* Text */}
                      <div className="flex flex-1 flex-col items-start min-w-0">
                        <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237] w-full">
                          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#2d3237]">Ask Fluent AI (Beta)</span>
                          <br />
                          <span className="leading-[19px]">Here to help with routing, schedules, ETAs, and market rates</span>
                        </p>
                      </div>
                      {/* Arrow button */}
                      <div className="bg-[#0795ff] flex flex-col items-center justify-center p-[8px] rounded-[4px] shrink-0 size-[24px]">
                        <div className="relative shrink-0 size-[16px]">
                          <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                            <path d={svgPaths.p3f191380} stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Keyboard Navigation Footer */}
            <div className="bg-white relative shrink-0 w-full rounded-bl-[6px] rounded-br-[6px]">
              <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[6px] rounded-br-[6px]" />
              <div className="flex items-start p-[16px] relative size-full">
                <div className="flex flex-1 gap-[8px] h-[16px] items-center">
                  <div className="flex flex-1 gap-[8px] h-[16px] items-center">
                    {/* Navigate */}
                    <div className="flex gap-[4px] items-center shrink-0">
                      <div className="flex gap-[4px] items-center shrink-0">
                        {/* Up arrow */}
                        <div className="relative shrink-0 size-[16px]">
                          <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                            <path d={svgPaths.p14089660} stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </svg>
                        </div>
                        {/* Down arrow */}
                        <div className="relative shrink-0 size-[16px] rotate-180">
                          <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                            <path d={svgPaths.p14089660} stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </svg>
                        </div>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237] leading-[normal]">Navigate</p>
                    </div>
                    {/* Esc to exit */}
                    <div className="flex gap-[4px] items-center shrink-0">
                      <div className="relative shrink-0 size-[16px]">
                        <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                          <g clipPath="url(#escClip)">
                            <path d={svgPaths.p10073680} stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </g>
                          <defs>
                            <clipPath id="escClip">
                              <rect fill="white" height="16" width="16" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237] leading-[normal]">Esc to exit</p>
                    </div>
                  </div>
                  {/* Select */}
                  <div className="flex gap-[4px] items-center shrink-0">
                    <div className="relative shrink-0 size-[16px]">
                      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                        <path d={svgPaths.p2420ab80} stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                    <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237] leading-[normal]">Select</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}