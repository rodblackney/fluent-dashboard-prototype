import svgPaths from "../../imports/svg-e0bckxgbub";
import imgImage8 from "figma:asset/0784b95186e11110cfb196db8030f4a41f2a8e44.png";
import type { Page } from "./Navigation";
import { useState, useEffect, useRef } from "react";
import { ActivityFeedCard } from "./ActivityFeedCard";
import type { FeedSection, SortOption } from "./ActivityFeedCard";
import { NewsFeedCard } from "./NewsFeedCard";
import type { NewsFeedSection, NewsSortOption } from "./NewsFeedCard";
import arrowIconPaths from "../../imports/svg-1m3hjcgx7k";

import svgIconPaths from "../../imports/svg-mbo252orkt";
import pillSvgPaths from "../../imports/svg-86ttarvpel";
import shipmentPackageSvg from "../../imports/svg-f9aq2h1ey4";
import shipmentContainerSvg from "../../imports/svg-yi1atmjf8j";
import shipmentPlaneSvg from "../../imports/svg-wqhct4mjel";

interface DashboardContentProps {
  onNavigate: (page: Page) => void;
  onOpenSearch?: () => void;
}

const PLACEHOLDER_QUERIES = [
  "Check ocean schedules departing from...",
  "View current market rates for air freight to New York",
  "Where is my shipment right now?",
  "Are there any shipment delays?"
];

