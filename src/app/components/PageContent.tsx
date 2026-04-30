import type { Page } from "./Navigation";
import { useState, useEffect, useRef } from "react";

// Import all page content images
import imgAskFluent from "figma:asset/111513d99f5462893be61b33cd9b288b975864c6.png";
import imgRouting from "figma:asset/3815febba5bada965974830eaaac0238202911cd.png";
import imgTracking from "figma:asset/0c8a4ccffe5b314b36e63d3059b54a17bcce3177.png";
import imgSchedules from "figma:asset/e4a6353bc7d3cb77c782cf2bc4f3894910d9bec3.png";
import imgRates from "figma:asset/7328c43f39eaace09246373c7440d1132ca986c9.png";
import imgInsights from "figma:asset/abe48cf48aab9bbaa46a11987483515c90738297.png";
import imgEmissions from "figma:asset/d69d8fb8c47bc4b349803d8833bab91b2c8d85d2.png";
import imgPortInsightsMap from "figma:asset/e3baf277c7038f9f1242c314186f014a3974155d.png";
import svgPaths from "../../imports/svg-y3ob25w4x6";
import askFluentSvgPaths from "../../imports/svg-0sq3f75zlz";
import breadcrumbSvg from "../../imports/svg-4p0t684g0w";

const pageConfig: Record<Exclude<Page, "dashboard">, { title: string; image: string; bgColor?: string }> = {
  "ask-fluent": { title: "Ask Fluent", image: imgAskFluent },
  routing: { title: "Routing", image: imgRouting },
  tracking: { title: "Tracking", image: imgTracking },
  schedules: { title: "Schedules", image: imgSchedules },
  rates: { title: "Market Rates", image: imgRates },
  insights: { title: "Insights", image: imgInsights, bgColor: "#bee0ef" },
  emissions: { title: "Emissions", image: imgEmissions },
};