export function DashboardContent({
  onNavigate,
  onOpenSearch,
}: {
  onNavigate: (page: Page) => void;
  onOpenSearch?: () => void;
}) {
  const [inputValue, setInputValue] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  // Map zoom and pan state
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPosition, setMapPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Other missing state
  const [activeTab, setActiveTab] = useState<"shipments" | "news">("shipments");
  const [sortBy, setSortBy] = useState<SortOption>("eta-soonest");
  const [newsSortBy, setNewsSortBy] = useState<NewsSortOption>("latest");
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);


  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const placeholders = [
    "Check ocean schedules departing from...",
    "View current market rates for air freight to New York",
    "Where is my shipment right now?",
    "Are there any shipment delays?"
  ];

  // Typewriter effect for placeholder
  useEffect(() => {
    if (inputValue === "") {
      const targetText = placeholders[placeholderIndex];
      let currentIndex = 0;
      
      // Clear any existing typing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Type out the text character by character
      const typeNextChar = () => {
        if (currentIndex <= targetText.length) {
          setDisplayText(targetText.substring(0, currentIndex));
          currentIndex++;
          typingTimeoutRef.current = setTimeout(typeNextChar, 40); // 40ms per character
        } else {
          // Wait 2 seconds after typing completes, then move to next
          typingTimeoutRef.current = setTimeout(() => {
            setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
          }, 2000);
        }
      };

      typeNextChar();

      return () => {
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
        }
      };
    } else {
      setDisplayText("");
    }
  }, [placeholderIndex, inputValue]);

  const handleTabChange = (tab: "shipments" | "news") => {
    if (tab === activeTab) return;
    setActiveTab(tab);
  };

  const handleSuggestionClick = (text: string, action: string) => {
    setInputValue(text);
    setSelectedSuggestion(action);
  };

  const handleSubmit = () => {
    // Handle submission logic
    console.log("Submitting:", inputValue, "with context:", selectedSuggestion);
    // Navigate to Ask Fluent page
    onNavigate("ask-fluent");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  // Determine if we should show suggestions
  const showSuggestions = inputValue.length > 0 || isFocused;

  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest('[data-prompt-container]')) {
      setIsFocused(false);
    }
  };

  useEffect(() => {
    if (showSuggestions) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSuggestions]);

  // Close sort dropdown on outside click
  useEffect(() => {
    const handleSortClickOutside = (e: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setSortDropdownOpen(false);
      }
    };
    if (sortDropdownOpen) {
      document.addEventListener('mousedown', handleSortClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleSortClickOutside);
  }, [sortDropdownOpen]);

  // Sample suggestions - in production these would be dynamic based on input
  const suggestions = [
    { text: "Fastest shipping route between Tokyo → Los Angeles", action: "ROUTE" },
    { text: "View ocean schedules for Tokyo → Los Angeles", action: "SCHEDULES" },
    { text: "View current market rates for Tokyo → Los Angeles", action: "RATES" },
  ];

  const extractContext = (input: string) => {
    // Simple extraction - in production this would be more sophisticated
    if (input.toLowerCase().includes("tokyo") && input.toLowerCase().includes("los angeles")) {
      return "Tokyo to Los Angeles";
    }
    return "";
  };





  // Map zoom and pan handlers
  const handleMapWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    const newZoom = Math.min(Math.max(1, mapZoom + delta), 3); // Min 1x, Max 3x
    setMapZoom(newZoom);
  };

  const handleMapMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - mapPosition.x, y: e.clientY - mapPosition.y });
  };

  const handleMapMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      setMapPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMapMouseUp = () => {
    setIsDragging(false);
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) {
      // Click to zoom in
      const newZoom = Math.min(mapZoom * 1.3, 3);
      setMapZoom(newZoom);
    }
  };

  const handleZoomIn = () => {
    setMapZoom(prev => Math.min(prev + 0.3, 3));
  };

  const handleZoomOut = () => {
    setMapZoom(prev => Math.max(prev - 0.3, 1));
  };

  const handleResetZoom = () => {
    setMapZoom(1);
    setMapPosition({ x: 0, y: 0 });
  };

  // News data organized by sections — matching Figma design
  const newsSections: NewsFeedSection[] = [
    {
      title: "Active Disruptions",
      key: "active-disruptions",
      defaultExpanded: true,
      collapsible: false,
      items: [
        { id: "NEWS-001", title: "Air Capacity Constraint", titleSuffix: "— Shanghai (CNSHA)", description: "Severe: Reduced outbound capacity due to crew shortages", meta: "Air · Spot rates increasing · 27 Feb 2026", iconType: "warning-red" },
        { id: "NEWS-002", title: "Typhoon Risk", titleSuffix: "— Philippines (MNL / CEB)", description: "Severe: Eastbound sailings expected 2–3 day delay", meta: "Air & Ocean · 2 hours ago · 27 Feb 2026", iconType: "warning-red" },
        { id: "NEWS-003", title: "Port Congestion", titleSuffix: "— Los Angeles (USLAX)", description: "Advisory: Increased import volumes causing 24–48 hr dwell delays", meta: "Containers · 5 mins ago 27 Feb 2026", iconType: "warning-yellow" },
        { id: "NEWS-004", title: "Rail Strike", titleSuffix: "— Northern Italy", description: "Advisory: Terminal operations suspended for 36 hrs", meta: "Rail & Road · 12 impacted containers, 27 Feb 2026", iconType: "warning-yellow" },
        { id: "NEWS-005", title: "Customs Processing Delays", titleSuffix: "— Rotterdam (NLRTM)", description: "Advisory: Increased inspections for electronics imports", meta: "Ocean · 48–72 hr clearance delay · 27 Feb 2026", iconType: "warning-yellow" },
      ],
    },
    {
      title: "Monitoring",
      key: "monitoring",
      defaultExpanded: true,
      continueCard: true,
      collapsible: false,
      items: [
        { id: "NEWS-006", title: "Potential Port Labour Action", titleSuffix: "— Vancouver (CAVAN)", description: "Monitoring: Union negotiations ongoing, strike vote scheduled 3 Mar", meta: "Ocean · West Coast Canada", iconType: "warning-red" },
        { id: "NEWS-007", title: "Weather System Developing", titleSuffix: "— South China Sea", description: "Monitoring: Tropical depression forming, possible escalation in 48 hrs", meta: "Ocean · Forecast model update", iconType: "warning-yellow" },
      ],
    },
    {
      title: "Industry News",
      key: "industry-news",
      defaultExpanded: true,
      continueCard: true,
      collapsible: false,
      items: [
        { id: "NEWS-008", title: "Maersk Announces New Asia", titleSuffix: "— US Service Rotation", description: "Carrier adjusting weekly schedule to improve west coast reliability", meta: "Ocean · Effective March 2026", iconType: "news" },
        { id: "NEWS-009", title: "IMO Updates Emissions Reporting Guidelines", description: "New compliance standards for Scope 3 shipping emissions", meta: "Regulatory · Applies to EU trade lanes", iconType: "news" },
        { id: "NEWS-010", title: "Red Sea Transit Volumes Stabilising", description: "Insurance premiums easing as security conditions improve", meta: "Ocean · Market update", iconType: "news" },
        { id: "NEWS-011", title: "Red Sea Transit Volumes Stabilising", description: "Insurance premiums easing as security conditions improve", meta: "Ocean · Market update", iconType: "news" },
        { id: "NEWS-012", title: "Air Freight Rates Decline 4% Week-on-Week", description: "Carrier adjusting weekly schedule to improve west coast reliability", meta: "Air · Market update", iconType: "news" },
      ],
    },
    {
      title: "Resolved",
      key: "resolved",
      defaultExpanded: true,
      continueCard: true,
      items: [
        { id: "NEWS-013", title: "Typhoon Risk", titleSuffix: "— Philippines (MNL / CEB)", description: "Disruption Severe: Eastbound sailings expected 2–3 day delay", meta: "Air & Ocean · 2 hours ago · 27 Feb 2026", iconType: "warning-red" },
        { id: "NEWS-014", title: "Port Congestion", titleSuffix: "— Los Angeles (USLAX)", description: "Disruption Advisory: Increased import volumes causing 24–48 hr dwell delays", meta: "Containers · 5 mins ago 27 Feb 2026", iconType: "warning-yellow" },
      ],
    },
  ];

  // Shipment data — categorized by risk level matching Figma design
  const shipmentSections: FeedSection[] = [
    {
      title: "Exceptions",
      key: "exceptions",
      count: 3,
      defaultExpanded: true,
      defaultItemsExpanded: true,
      collapsible: false,
      items: [
        {
          id: "OOLU738910", event: "Late aircraft arrival (DOH)", subtitle: "Air · MXP → MEL · Landed MEL 03:59", mode: "AWB", type: "plane", timeAgo: "", date: "27 Feb 2026", statusLabel: "Delayed +18 hrs", statusColor: "#c92121",
          gridDetails: [
            { left: { label: "ID", value: "176-45873210" }, right: { label: "Journey", value: "MXP → MEL" } },
            { left: { label: "Type", value: "Air Waybill" }, right: { label: "Event", value: "Landed in Melbourne" } },
            { left: { label: "Carrier", value: "Qantas" }, right: { label: "Local time", value: "03:59" } },
            { left: { label: "Flight", value: "QF063" }, right: { label: "Aircraft", value: "B787-9" } },
          ],
        },
        {
          id: "OOLU738910", event: "Late aircraft arrival (DOH)", subtitle: "Air · MXP → MEL · Landed MEL 03:59", mode: "BL", type: "plane", timeAgo: "", date: "27 Feb 2026", statusLabel: "Delayed +18 hrs", statusColor: "#c92121",
          gridDetails: [
            { left: { label: "ID", value: "982-77120458" }, right: { label: "Journey", value: "YTN → LAX" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "Awaiting berth" } },
            { left: { label: "Carrier", value: "MSC" }, right: { label: "Last update", value: "27 Feb 2026 · 08:14" } },
            { left: { label: "Vessel", value: "MSC Aurora" }, right: { label: "Containers", value: "3" } },
          ],
        },
        {
          id: "OOLU738910", event: "Late aircraft arrival (DOH)", subtitle: "Air · MXP → MEL · Landed MEL 03:59", mode: "BL", type: "plane", timeAgo: "", date: "27 Feb 2026", statusLabel: "Delayed +18 hrs", statusColor: "#c92121",
          gridDetails: [
            { left: { label: "ID", value: "771-99234188" }, right: { label: "Journey", value: "SIN → RTM" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "At terminal" } },
            { left: { label: "Carrier", value: "CMA CGM" }, right: { label: "Last update", value: "27 Feb 2026 · 14:22" } },
            { left: { label: "Vessel", value: "CMA Horizon" }, right: { label: "Dwell time", value: "72 hrs" } },
          ],
        },
      ],
    },
    {
      title: "At Risk",
      key: "at-risk",
      count: 8,
      defaultExpanded: true,
      items: [
        {
          id: "OOLU738910", event: "Late aircraft arrival (DOH)", subtitle: "Air · MXP → MEL · Landed MEL 03:59", mode: "AWB", type: "plane", timeAgo: "", date: "27 Feb 2026", statusLabel: "Delayed +18 hrs", statusColor: "#c92121",
          gridDetails: [
            { left: { label: "ID", value: "176-45873210" }, right: { label: "Journey", value: "MXP → MEL" } },
            { left: { label: "Type", value: "Air Waybill" }, right: { label: "Event", value: "Landed in Melbourne" } },
            { left: { label: "Carrier", value: "Qantas" }, right: { label: "Local time", value: "03:59" } },
            { left: { label: "Flight", value: "QF063" }, right: { label: "Aircraft", value: "B787-9" } },
          ],
        },
        {
          id: "MAEU4728190", event: "Uplift Pending", subtitle: "Air · PVG → FRA · Awaiting carrier confirmation", mode: "AWB", type: "plane", timeAgo: "", date: "3 Mar 2026", statusLabel: "ETA", statusColor: "#2d3237",
          gridDetails: [
            { left: { label: "ID", value: "AWB-4728190" }, right: { label: "Journey", value: "PVG → FRA" } },
            { left: { label: "Type", value: "Air Waybill" }, right: { label: "Event", value: "Awaiting uplift" } },
            { left: { label: "Carrier", value: "Air China" }, right: { label: "ETA", value: "3 Mar 2026" } },
            { left: { label: "Status", value: "Pending" }, right: { label: "Customs", value: "Awaiting carrier confirmation" } },
          ],
        },
        {
          id: "ONEU9928172", event: "Weather advisory (48h)", subtitle: "Ocean · KRPUS → USNYC · Storm advisory", mode: "Container", type: "ship", timeAgo: "", date: "4 Mar 2026", statusLabel: "ETA", statusColor: "#2d3237",
          gridDetails: [
            { left: { label: "ID", value: "BL-9928172" }, right: { label: "Journey", value: "KRPUS → USNYC" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "Storm advisory" } },
            { left: { label: "Carrier", value: "ONE" }, right: { label: "ETA", value: "4 Mar 2026" } },
            { left: { label: "Vessel", value: "MSC Aurora" }, right: { label: "Advisory", value: "Weather delay 48h" } },
          ],
        },
        {
          id: "DHL3920182", event: "Customs hold", subtitle: "Air · HKG → SYD · Clearance pending", mode: "AWB", type: "plane", timeAgo: "", date: "5 Mar 2026", statusLabel: "ETA", statusColor: "#2d3237",
          gridDetails: [
            { left: { label: "ID", value: "AWB-3920182" }, right: { label: "Journey", value: "HKG → SYD" } },
            { left: { label: "Type", value: "Air Waybill" }, right: { label: "Event", value: "Customs hold" } },
            { left: { label: "Carrier", value: "DHL" }, right: { label: "ETA", value: "5 Mar 2026" } },
            { left: { label: "Status", value: "Hold" }, right: { label: "Customs", value: "Clearance pending" } },
          ],
        },
        {
          id: "DHL3920182", event: "Customs hold", subtitle: "Air · HKG → SYD · Clearance pending", mode: "AWB", type: "plane", timeAgo: "", date: "6 Mar 2026", statusLabel: "ETA", statusColor: "#2d3237",
          gridDetails: [
            { left: { label: "ID", value: "AWB-3920183" }, right: { label: "Journey", value: "HKG → SYD" } },
            { left: { label: "Type", value: "Air Waybill" }, right: { label: "Event", value: "Customs hold" } },
            { left: { label: "Carrier", value: "DHL" }, right: { label: "ETA", value: "6 Mar 2026" } },
            { left: { label: "Status", value: "Hold" }, right: { label: "Customs", value: "Clearance pending" } },
          ],
        },
      ],
    },
    {
      title: "On Track",
      key: "on-track",
      count: 247,
      defaultExpanded: true,
      continueCard: true,
      items: [
        {
          id: "CMAU8821001", event: "Departed origin", subtitle: "Ocean · CNSHA → LGB", mode: "Container", type: "ship", timeAgo: "", date: "4 Mar 2026", statusLabel: "ETA", statusColor: "#538615",
          gridDetails: [
            { left: { label: "ID", value: "BL-8821001" }, right: { label: "Journey", value: "CNSHA → LGB" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "Departed origin" } },
            { left: { label: "Carrier", value: "COSCO" }, right: { label: "ETD", value: "27 Feb 2026" } },
            { left: { label: "Vessel", value: "COSCO SHIPPING ARIES" }, right: { label: "ETA", value: "4 Mar 2026" } },
          ],
        },
        {
          id: "QTR0091827", event: "In transit", subtitle: "Air · SYD → LAX", mode: "AWB", type: "plane", timeAgo: "", date: "5 Mar 2026", statusLabel: "ETA", statusColor: "#538615",
          gridDetails: [
            { left: { label: "ID", value: "AWB-0091827" }, right: { label: "Journey", value: "SYD → LAX" } },
            { left: { label: "Type", value: "Air Waybill" }, right: { label: "Event", value: "In transit" } },
            { left: { label: "Carrier", value: "Qatar Airways" }, right: { label: "ETA", value: "5 Mar 2026" } },
            { left: { label: "Flight", value: "QR908" }, right: { label: "Customs", value: "Pre-cleared" } },
          ],
        },
        {
          id: "MSCU7710293", event: "Vessel en route", subtitle: "Ocean · YTN → LAX", mode: "Container", type: "ship", timeAgo: "", date: "4 Mar 2026", statusLabel: "ETA", statusColor: "#538615",
          gridDetails: [
            { left: { label: "ID", value: "BL-7710293" }, right: { label: "Journey", value: "YTN → LAX" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "Vessel en route" } },
            { left: { label: "Carrier", value: "MSC" }, right: { label: "ETA", value: "4 Mar 2026" } },
            { left: { label: "Vessel", value: "MSC GULSUN" }, right: { label: "Position", value: "Pacific Ocean" } },
          ],
        },
        {
          id: "ANLU4920182", event: "Cleared export", subtitle: "Ocean · CNSHA → LGB", mode: "Container", type: "container", timeAgo: "", date: "4 Mar 2026", statusLabel: "ETA", statusColor: "#538615",
          gridDetails: [
            { left: { label: "ID", value: "BL-4920182" }, right: { label: "Journey", value: "CNSHA → LGB" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "Cleared export" } },
            { left: { label: "Carrier", value: "ANL" }, right: { label: "ETA", value: "4 Mar 2026" } },
            { left: { label: "Status", value: "Export cleared" }, right: { label: "Next", value: "Loading on vessel" } },
          ],
        },
        {
          id: "HMMU2093847", event: "Discharged terminal", subtitle: "Ocean · RTM → HAM", mode: "Container", type: "ship", timeAgo: "", date: "4 Mar 2026", statusLabel: "ETA", statusColor: "#538615",
          gridDetails: [
            { left: { label: "ID", value: "BL-2093847" }, right: { label: "Journey", value: "RTM → HAM" } },
            { left: { label: "Type", value: "Bill of Lading" }, right: { label: "Event", value: "Discharged terminal" } },
            { left: { label: "Carrier", value: "Maersk" }, right: { label: "ETA", value: "4 Mar 2026" } },
            { left: { label: "Vessel", value: "MAERSK EINDHOVEN" }, right: { label: "Position", value: "At terminal" } },
          ],
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col flex-1 h-full min-w-0 overflow-auto bg-[#f6f6f6]">
      {/* Breadcrumb - hidden on mobile */}
      <div className="bg-white h-[48px] relative shrink-0 w-full hidden md:block">
        <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center size-full">
          <div className="flex items-start justify-between p-[16px] size-full">
            <div className="flex gap-[8px] items-center shrink-0">
              <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[#7b7b7b] text-[14px]">Home</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Single Container for All Zones */}
      <div className="flex-1 overflow-auto">
        <div className="w-full max-w-[1440px] mx-auto px-[16px] py-[24px] flex flex-col gap-[20px]">
          
          {/* ZONE 1: Dashboard Hero */}
          <div className="flex flex-col items-center">
            <div className="flex flex-col gap-[4px] items-center mb-[16px]">
              <div className="bg-[#ffe96c] flex items-center justify-center p-[4px] h-[22px]">
                <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] text-black uppercase">
                  PLAN: PRO &bull; <span className="underline">UPGRADE</span>
                </p>
              </div>
              <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[36px] text-[#2d3237] text-[32px] text-center tracking-[0.32px]">Afternoon, Archie</p>
            </div>

            {/* Chat Composer */}
            <div className="w-full max-w-[662px] mb-[16px] relative" data-prompt-container>
              <div className="bg-white rounded-[8px] border border-[#dbdee1] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
                {/* Input Section */}
                <div className="flex items-center px-[16px] py-[12px] gap-[12px]">
                  <div className="flex-1 flex items-center min-h-[24px]">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => {
                        setInputValue(e.target.value);
                        setSelectedSuggestion(null); // Reset selection when typing
                      }}
                      onFocus={() => setIsFocused(true)}
                      placeholder={displayText}
                      className="input-dark-text w-full bg-transparent font-['SF_Pro_Text:Regular',sans-serif] text-[15px] leading-[24px] outline-none placeholder:text-[#b8bec4] transition-colors"
                      style={{ 
                        color: '#2d3237',
                        WebkitTextFillColor: '#2d3237',
                        opacity: 1
                      }}
                      aria-label="Ask Fluent"
                      onKeyDown={handleKeyDown}
                    />
                  </div>
                  <div className="flex gap-[8px] items-center shrink-0">
                    <svg className="size-[18px] text-[#b8bec4]" fill="none" viewBox="0 0 16 16">
                      <path d={svgPaths.pbea0700} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                    <button 
                      className="bg-[#0795ff] rounded-[6px] size-[28px] flex items-center justify-center hover:bg-[#0680e0] transition-colors shrink-0"
                      aria-label="Send message"
                      onClick={handleSubmit}
                    >
                      <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                        <path d={svgPaths.p3f191380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Suggestions Panel - Absolute positioned overlay */}
              {showSuggestions && (
                <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white rounded-[8px] border border-[#dbdee1] shadow-[0px_8px_16px_0px_rgba(0,0,0,0.12),0px_2px_4px_0px_rgba(0,0,0,0.08)] z-50">
                  {/* Suggested Header */}
                  <div className="px-[16px] pt-[16px] pb-[4px]">
                    <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[14px] leading-[19px] text-[#2d3237]">Suggested</p>
                  </div>

                  {/* Suggestion Items */}
                  <div className="flex flex-col px-[16px] pb-[12px]">
                    <button
                      onClick={() => handleSuggestionClick(suggestions[0].text, suggestions[0].action)}
                      className="flex items-center justify-between py-[8px] hover:opacity-70 transition-opacity cursor-pointer group text-left"
                    >
                      <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[15px] leading-[22px] text-[#2d3237] flex-1 pr-[12px]">
                        Fastest shipping route between <span className="font-['SF_Pro_Text:Semibold',sans-serif]">Tokyo → Los Angeles</span>
                      </span>
                      <span className="px-[6px] py-[3px] bg-[#f6f6f6] rounded-[4px] font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] leading-[16px] text-[#2d3237] shrink-0 uppercase">
                        ROUTE
                      </span>
                    </button>

                    <button
                      onClick={() => handleSuggestionClick(suggestions[1].text, suggestions[1].action)}
                      className="flex items-center justify-between py-[8px] hover:opacity-70 transition-opacity cursor-pointer group text-left"
                    >
                      <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[15px] leading-[22px] text-[#2d3237] flex-1 pr-[12px]">
                        View ocean schedules for <span className="font-['SF_Pro_Text:Semibold',sans-serif]">Tokyo → Los Angeles</span>
                      </span>
                      <span className="px-[6px] py-[3px] bg-[#f6f6f6] rounded-[4px] font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] leading-[16px] text-[#2d3237] shrink-0 uppercase">
                        SCHEDULES
                      </span>
                    </button>

                    <button
                      onClick={() => handleSuggestionClick(suggestions[2].text, suggestions[2].action)}
                      className="flex items-center justify-between py-[8px] hover:opacity-70 transition-opacity cursor-pointer group text-left"
                    >
                      <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[15px] leading-[22px] text-[#2d3237] flex-1 pr-[12px]">
                        View current market rates for <span className="font-['SF_Pro_Text:Semibold',sans-serif]">Tokyo → Los Angeles</span>
                      </span>
                      <span className="px-[6px] py-[3px] bg-[#f6f6f6] rounded-[4px] font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] leading-[16px] text-[#2d3237] shrink-0 uppercase">
                        RATES
                      </span>
                    </button>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-[#dbdee1]" />

                  {/* Bottom Helper */}
                  <div className="flex items-center justify-between px-[16px] py-[16px]">
                    <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[15px] leading-[22px] text-[#2d3237] flex-1 pr-[8px]">
                      Press <span className="font-['SF_Pro_Text:Semibold',sans-serif]">Enter</span> to ask Fluent about{" "}
                      <span className="font-['SF_Pro_Text:Semibold',sans-serif]">"{extractContext(inputValue) || "Tokyo to Los Angeles"}"</span>.
                    </p>
                    <div className="flex items-center gap-[6px] text-[#2d3237] shrink-0">
                      <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                        <path d={arrowIconPaths.p2420ab80} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                      <span className="font-['SF_Pro_Text:Semibold',sans-serif] text-[15px] leading-[22px]">Ask Fluent</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-[8px] items-center justify-center mb-[24px]">
              {[
                "Where is my shipment?",
                "Are there any shipment delays?",
                "What are the latest rates?"
              ].map((text) => (
                <button 
                  key={text} 
                  className="flex items-center px-[12px] h-[32px] rounded-[30px] border border-[#dbdee1] bg-transparent cursor-pointer hover:bg-white hover:border-[#dbdee1] active:translate-y-px transition-all"
                >
                  <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237]">{text}</p>
                </button>
              ))}
            </div>
          </div>

          {/* ZONE 2: Product Shortcuts */}
          <div className="w-full">
            {/* Desktop/Tablet: Horizontal Flex Layout */}
            <div className="hidden md:flex items-start">
              {[
                { name: "Track a shipment", page: "tracking" as Page, icon: svgPaths.pace200, secondPath: svgPaths.p7dce040, hasSecondPath: true },
                { name: "Search schedules", page: "schedules" as Page, icon: svgPaths.p196f0800, hasSecondPath: false },
                { name: "Explore routes", page: "routing" as Page, icon: svgPaths.p10c88600, hasSecondPath: false },
                { name: "Explore ports", page: "tracking" as Page, icon: svgPaths.p25ad400, hasSecondPath: false },
              ].map((shortcut, index, arr) => (
                <button
                  key={shortcut.name}
                  onClick={() => onNavigate(shortcut.page)}
                  className={`bg-white flex-[1_0_0] h-[56px] min-h-px min-w-px relative ${
                    index === 0 ? 'rounded-bl-[4px] rounded-tl-[4px]' : ''
                  } ${
                    index === arr.length - 1 ? 'rounded-br-[4px] rounded-tr-[4px]' : ''
                  } hover:bg-[#f9f9f9] transition-colors`}
                >
                  <div aria-hidden="true" className={`absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none ${
                    index === 0 ? 'rounded-bl-[4.5px] rounded-tl-[4.5px]' : ''
                  } ${
                    index === arr.length - 1 ? 'rounded-br-[4.5px] rounded-tr-[4.5px]' : ''
                  }`} />
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="content-stretch flex gap-[8px] items-center justify-center p-[16px] relative size-full">
                      <div className="relative shrink-0 size-[24px]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                          <path d={shortcut.icon} stroke="#003968" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          {shortcut.hasSecondPath && shortcut.secondPath && (
                            <path d={shortcut.secondPath} stroke="#003968" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          )}
                        </svg>
                      </div>
                      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
                        <p className="leading-[normal]">{shortcut.name}</p>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Mobile: 2-col Grid Layout */}
            <div className="grid grid-cols-2 md:hidden gap-0 bg-white border border-[#dbdee1] rounded-[8px] overflow-hidden shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)]">
              {[
                { name: "Track a shipment", page: "tracking" as Page, icon: svgPaths.pace200, secondPath: svgPaths.p7dce040, hasSecondPath: true },
                { name: "Search schedules", page: "schedules" as Page, icon: svgPaths.p196f0800, hasSecondPath: false },
                { name: "Explore routes", page: "routing" as Page, icon: svgPaths.p10c88600, hasSecondPath: false },
                { name: "Explore ports", page: "tracking" as Page, icon: svgPaths.p25ad400, hasSecondPath: false },
              ].map((shortcut, index) => (
                <button
                  key={shortcut.name}
                  onClick={() => onNavigate(shortcut.page)}
                  className={`flex flex-col items-center justify-center gap-[8px] py-[24px] px-[16px] hover:bg-[#f9f9f9] transition-colors ${
                    index < 2 ? 'border-b border-[#dbdee1]' : ''
                  } ${
                    index % 2 === 0 ? 'border-r border-[#dbdee1]' : ''
                  }`}
                >
                  <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
                    <path d={shortcut.icon} stroke="#003968" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    {shortcut.hasSecondPath && shortcut.secondPath && (
                      <path d={shortcut.secondPath} stroke="#003968" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    )}
                  </svg>
                  <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#003968]">{shortcut.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ZONE 3: Activity Section */}
          <div className="flex flex-col md:flex-row gap-[16px] w-full">
            {/* Activity Feed */}
            <div className="flex-1 basis-0 min-w-0">
              {/* Stats Grid - mobile only, above activity feed */}
              <div className="grid grid-cols-2 gap-px bg-[#dbdee1] rounded-[8px] overflow-hidden mb-[16px] md:hidden">
                {[
                  { value: "247", label: "Active Shipments", trend: null, trendColor: "#538615", page: "tracking" as Page },
                  { value: "12", label: "Pending Actions", trend: null, trendColor: "", page: null },
                  { value: "12", label: "Delayed Shipments", trend: null, trendColor: "#c92121", page: null },
                  { value: "89%", label: "On-Time Rate", trend: null, trendColor: "", page: null },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`bg-white p-[16px] ${stat.page ? "cursor-pointer hover:bg-[#f6f8fa] transition-colors" : ""}`}
                    onClick={() => stat.page && onNavigate(stat.page)}
                    role={stat.page ? "button" : undefined}
                    tabIndex={stat.page ? 0 : undefined}
                  >
                    <p className="font-['SF_Pro_Display:Semibold',sans-serif] text-[24px] text-[#2d3237]">{stat.value}</p>
                    <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#7b7b7b]">{stat.label}</p>
                    {stat.trend && (
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[12px] leading-[16px] mt-[4px]" style={{ color: stat.trendColor }}>{stat.trend}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Activity Feed Section */}
              <div className="flex flex-col gap-[4px]">
                {/* Summary Line */}
                <div className="flex gap-[8px] h-[32px] items-center w-full">
                    <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] text-[#2d3237] text-[16px] whitespace-nowrap">
                      <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px]">Exceptions</span>
                      <span className="leading-[24px]">(3)</span>
                      <span className="leading-[24px]">{` · `}</span>
                      <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px]">At Risk</span>
                      <span className="leading-[24px]">(8)</span>
                      <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px]">{` · On Track`}</span>
                      <span className="leading-[24px]">(247)</span>
                    </p>
                  </div>

                {/* Tab Bar + Sort */}
                <div className="flex items-center justify-between gap-[8px] px-[0px] pt-[0px] pb-[16px]">
                  {/* Segmented Tabs + Search */}
                  <div className="flex items-center gap-[8px]">
                    <div className="bg-white relative rounded-[6px]">
                      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
                      <div className="flex gap-[2px] items-start p-[4px] relative">
                        <button
                          onClick={() => handleTabChange("shipments")}
                          className={`flex h-[32px] items-center justify-center px-[12px] py-[11px] rounded-[4px] shrink-0 ${activeTab === "shipments" ? "bg-[#0795ff]" : ""}`}
                        >
                          <span className={`font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-none text-center ${
                            activeTab === "shipments" ? "text-white" : "text-[#7b7b7b]"
                          }`}>Shipments</span>
                        </button>
                        <button
                          onClick={() => handleTabChange("news")}
                          className={`flex h-[32px] items-center justify-center px-[12px] py-[11px] rounded-[4px] shrink-0 ${activeTab === "news" ? "bg-[#0795ff]" : ""}`}
                        >
                          <span className={`font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-none ${
                            activeTab === "news" ? "text-white" : "text-[#7b7b7b]"
                          }`}>News &amp; Alerts</span>
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenSearch?.()}
                      className="flex items-center justify-center size-[40px] cursor-pointer hover:bg-[#f0f0f0] rounded-[4px] transition-colors"
                      aria-label="Search shipments (⌘K)"
                      title="Search (⌘K)"
                    >
                      <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
                        <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#2d3237" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        <path d="M21 21L16.65 16.65" stroke="#2d3237" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>

                  {/* Sort */}
                  <div className="flex items-center gap-[8px]">
                  <div className="relative" ref={sortDropdownRef}>
                    <button
                      onClick={() => setSortDropdownOpen(prev => !prev)}
                      className="bg-white relative rounded-[6px] cursor-pointer h-[40px]"
                    >
                      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
                      <div className="flex h-[40px] items-center justify-center px-[16px] py-[8px] rounded-[4px] relative gap-[6px]">
                        <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2d3237] leading-none">
                          {activeTab === "shipments"
                            ? (sortBy === "eta-soonest" ? "Sort: ETA" : sortBy === "eta-latest" ? "Sort: ETA (Latest)" : "Sort: Status")
                            : (newsSortBy === "latest" ? "Sort: Latest" : newsSortBy === "oldest" ? "Sort: Oldest" : newsSortBy === "severity-high-low" ? "Severity (High → Low)" : "Severity (Low → High)")
                          }
                        </span>
                        <svg className={`size-[16px] transition-transform duration-150 ${sortDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 16 16">
                          <path d="M4 6L8 10L12 6" stroke="#2D3237" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </button>
                    {sortDropdownOpen && (
                      <div className="absolute right-0 top-[calc(100%+4px)] z-[20] bg-white rounded-[6px] border border-[#dbdee1] shadow-[0px_4px_12px_rgba(0,0,0,0.1)] py-[4px] min-w-[140px]">
                        {activeTab === "shipments" ? (<>
                          {([
                            { value: "eta-soonest" as SortOption, label: "ETA (soonest first)" },
                            { value: "eta-latest" as SortOption, label: "ETA (latest first)" },
                            { value: "status" as SortOption, label: "Status" },
                          ]).map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => { setSortBy(opt.value); setSortDropdownOpen(false); }}
                              className={`w-full text-left px-[12px] py-[8px] font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-none hover:bg-[#f6f8fa] transition-colors ${
                                sortBy === opt.value ? "text-[#0795ff] bg-[#f0f7ff]" : "text-[#2d3237]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </>) : ([
                          { value: "latest" as NewsSortOption, label: "Latest" },
                          { value: "oldest" as NewsSortOption, label: "Oldest" },
                          { value: "severity-high-low" as NewsSortOption, label: "Severity (High → Low)" },
                          { value: "severity-low-high" as NewsSortOption, label: "Severity (Low → High)" },
                        ]).map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => { setNewsSortBy(opt.value); setSortDropdownOpen(false); }}
                            className={`w-full text-left px-[12px] py-[8px] font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-none hover:bg-[#f6f8fa] transition-colors ${
                              newsSortBy === opt.value ? "text-[#0795ff] bg-[#f0f7ff]" : "text-[#2d3237]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  </div>
                </div>

                {/* Feed Content */}
                {activeTab === "shipments" ? (
                  <ActivityFeedCard sections={shipmentSections} sortBy={sortBy} />
                ) : (
                  <NewsFeedCard sections={newsSections} sortBy={newsSortBy} />
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="w-full md:flex-1 md:basis-0 md:sticky md:top-[24px] md:self-start flex flex-col gap-[16px]">
              {/* Stats Grid - desktop only */}
              <div className="hidden md:grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(2,_fit-content(100%))]">
                {/* Active Shipments - Top Left */}
                <button onClick={() => onNavigate("tracking")} className="bg-white col-[1] justify-self-stretch relative rounded-tl-[4px] row-[1] self-stretch shrink-0 cursor-pointer hover:bg-[#f6f8fa] transition-colors text-left">
                  <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-solid border-t inset-0 pointer-events-none rounded-tl-[4px]" />
                  <div className="flex flex-row justify-center size-full">
                    <div className="content-stretch flex items-start justify-center p-[24px] relative w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px not-italic relative">
                        <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[24px] tracking-[0.24px] text-[#000000]">247</p>
                        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] text-[16px] text-center w-[min-content]">
                          <p className="leading-[24px] whitespace-pre-wrap">Active Shipments</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Pending Actions - Top Right */}
                <div className="bg-white col-[2] justify-self-stretch relative rounded-tr-[4px] row-[1] self-stretch shrink-0">
                  <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tr-[4px]" />
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center p-[24px] relative w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px not-italic relative text-[#2d3237]">
                        <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[24px] tracking-[0.24px]">12</p>
                        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[16px] text-center w-[min-content]">
                          <p className="leading-[24px] whitespace-pre-wrap">Pending Actions</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delayed Shipments - Bottom Left */}
                <div className="bg-white col-[1] justify-self-stretch relative rounded-bl-[4px] row-[2] self-stretch shrink-0">
                  <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[4px]" />
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="content-stretch flex items-center justify-center p-[24px] relative w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px not-italic relative">
                        <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[24px] tracking-[0.24px] text-[#2d3237]">12</p>
                        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] text-[16px] text-center w-[min-content]">
                          <p className="leading-[24px] whitespace-pre-wrap">Delayed Shipments</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* On-Time Rate - Bottom Right */}
                <div className="bg-white col-[2] justify-self-stretch relative rounded-br-[4px] row-[2] self-stretch shrink-0">
                  <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-br-[4px]" />
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center p-[24px] relative w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px min-w-px not-italic relative text-[#2d3237]">
                        <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[24px] tracking-[0.24px]">89%</p>
                        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[16px] text-center whitespace-nowrap">
                          <p className="leading-[24px]">On-Time Rate</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Card */}
              <div className="bg-white relative rounded-[4px] shrink-0 w-full">
                <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
                <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
                      {/* Interactive Map Container */}
                      <div className="relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full overflow-hidden select-none">
                        <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tl-[4px] rounded-tr-[4px] z-10" />
                        
                        {/* Map with zoom and pan */}
                        <div
                          ref={mapContainerRef}
                          className="relative w-full h-[320px] bg-[#e5e7eb] cursor-grab active:cursor-grabbing overflow-hidden"
                          onWheel={handleMapWheel}
                          onMouseDown={handleMapMouseDown}
                          onMouseMove={handleMapMouseMove}
                          onMouseUp={handleMapMouseUp}
                          onMouseLeave={handleMapMouseUp}
                          onClick={handleMapClick}
                        >
                          <img
                            alt="Tracking map"
                            className="w-full h-full object-cover pointer-events-none"
                            src={imgImage8}
                            style={{
                              transform: `scale(${mapZoom}) translate(${mapPosition.x / mapZoom}px, ${mapPosition.y / mapZoom}px)`,
                              transformOrigin: 'center center',
                              transition: isDragging ? 'none' : 'transform 0.2s ease-out'
                            }}
                            draggable={false}
                          />
                        </div>

                        {/* Zoom Controls */}
                        <div className="absolute top-[12px] right-[12px] flex flex-col gap-[4px] z-20">
                          {/* Zoom In */}
                          <button
                            onClick={handleZoomIn}
                            className="bg-white size-[32px] rounded-[6px] border border-[#dbdee1] flex items-center justify-center hover:bg-[#f9f9f9] active:scale-95 transition-all shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)]"
                            aria-label="Zoom in"
                          >
                            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                              <path d="M8 4V12M4 8H12" stroke="#2d3237" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </button>

                          {/* Zoom Out */}
                          <button
                            onClick={handleZoomOut}
                            className="bg-white size-[32px] rounded-[6px] border border-[#dbdee1] flex items-center justify-center hover:bg-[#f9f9f9] active:scale-95 transition-all shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)]"
                            aria-label="Zoom out"
                          >
                            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                              <path d="M4 8H12" stroke="#2d3237" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </button>

                          {/* Reset Zoom */}
                          <button
                            onClick={handleResetZoom}
                            className="bg-white size-[32px] rounded-[6px] border border-[#dbdee1] flex items-center justify-center hover:bg-[#f9f9f9] active:scale-95 transition-all shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)]"
                            aria-label="Reset zoom"
                          >
                            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                              <path d="M2 8C2 4.686 4.686 2 8 2C11.314 2 14 4.686 14 8C14 11.314 11.314 14 8 14C4.686 14 2 11.314 2 8Z" stroke="#2d3237" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                              <path d="M8 5V8H11" stroke="#2d3237" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </button>
                        </div>

                        {/* Zoom Level Indicator */}
                        <div className="absolute bottom-[12px] left-[12px] bg-white px-[8px] py-[4px] rounded-[6px] border border-[#dbdee1] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)] z-20">
                          <span className="font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] text-[#2d3237]">
                            {Math.round(mapZoom * 100)}%
                          </span>
                        </div>
                      </div>
                      
                      {/* Pills */}
                      <div className="content-center flex flex-wrap gap-[4px] items-center relative w-full">
                        {/* Active */}
                        <div className="bg-[#f6f6f6] content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0">
                          <div aria-hidden="true" className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[30px]" />
                          <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                            <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2c3238] text-center leading-none">Active</span>
                          </div>
                        </div>

                        {/* Tracked */}
                        <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0">
                          <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
                          <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2c3238] text-center leading-none">Tracked</span>
                        </div>

                        {/* Vessels */}
                        <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0">
                          <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
                          <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                            <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#2c3238] text-center leading-none">Vessels</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-full whitespace-pre-wrap">
                <span className="leading-[19px]">© 2026 Fluent Cargo, Inc.</span>
                <span className="leading-[19px]">
                  <br aria-hidden="true" />
                </span>
                <span className="leading-[19px]">Terms of Services</span>
                <span className="leading-[19px]">{` • `}</span>
                <span className="leading-[19px]">Privacy Policy</span>
                <span className="leading-[19px]">
                  <br aria-hidden="true" />
                </span>
                <span className="leading-[19px]">About</span>
                <span className="leading-[19px]">{` • Send Feedback`}</span>
                <span className="leading-[19px]">
                  <br aria-hidden="true" />
                </span>
                <span className="leading-[19px]">FAQs</span>
                <span className="leading-[19px]">{` • `}</span>
                <span className="leading-[19px]">Guides</span>
                <span className="leading-[19px]">{` • `}</span>
                <span className="leading-[19px]">Contact Support</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