function Breadcrumb({ title, sidebarExpanded, onToggleSidebar }: { title: string; sidebarExpanded: boolean; onToggleSidebar: () => void }) {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="flex flex-col items-start justify-center px-[24px] py-[16px] size-full">
          <div className="flex gap-[8px] items-center shrink-0">
            {/* Sidebar toggle icon with tooltip */}
            <div className="relative group/collapse">
              <div
                className="overflow-clip relative shrink-0 size-[16px] cursor-pointer"
                onClick={onToggleSidebar}
              >
                <div className="absolute inset-[12.5%]">
                  <div className="absolute inset-[-6.25%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 13.5">
                      <path d={breadcrumbSvg.p249b4200} stroke="#7B7B7B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Tooltip — right of icon, 8px offset, 120ms fade */}
              <div className="absolute left-[calc(100%+8px)] top-1/2 -translate-y-1/2 bg-[#1a1a2e] text-zinc-50 text-[12px] font-['SF_Pro_Text:Medium',sans-serif] px-[10px] py-[5px] rounded-[4px] whitespace-nowrap opacity-0 pointer-events-none group-hover/collapse:opacity-100 transition-opacity duration-[120ms] ease-out z-50 shadow-lg">
                {sidebarExpanded ? "Collapse navigation" : "Expand navigation"}
                <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-b-[4px] border-r-[4px] border-t-transparent border-b-transparent border-r-[#1a1a2e]" />
              </div>
            </div>
            {/* Divider */}
            <div className="bg-[#dbdee1] h-[19px] shrink-0 w-px" />
            <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[#7b7b7b] text-[14px]">Home</span>
            <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[#dbdee1] text-[14px]">/</span>
            <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[#7b7b7b] text-[14px]">{title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PageContent({ page, sidebarExpanded, onToggleSidebar }: { page: Exclude<Page, "dashboard">; sidebarExpanded: boolean; onToggleSidebar: () => void }) {
  const config = pageConfig[page];
  if (!config) return null;

  if (page === "ask-fluent") {
    return (
      <div className="flex flex-col flex-1 h-full min-w-0 overflow-auto">
        <Breadcrumb title={config.title} sidebarExpanded={sidebarExpanded} onToggleSidebar={onToggleSidebar} />
        <AskFluentContent />
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 h-full min-w-0 overflow-auto" style={{ backgroundColor: config.bgColor || "#f6f6f6" }}>
      <Breadcrumb title={config.title} sidebarExpanded={sidebarExpanded} onToggleSidebar={onToggleSidebar} />
      <div className="flex-1 p-[16px_24px_24px]">
        <img
          alt={config.title}
          className="w-full max-w-[1200px] object-contain"
          src={config.image}
        />
      </div>
    </div>
  );
}

// Ask Fluent page content
function AskFluentContent() {
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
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

  const exampleCards = [
    {
      title: "Route planning",
      description: "What is the fastest shipping route between Tokyo and Los Angeles?",
      iconPath: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
    },
    {
      title: "Ocean schedules",
      description: "When is the next ocean service from Antwerp to New York departing?",
      iconPath: svgPaths.p196f0800
    },
    {
      title: "Shipment tracking",
      description: "Which of my shipments are delayed?",
      iconPath: svgPaths.p3e2a8f00
    },
    {
      title: "Market rates",
      description: "What are the rates for a 40ft container from Singapore to Hamburg?",
      iconPath: svgPaths.p10c88600
    },
    {
      title: "Air schedules",
      description: "When is next Boeing 747 freighter from Shanghai to Chicago?",
      iconPath: svgPaths.p196f0800
    },
    {
      title: "Vessel finder",
      description: "Where is the Maersk Guatemala?",
      iconPath: "M12 2a5 5 0 015 5v1h1a2 2 0 012 2v7a2 2 0 01-2 2h-1v1a1 1 0 01-1 1H8a1 1 0 01-1-1v-1H6a2 2 0 01-2-2v-7a2 2 0 012-2h1V7a5 5 0 015-5z"
    }
  ];

  return (
    <div className="flex flex-col flex-1 h-full bg-[#f6f6f6]">
      <div className="flex flex-col items-center justify-center px-[24px] pb-[48px] pt-[48px] max-w-[768px] mx-auto w-full min-h-full">
        {/* Plan Badge + Greeting */}
        <div className="flex flex-col items-center gap-[4px] mb-[16px]">
          <div className="bg-[#ffe96c] h-[22px] px-[8px] flex items-center justify-center">
            <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[18px] text-[12px] text-black uppercase">
              <span>PLAN: PRO • </span>
              <span className="underline decoration-solid [text-decoration-skip-ink:none]">UPGRADE</span>
            </p>
          </div>
          <h1 className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[36px] text-[#2d3237] text-[32px] tracking-[0.32px] text-center">
            Welcome, Archie
          </h1>
        </div>

        {/* Description */}
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] text-[rgb(123,123,123)] text-[16px] text-center mb-[16px] w-full">
          Fluent AI is ready to assist you with anything cargo related that you need - from routing queries, to schedules, to container ETAs and market rates, ask away.
        </p>

        {/* Input Field - Using Figma design */}
        <div className="w-full mb-[16px]">
          <div className="bg-white h-[120px] rounded-[6px] border border-[#dbdee1] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
            <div className="flex flex-col size-full">
              {/* Input area */}
              <div className="flex-1 w-full flex items-start px-[16px] pt-[16px]">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder={displayText}
                  className="flex-1 bg-transparent font-['SF_Pro_Text:Regular',sans-serif] text-[15px] leading-[normal] outline-none placeholder:text-[#b8bec4] text-[#2d3237]"
                  style={{ 
                    WebkitTextFillColor: '#2d3237'
                  }}
                  aria-label="Ask Fluent"
                />
              </div>
              {/* Bottom bar with paperclip and send button */}
              <div className="h-[52px] w-full flex items-center justify-between px-[16px]">
                <button className="shrink-0" aria-label="Attach file">
                  <svg className="size-[18px]" fill="none" viewBox="0 0 18 18">
                    <path d={askFluentSvgPaths.p3aa50900} stroke="#B8BEC4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6875" />
                  </svg>
                </button>
                <button 
                  className="bg-[#0795ff] rounded-[4px] size-[28px] flex items-center justify-center hover:bg-[#0680e0] transition-colors"
                  aria-label="Send message"
                >
                  <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
                    <path d={askFluentSvgPaths.p3f191380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-[8px] items-center justify-center mb-[48px] w-full">
          <button className="flex items-center px-[13px] py-px h-[32px] rounded-[30px] border border-[#dbdee1] hover:bg-white transition-colors">
            <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] text-[#2d3237] text-[14px] text-center">
              Where is my shipment?
            </p>
          </button>
          <button className="flex items-center px-[13px] py-px h-[32px] rounded-[30px] border border-[#dbdee1] hover:bg-white transition-colors">
            <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] text-[#2d3237] text-[14px] text-center">
              Are there any shipment delays?
            </p>
          </button>
          <button className="flex items-center px-[13px] py-px h-[32px] rounded-[30px] border border-[#dbdee1] hover:bg-white transition-colors">
            <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] text-[#2d3237] text-[14px] text-center">
              What are the latest rates?
            </p>
          </button>
        </div>

        {/* Example Cards Section */}
        <div className="w-full max-w-[900px]">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] text-[#9ca3af] uppercase mb-[16px] tracking-[0.5px]">
            GET STARTED WITH AN EXAMPLE BELOW
          </p>
          <div className="grid grid-cols-3 gap-[12px]">
            {exampleCards.map((card) => (
              <div 
                key={card.title} 
                className="rounded-[8px] p-[16px] cursor-pointer border border-[#e5e7eb] hover:border-[#d1d5db] hover:shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06)] transition-all"
              >
                <div className="flex items-start gap-[8px] mb-[8px]">
                  <svg className="size-[24px] shrink-0" fill="none" viewBox="0 0 24 24">
                    <path d={card.iconPath} stroke="#0795ff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  <span className="font-['SF_Pro_Text:Semibold',sans-serif] text-[14px] text-[#003968] leading-[20px]">
                    {card.title}
                  </span>
                </div>
                <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] text-[#6b7280] leading-[19px]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}