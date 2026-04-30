import { useState, useRef, useEffect } from "react";
import svgPaths from "../../imports/svg-nygpgjlf7k";
import imgImage from "figma:asset/cfa90523740b88f37cf837b3a4b69c4f932d514c.png";

// Import SVG paths for menu icons
import routingExpandedMenuSvg from "../../imports/svg-msxb5wluy8";
import trackingExpandedMenuSvg from "../../imports/svg-mq8dka1nu7";
import schedulesMenuSvg from "../../imports/svg-8y2zvigqf9";
import ratesMenuSvg from "../../imports/svg-0ts67he90v";
import insightsMenuSvg from "../../imports/svg-28na3qawjd";
import emissionsMenuSvg from "../../imports/svg-h9gd2z9weg";
// Import mobile nav SVG paths
import mobileNavSvg from "../../imports/svg-sdw37mcsiy";
// Import Ask Fluent menu SVG paths
import askFluentExpandedSvg from "../../imports/svg-6qzm22awq9";
// Import Support Menu SVG
import supportMenuSvg from "../../imports/svg-ktx5cg318n";
// Import User Menu SVG paths
import userMenuSvg from "../../imports/svg-f69x8t7vea";

export type Page = "dashboard" | "ask-fluent" | "routing" | "tracking" | "schedules" | "rates" | "insights" | "emissions";

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onOpenSearch?: () => void;
  expandRequest?: number;
  isExpanded: boolean;
  onSetExpanded: (expanded: boolean) => void;
}

// Page labels
const pageLabels: Record<Page, string> = {
  "dashboard": "Dashboard",
  "ask-fluent": "Ask Fluent",
  "routing": "Routing",
  "tracking": "Tracking",
  "schedules": "Schedules",
  "rates": "Market Rates",
  "insights": "Insights",
  "emissions": "Emissions",
};

// Logo
function LogoMark() {
  return (
    <div className="absolute inset-[6.25%_4.45%_6.25%_6.25%] transition-all duration-150 ease-out">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.7224 35">
        <path d={svgPaths.p202873c0} fill="#0795FF" />
        <path d={svgPaths.p94a9b00} fill="#0795FF" />
        <path d={svgPaths.p13b0e800} fill="#0795FF" />
        <path d={svgPaths.p3273e000} fill="#0795FF" />
        <path d={svgPaths.p18c17168} fill="#F5F5F5" />
      </svg>
    </div>
  );
}

// Icon wrapper
function NavIcon({ path, size = 24, viewBox = "0 0 24 24", strokeWidth }: { path: string; size?: number; viewBox?: string; strokeWidth?: number }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={viewBox}>
        <path d={path} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
      </svg>
    </div>
  );
}

// Small icon for panel menu items (16px)
function PanelIcon({ path, clipPath }: { path: string; clipPath?: boolean }) {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="block size-full" fill="none" viewBox="0 0 16 16">
        {clipPath ? (
          <>
            <g clipPath="url(#panelIconClip)">
              <path d={path} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <defs>
              <clipPath id="panelIconClip">
                <rect fill="white" height="16" width="16" />
              </clipPath>
            </defs>
          </>
        ) : (
          <path d={path} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </div>
  );
}

// Tracking has two paths
function TrackingIcon() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <path d={svgPaths.pace200} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={svgPaths.p7dce040} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

// Panel menu item row
function PanelMenuItem({ icon, label, active, clipPath }: { icon: string; label: string; active?: boolean; clipPath?: boolean }) {
  return (
    <div className={`${active ? "bg-[rgba(255,255,255,0.16)]" : ""} relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out`}>
      <div className="flex gap-[8px] items-center p-[8px] w-full">
        <PanelIcon path={icon} clipPath={clipPath} />
        <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">{label}</p>
      </div>
    </div>
  );
}

// Panel header — collapse button is overlaid by parent wrapper
function PanelHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between shrink-0 w-full pt-[4px] pr-[32px]">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] text-[16px] text-white">{title}</p>
    </div>
  );
}

// ===== Routing Panel =====
function RoutingPanel() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[16px] items-start p-[16px] h-full">
        <PanelHeader title="Routing" />
        <div className="bg-[#0795ff] h-[40px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#0680dd]">
          <div className="flex items-center justify-center size-full">
            <div className="flex gap-[4px] items-center justify-center">
              <div className="relative shrink-0 size-[16px]">
                <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p3114e300} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
              <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[13px] text-center text-white">Search</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full">RECENT</p>
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.16)] relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <path d={routingExpandedMenuSvg.p37181900} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Air</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <path d={routingExpandedMenuSvg.p37db8270} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Cargo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Tracking Panel =====
function TrackingPanel() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[16px] items-start p-[16px] h-full">
        <PanelHeader title="Tracking" />
        <div className="bg-[#0795ff] h-[40px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#0680dd]">
          <div className="flex items-center justify-center size-full">
            <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[13px] text-center text-white">Add/Upload</p>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full">SHIPMENTS</p>
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.16)] relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <path d={trackingExpandedMenuSvg.p3f0e4100} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">My Shipments</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_tracking_all)"><path d={trackingExpandedMenuSvg.p168d1e00} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></g>
                    <defs><clipPath id="clip0_tracking_all"><rect fill="white" height="16" width="16" /></clipPath></defs>
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">All Shipments</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_tracking_cnt)"><path d={trackingExpandedMenuSvg.p31cecd00} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></g>
                    <defs><clipPath id="clip0_tracking_cnt"><rect fill="white" height="16" width="16" /></clipPath></defs>
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Containers</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <path d={trackingExpandedMenuSvg.p37181900} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Air Shipments</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <path d={trackingExpandedMenuSvg.p37db8270} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Parcels</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full">VESSELS</p>
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_tracking_vessels)"><path d={trackingExpandedMenuSvg.p168d1e00} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></g>
                    <defs><clipPath id="clip0_tracking_vessels"><rect fill="white" height="16" width="16" /></clipPath></defs>
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Tracked</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Schedules Panel =====
function SchedulesPanel() {
  const [selectedMode, setSelectedMode] = useState<"air" | "ocean">("air");
  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[16px] items-start p-[16px] h-full">
        <PanelHeader title="Schedules" />
        <div className="bg-white h-[40px] rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)] shrink-0 w-full">
          <div className="flex gap-[2px] items-center justify-center p-[2px] size-full">
            <button onClick={() => setSelectedMode("air")} className={`flex-1 h-full rounded-[4px] flex items-center justify-center transition-colors ${selectedMode === "air" ? "bg-[#0795ff]" : "bg-transparent hover:bg-[#f6f6f6]"}`}>
              <p className={`font-['SF_Pro_Text:Regular',sans-serif] text-[14px] ${selectedMode === "air" ? "text-white" : "text-[#7b7b7b]"}`}>Air</p>
            </button>
            <button onClick={() => setSelectedMode("ocean")} className={`flex-1 h-full rounded-[4px] flex items-center justify-center transition-colors ${selectedMode === "ocean" ? "bg-[#0795ff]" : "bg-transparent hover:bg-[#f6f6f6]"}`}>
              <p className={`font-['SF_Pro_Text:Regular',sans-serif] text-[14px] ${selectedMode === "ocean" ? "text-white" : "text-[#7b7b7b]"}`}>Ocean</p>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full">SHIP BY</p>
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className={`${selectedMode === "air" ? "bg-[rgba(255,255,255,0.16)]" : ""} relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out`}>
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={schedulesMenuSvg.p37181900} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Air Schedules</p>
              </div>
            </div>
            <div className={`${selectedMode === "ocean" ? "bg-[rgba(255,255,255,0.16)]" : ""} relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out`}>
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={schedulesMenuSvg.p2c96d560} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Ocean Schedules</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Rates Panel =====
function RatesPanel() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[16px] items-start p-[16px] h-full">
        <PanelHeader title="Market Rates" />
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <div className="bg-[#0795ff] h-[40px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#0680dd]">
            <div className="flex items-center justify-center size-full">
              <div className="flex gap-[4px] items-center justify-center">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p3114e300} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>
                <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[13px] text-center text-white">Search</p>
              </div>
            </div>
          </div>
          <div className="bg-[#f5f5f5] h-[40px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#e8e8e8]">
            <div className="flex items-center justify-center size-full">
              <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[13px] text-center text-[#002441]">Import</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full">RECENT</p>
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.08)] relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_rates_mkt)"><path d={ratesMenuSvg.p168d1e00} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></g>
                    <defs><clipPath id="clip0_rates_mkt"><rect fill="white" height="16" width="16" /></clipPath></defs>
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Market Rates</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={ratesMenuSvg.p3f0e4100} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Manage Rates</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={ratesMenuSvg.p37181900} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Air Rates</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_rates_ocean)"><path d={ratesMenuSvg.p2c96d560} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></g>
                    <defs><clipPath id="clip0_rates_ocean"><rect fill="white" height="16" width="16" /></clipPath></defs>
                  </svg>
                </div>
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Ocean Rates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Insights Panel =====
function InsightsPanel() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[12px] items-start p-[16px] h-full">
        <PanelHeader title="Insights" />
        <div className="flex flex-col items-start shrink-0 w-full">
          <PanelMenuItem icon={insightsMenuSvg.p1e692330} label="Port Insights" clipPath />
          <PanelMenuItem icon={insightsMenuSvg.p342c7900} label="Disruptions" active />
        </div>
      </div>
    </div>
  );
}

// ===== Emissions Panel =====
function EmissionsPanel() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[16px] items-start p-[16px] h-full">
        <PanelHeader title="Emissions" />
        <div className="bg-[#0795ff] h-[40px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#0680dd]">
          <div className="flex items-center justify-center size-full">
            <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[13px] text-center text-white">Calculate</p>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full">REPORTS</p>
          <div className="flex flex-col items-start shrink-0 w-full">
            <div className="bg-[rgba(255,255,255,0.08)] relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={emissionsMenuSvg.p35e4c780} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Created</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={emissionsMenuSvg.p36e4ddc0} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Drafts</p>
              </div>
            </div>
            <div className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={emissionsMenuSvg.p2bc02c80} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white">Published</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== Ask Fluent Panel =====
function AskFluentPanel() {
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({
    "last-7-days": false,
    "last-30-days": true,
    "older": true,
  });
  const toggleSection = (key: string) => {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-[rgba(255,255,255,0.08)] flex-1 h-full min-h-0 min-w-0 rounded-[4px] overflow-auto">
      <div className="flex flex-col gap-[16px] items-start p-[16px] h-full">
        <PanelHeader title="Ask AI" />
        <div className="bg-[#0795ff] h-[40px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#0680dd]">
          <div className="flex items-center justify-center size-full">
            <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[13px] text-center text-white">New Chat</p>
          </div>
        </div>
        <div className="flex flex-col gap-[4px] items-start shrink-0 w-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] text-[12px] text-white uppercase w-full mb-[4px]">RECENT</p>

          {/* Last 7 Days */}
          <div className="shrink-0 w-full">
            <button onClick={() => toggleSection("last-7-days")} className={`${!collapsedSections["last-7-days"] ? "bg-[rgba(255,255,255,0.08)]" : ""} relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out`}>
              <div className="flex gap-[8px] items-center p-[8px] w-full">
                <PanelIcon path={askFluentExpandedSvg.p26c53080} />
                <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white text-left">Last 7 Days</p>
                <div className="relative shrink-0 size-[12px]">
                  <svg className={`block size-full transition-transform duration-200 ${collapsedSections["last-7-days"] ? "rotate-180" : "rotate-0"}`} fill="none" viewBox="0 0 12 12">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </button>
            {!collapsedSections["last-7-days"] && (
              <div className="flex flex-col items-start w-full">
                {["All", "Delayed", "In Transit", "Arrived"].map((item) => (
                  <div key={item} className="h-[28px] rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.04)]">
                    <div className="flex gap-[16px] items-center px-[16px] py-[8px] size-full">
                      <div className={`${item === "In Transit" ? "bg-white" : "bg-[rgba(255,255,255,0.08)]"} h-[28px] shrink-0 w-px`} />
                      <p className={`flex-1 font-['SF_Pro_Text:${item === "In Transit" ? "Semibold" : "Regular"}',sans-serif] leading-[19px] text-[14px] text-white`}>{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Last 30 Days */}
          <button onClick={() => toggleSection("last-30-days")} className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
            <div className="flex gap-[8px] items-center p-[8px] w-full">
              <PanelIcon path={askFluentExpandedSvg.p26c53080} />
              <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white text-left">Last 30 Days</p>
              <div className="relative shrink-0 size-[12px]">
                <svg className={`block size-full transition-transform duration-200 ${collapsedSections["last-30-days"] ? "rotate-180" : "rotate-0"}`} fill="none" viewBox="0 0 12 12">
                  <path d="M9 7.5L6 4.5L3 7.5" stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </button>

          {/* Older */}
          <button onClick={() => toggleSection("older")} className="relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-150 ease-out">
            <div className="flex gap-[8px] items-center p-[8px] w-full">
              <PanelIcon path={askFluentExpandedSvg.p26c53080} />
              <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-white text-left">Older</p>
              <div className="relative shrink-0 size-[12px]">
                <svg className={`block size-full transition-transform duration-200 ${collapsedSections["older"] ? "rotate-180" : "rotate-0"}`} fill="none" viewBox="0 0 12 12">
                  <path d="M9 7.5L6 4.5L3 7.5" stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Help & Support Menu (positioned relative to parent)
function HelpSupportHoverMenu() {
  return (
    <div className="relative w-[224px] bg-white rounded-[4px] p-[16px] shadow-[0px_6px_18px_0px_rgba(0,0,0,0.16)]">
      <div aria-hidden="true" className="absolute border border-[#d1d5db] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col">
        <div className="flex flex-col gap-[6px] mb-[12px]">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[14px] text-[#2c3238]">Support</p>
          <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[18px] text-[13px] text-[#6b7280]">Get help and share feedback</p>
        </div>
        <div className="flex flex-col gap-[4px]">
          {[
            { icon: supportMenuSvg.p2c2fc900, label: "Frequently Asked Questions" },
            { icon: supportMenuSvg.p2c2fc900, label: "How to Guides" },
            { icon: supportMenuSvg.p2ad99780, label: "Contact Support" },
            { icon: supportMenuSvg.p2203880, label: "Send Feedback", clipPath: true },
          ].map((item) => (
            <div key={item.label} className="group/fitem h-[32px] rounded-[6px] px-[10px] flex items-center gap-[8px] cursor-pointer transition-colors duration-150 ease-out hover:bg-[#f6f6f6] active:bg-[#efefef]">
              <div className="shrink-0 size-[16px] flex items-center justify-center">
                <svg className="block size-[16px]" fill="none" viewBox="0 0 16 16">
                  {item.clipPath ? (
                    <>
                      <g clipPath={`url(#help_clip_${item.label.replace(/\s/g, '')})`}>
                        <path d={item.icon} stroke="#6b7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="group-hover/fitem:stroke-[#2d3237] transition-colors duration-150 ease-out" />
                      </g>
                      <defs>
                        <clipPath id={`help_clip_${item.label.replace(/\s/g, '')}`}>
                          <rect fill="white" height="16" width="16" />
                        </clipPath>
                      </defs>
                    </>
                  ) : (
                    <path d={item.icon} stroke="#6b7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="group-hover/fitem:stroke-[#2d3237] transition-colors duration-150 ease-out" />
                  )}
                </svg>
              </div>
              <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[19px] text-[#2d3237]">{item.label}</p>
              <div className="shrink-0">
                <svg className="block size-[16px]" fill="none" viewBox="0 0 16 16">
                  <path d="M6 4L10 8L6 12" stroke="#9ca3af" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="group-hover/fitem:stroke-[#6b7280] transition-colors duration-150 ease-out" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Nav items definition
const productNavItems: { id: Page; icon: string; hasNotification?: boolean }[] = [
  { id: "routing", icon: "routing" },
  { id: "tracking", icon: "tracking", hasNotification: true },
  { id: "schedules", icon: "schedules" },
  { id: "rates", icon: "rates", hasNotification: true },
  { id: "insights", icon: "insights" },
  { id: "emissions", icon: "emissions" },
];

// Flyout menu data types
interface FlyoutItem {
  label: string;
  iconPath?: string;
  clipPath?: boolean;
}

interface FlyoutSection {
  label?: string;
  items: FlyoutItem[];
}

interface FlyoutData {
  title: string;
  description: string;
  buttonLabel: string;
  sections: FlyoutSection[];
}

// Flyout menu data for each nav item (floating overlay when collapsed)
const flyoutMenuData: Record<string, FlyoutData> = {
  "ask-fluent": {
    title: "Ask Fluent AI",
    description: "Smarter logistics decisions with AI-powered insights.",
    buttonLabel: "New chat",
    sections: [
      { label: "HISTORY", items: [
        { label: "Last 7 days", iconPath: askFluentExpandedSvg.p26c53080 },
        { label: "Last 30 days", iconPath: askFluentExpandedSvg.p26c53080 },
        { label: "Older", iconPath: askFluentExpandedSvg.p26c53080 },
      ]}
    ]
  },
  routing: {
    title: "Routing",
    description: "Optimise routes to cut time and costs.",
    buttonLabel: "Search",
    sections: [
      { label: "SHIPMENTS", items: [
        { label: "Last 7 days", iconPath: routingExpandedMenuSvg.p37181900 },
        { label: "Last 30 days", iconPath: routingExpandedMenuSvg.p37181900 },
        { label: "Older", iconPath: routingExpandedMenuSvg.p37181900 },
      ]}
    ]
  },
  tracking: {
    title: "Tracking",
    description: "End-to-end shipment visibility across every transport mode.",
    buttonLabel: "Add/Upload",
    sections: [
      { label: "SHIPMENTS", items: [
        { label: "My Shipments", iconPath: trackingExpandedMenuSvg.p3f0e4100 },
        { label: "All Shipments", iconPath: trackingExpandedMenuSvg.p168d1e00, clipPath: true },
        { label: "Containers", iconPath: trackingExpandedMenuSvg.p31cecd00, clipPath: true },
        { label: "Air Shipments", iconPath: trackingExpandedMenuSvg.p37181900 },
        { label: "Parcels", iconPath: trackingExpandedMenuSvg.p37db8270 },
      ]}
    ]
  },
  schedules: {
    title: "Schedules",
    description: "Ocean and air schedules updated daily",
    buttonLabel: "Search",
    sections: [
      { label: "SHIP BY", items: [
        { label: "Air Schedules", iconPath: schedulesMenuSvg.p37181900 },
        { label: "Ocean Schedules", iconPath: schedulesMenuSvg.p2c96d560 },
      ]}
    ]
  },
  rates: {
    title: "Market Rates",
    description: "Certified reports for any transport mode",
    buttonLabel: "Search",
    sections: [
      { label: "REPORTS", items: [
        { label: "Import Rates", iconPath: ratesMenuSvg.p3f0e4100 },
        { label: "Market Rates", iconPath: ratesMenuSvg.p168d1e00, clipPath: true },
        { label: "Manage Rates", iconPath: ratesMenuSvg.p37181900 },
      ]}
    ]
  },
  insights: {
    title: "Insights",
    description: "Track on time performance at ports",
    buttonLabel: "Search",
    sections: [
      { items: [
        { label: "Port Insights", iconPath: insightsMenuSvg.p1e692330, clipPath: true },
        { label: "Disruptions", iconPath: insightsMenuSvg.p342c7900 },
      ]}
    ]
  },
  emissions: {
    title: "Emissions",
    description: "Certified reports for any transport mode",
    buttonLabel: "Calculate",
    sections: [
      { label: "REPORTS", items: [
        { label: "Created", iconPath: emissionsMenuSvg.p35e4c780 },
        { label: "Drafts", iconPath: emissionsMenuSvg.p36e4ddc0 },
        { label: "Published", iconPath: emissionsMenuSvg.p2bc02c80 },
      ]}
    ]
  },
};

// Unified Flyout Menu Content (dark themed — used for all nav hover flyouts)
function FlyoutMenuContent({ data, onNavigate }: { data: FlyoutData; onNavigate?: () => void }) {
  return (
    <div className="relative w-[224px] bg-white rounded-[4px] p-[16px] shadow-[0px_6px_18px_0px_rgba(0,0,0,0.16)]">
      <div aria-hidden="true" className="absolute border border-[#d1d5db] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex flex-col gap-[3px] mb-[12px] cursor-pointer" onClick={onNavigate}>
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[14px] text-[#2c3238]">{data.title}</p>
          <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] text-[14px] text-[#6b7280]">{data.description}</p>
        </div>

        {/* Primary Action Button */}
        <button
          className="bg-[#0795ff] h-[36px] rounded-[8px] w-full flex items-center justify-center cursor-pointer hover:bg-[#0680dd] transition-colors duration-150 ease-out mb-[16px]"
          onClick={onNavigate}
        >
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[14px] text-center text-white">{data.buttonLabel}</p>
        </button>

        {/* Sections */}
        {data.sections.map((section, sIdx) => (
          <div key={sIdx} className="flex flex-col">
            {section.label && (
              <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] leading-[normal] text-[#1f2937] uppercase mb-[8px]">{section.label}</p>
            )}
            <div className="flex flex-col gap-[4px]">
              {section.items.map((item, iIdx) => (
                <div
                  key={item.label}
                  className="group/fitem h-[32px] rounded-[6px] px-[10px] flex items-center gap-[8px] cursor-pointer transition-colors duration-150 ease-out hover:bg-[#f6f6f6] active:bg-[#efefef]"
                  onClick={onNavigate}
                >
                  {item.iconPath && (
                    <div className="shrink-0 size-[16px] flex items-center justify-center">
                      <svg className="block size-[16px]" fill="none" viewBox="0 0 16 16">
                        {item.clipPath ? (
                          <>
                            <g clipPath={`url(#flyout_clip_${sIdx}_${iIdx})`}>
                              <path d={item.iconPath} stroke="#6b7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="group-hover/fitem:stroke-[#2d3237] transition-colors duration-150 ease-out" />
                            </g>
                            <defs>
                              <clipPath id={`flyout_clip_${sIdx}_${iIdx}`}>
                                <rect fill="white" height="16" width="16" />
                              </clipPath>
                            </defs>
                          </>
                        ) : (
                          <path d={item.iconPath} stroke="#6b7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="group-hover/fitem:stroke-[#2d3237] transition-colors duration-150 ease-out" />
                        )}
                      </svg>
                    </div>
                  )}
                  <p className="flex-1 font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[19px] text-[#2d3237]">{item.label}</p>
                  <div className="shrink-0">
                    <svg className="block size-[16px]" fill="none" viewBox="0 0 16 16">
                      <path d="M6 4L10 8L6 12" stroke="#9ca3af" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" className="group-hover/fitem:stroke-[#6b7280] transition-colors duration-150 ease-out" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Mobile Navigation Component
function MobileNavigation({ currentPage, onNavigate }: { currentPage: Page; onNavigate: (page: Page) => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const handleNavigate = (page: Page) => { onNavigate(page); setIsMobileMenuOpen(false); };

  return (
    <>
      <div className="bg-[#001d34] flex items-center justify-between p-[12px] w-full lg:hidden">
        <div className="overflow-clip relative shrink-0 size-[40px] cursor-pointer" onClick={() => handleNavigate("dashboard")}>
          <div className="absolute inset-[6.25%_4.44%_6.25%_6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.7225 35">
              <path d={mobileNavSvg.p202873c0} fill="#0795FF" /><path d={mobileNavSvg.p94a9b00} fill="#0795FF" /><path d={mobileNavSvg.p13b0e800} fill="#0795FF" /><path d={mobileNavSvg.p3273e000} fill="#0795FF" /><path d={mobileNavSvg.p18c17168} fill="#F5F5F5" />
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-[8px] cursor-pointer" onClick={toggleMobileMenu}>
          <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] text-[16px] text-white">Menu</p>
          <div className="relative shrink-0 size-[24px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={mobileNavSvg.p7528780} stroke="#0795FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#001d34] z-50 flex flex-col lg:hidden">
          <div className="flex items-center justify-between p-[12px] border-b border-[rgba(255,255,255,0.16)]">
            <div className="overflow-clip relative shrink-0 size-[40px]">
              <div className="absolute inset-[6.25%_4.44%_6.25%_6.25%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.7225 35">
                  <path d={mobileNavSvg.p202873c0} fill="#0795FF" /><path d={mobileNavSvg.p94a9b00} fill="#0795FF" /><path d={mobileNavSvg.p13b0e800} fill="#0795FF" /><path d={mobileNavSvg.p3273e000} fill="#0795FF" /><path d={mobileNavSvg.p18c17168} fill="#F5F5F5" />
                </svg>
              </div>
            </div>
            <div className="cursor-pointer shrink-0 size-[32px] flex items-center justify-center" onClick={toggleMobileMenu}>
              <svg className="block size-[24px]" fill="none" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6L18 18" stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-[16px]">
            <div className="flex flex-col gap-[8px]">
              <div className={`flex items-center gap-[12px] p-[12px] rounded-[4px] cursor-pointer ${currentPage === "dashboard" ? "bg-[rgba(255,255,255,0.16)]" : "hover:bg-[rgba(255,255,255,0.08)]"}`} onClick={() => handleNavigate("dashboard")}>
                <div className="relative shrink-0 size-[24px]"><svg className="block size-full" fill="none" viewBox="0 0 24 24"><path d={svgPaths.p2ff764c0} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] text-white">Dashboard</p>
              </div>
              <div className={`flex items-center gap-[12px] p-[12px] rounded-[4px] cursor-pointer ${currentPage === "ask-fluent" ? "bg-[rgba(255,255,255,0.16)]" : "hover:bg-[rgba(255,255,255,0.08)]"}`} onClick={() => handleNavigate("ask-fluent")}>
                <div className="relative shrink-0 size-[24px]"><svg className="block size-full" fill="none" viewBox="0 0 24 24"><path d={svgPaths.p55f0d80} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] text-white">Ask Fluent</p>
              </div>
              <div className="bg-[rgba(255,255,255,0.16)] h-px rounded-[4px] my-[8px]" />
              {productNavItems.map((item) => (
                <div key={item.id} className={`flex items-center gap-[12px] p-[12px] rounded-[4px] cursor-pointer relative ${currentPage === item.id ? "bg-[rgba(255,255,255,0.16)]" : "hover:bg-[rgba(255,255,255,0.08)]"}`} onClick={() => handleNavigate(item.id)}>
                  <div className="relative shrink-0 size-[24px]">
                    {item.icon === "tracking" ? (
                      <svg className="block size-full" fill="none" viewBox="0 0 24 24"><path d={svgPaths.pace200} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /><path d={svgPaths.p7dce040} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    ) : (
                      <svg className="block size-full" fill="none" viewBox="0 0 24 24"><path d={getIconPathForMobile(item.icon)} stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                  </div>
                  <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] text-white">{pageLabels[item.id]}</p>
                  {item.hasNotification && <div className="absolute bg-[#dc2626] right-[12px] rounded-[24px] size-[8px]" />}
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-[rgba(255,255,255,0.16)] p-[16px]">
            <div className="flex items-center gap-[12px]">
              <div className="bg-[rgba(255,255,255,0.16)] rounded-[4px] shrink-0 size-[40px]"><img alt="User" className="rounded-[4px] size-full object-cover" src={imgImage} /></div>
              <div className="flex flex-col">
                <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[14px] text-white">Account</p>
                <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[12px] text-[rgba(255,255,255,0.6)]">Settings & Support</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function getIconPathForMobile(icon: string): string {
  switch (icon) {
    case "routing": return svgPaths.p3336dd80;
    case "schedules": return svgPaths.p196f0800;
    case "rates": return svgPaths.p10c88600;
    case "insights": return svgPaths.pb52e8f0;
    case "emissions": return svgPaths.p25ad400;
    default: return "";
  }
}

// ─── Main Navigation ────────────────────────────────���────────────────────────

export function Navigation({ currentPage, onNavigate, onOpenSearch, expandRequest, isExpanded, onSetExpanded }: NavigationProps) {
  const setIsExpanded = onSetExpanded;
  const [isAnimating, setIsAnimating] = useState(false);
  const [skipAnimation, setSkipAnimation] = useState(false);
  const prevExpandedRef = useRef(false);
  const prevExpandRequestRef = useRef(0);
  // Hover overlay state (floating menus when collapsed)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoverMenuTop, setHoverMenuTop] = useState(0);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Account dropdown state
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRowRef = useRef<HTMLDivElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);
  const [accountDropdownPos, setAccountDropdownPos] = useState({ bottom: 0, left: 0, width: 0 });


  // Keyboard shortcut: [ toggles expanded state
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable) return;
      if (e.key === "[") {
        e.preventDefault();
        setIsExpanded((prev) => {
          if (prev) return false;
          return currentPage !== "dashboard";
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage]);

  // Track expand/collapse transitions for delayed panel unmount
  useEffect(() => {
    if (prevExpandedRef.current !== isExpanded) {
      setIsAnimating(true);
      prevExpandedRef.current = isExpanded;
    }
  }, [isExpanded]);

  const handleTransitionEnd = (e: React.TransitionEvent) => {
    if (e.propertyName === "width") {
      setIsAnimating(false);
    }
  };

  // Auto-collapse when navigating to dashboard
  useEffect(() => {
    if (currentPage === "dashboard") {
      setIsExpanded(false);
    }
  }, [currentPage]);

  // Expand sidebar when triggered externally (e.g. dashboard shortcut clicks)
  useEffect(() => {
    if (expandRequest && expandRequest !== prevExpandRequestRef.current && currentPage !== "dashboard") {
      prevExpandRequestRef.current = expandRequest;
      if (!isExpanded) {
        setIsExpanded(true);
        setSkipAnimation(true);
      }
    }
  }, [expandRequest, currentPage, isExpanded, setIsExpanded]);

  // Clear skipAnimation after the instant expand has painted
  useEffect(() => {
    if (skipAnimation) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setSkipAnimation(false);
          setIsAnimating(false);
        });
      });
    }
  }, [skipAnimation]);

  // Cleanup hover timeout
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  // Account dropdown: position above trigger
  useEffect(() => {
    if (isAccountOpen && accountRowRef.current) {
      const rect = accountRowRef.current.getBoundingClientRect();
      setAccountDropdownPos({
        bottom: window.innerHeight - rect.top + 6,
        left: rect.left,
        width: rect.width,
      });
    }
  }, [isAccountOpen]);

  // Account dropdown: click outside to close
  useEffect(() => {
    if (!isAccountOpen) return;
    function handleClick(e: MouseEvent) {
      if (
        accountRowRef.current && !accountRowRef.current.contains(e.target as Node) &&
        accountDropdownRef.current && !accountDropdownRef.current.contains(e.target as Node)
      ) {
        setIsAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isAccountOpen]);

  // ─── Hover overlay handlers ────────────────────────────────────────────────
  const handleIconHover = (id: string, ref: HTMLDivElement | null) => {
    // When expanded, block flyout only for the currently active (expanded) product
    if (isExpanded && id === currentPage) return;
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (ref) {
      const rect = ref.getBoundingClientRect();
      setHoverMenuTop(rect.top);
    }
    setHoveredItem(id);
  };

  const handleIconLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredItem(null);
    }, 100);
  };

  const handleMenuEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const handleMenuLeave = () => {
    setHoveredItem(null);
  };

  const getIconPath = (icon: string) => {
    switch (icon) {
      case "home": return svgPaths.p2ff764c0;
      case "search": return svgPaths.p161c8780;
      case "sparkle": return svgPaths.p55f0d80;
      case "routing": return svgPaths.p3336dd80;
      case "schedules": return svgPaths.p196f0800;
      case "rates": return svgPaths.p10c88600;
      case "insights": return svgPaths.pb52e8f0;
      case "emissions": return svgPaths.p25ad400;
      default: return "";
    }
  };

  // ─── Click handler: navigate + expand panel ─────────────────────────────────
  const handleNavClick = (id: string, icon: string) => {
    if (id === "search") {
      onOpenSearch?.();
      return;
    }
    if (id === "notifications") {
      return;
    }
    if (id === "dashboard") {
      onNavigate("dashboard");
      setIsExpanded(false);
      setSkipAnimation(true);
      setHoveredItem(null);
      return;
    }
    // Product pages + Ask Fluent: navigate AND expand panel
    const page = icon === "sparkle" ? "ask-fluent" : id as Page;
    onNavigate(page);
    setIsExpanded(true);
    setHoveredItem(null);
  };

  // Which panel to show in expanded state — based on current page
  const renderExpandedPanel = () => {
    switch (currentPage) {
      case "ask-fluent": return <AskFluentPanel />;
      case "routing": return <RoutingPanel />;
      case "tracking": return <TrackingPanel />;
      case "schedules": return <SchedulesPanel />;
      case "rates": return <RatesPanel />;
      case "insights": return <InsightsPanel />;
      case "emissions": return <EmissionsPanel />;
      default: return null;
    }
  };

  const showPanel = (isExpanded || isAnimating) && currentPage !== "dashboard";

  // Items that have floating hover menus (product pages + ask-fluent)
  const itemHasHoverMenu = (id: string) => !!flyoutMenuData[id];

  // ─── Nav button renderer ───────────────────────────────────────────────────
  const renderNavButton = (id: string, icon: string, hasNotification?: boolean) => {
    const isActive = currentPage === id;
    const hasOverlay = itemHasHoverMenu(id);
    const isSimple = id === "dashboard" || id === "search" || id === "notifications";
    const isFlyoutOpen = hoveredItem === id;

    return (
      <div
        key={id}
        className="relative group"
        onMouseEnter={(e) => {
          if (hasOverlay) handleIconHover(id, e.currentTarget);
        }}
        onMouseLeave={() => {
          if (hasOverlay) handleIconLeave();
        }}
      >
        {/* Left active indicator bar */}
        {isActive && (
          <div className="absolute left-[-12px] top-[6px] bottom-[6px] w-[3px] rounded-r-[2px] bg-[#0795ff]" />
        )}
        <div
          className={`content-stretch flex gap-[8px] items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[40px] cursor-pointer transition-all duration-150 ease-out hover:scale-110 ${
            isActive
              ? "bg-[rgba(7,149,255,0.24)]"
              : isFlyoutOpen
                ? "bg-[rgba(255,255,255,0.08)]"
                : "hover:bg-[rgba(255,255,255,0.08)]"
          }`}
          onClick={() => handleNavClick(id, icon)}
        >
          {icon === "tracking" ? (
            <TrackingIcon />
          ) : icon === "bell" ? (
            <div className="relative shrink-0" style={{ width: 24, height: 24 }}>
              <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                <path d="M10.3 21C10.4673 21.3044 10.7133 21.5583 11.0124 21.7352C11.3114 21.912 11.6525 22.0053 12 22.0053C12.3474 22.0053 12.6884 21.912 12.9875 21.7352C13.2865 21.5583 13.5326 21.3044 13.7 21M6 8C6 6.4087 6.63214 4.88258 7.75736 3.75736C8.88258 2.63214 10.4087 2 12 2C13.5913 2 15.1175 2.63214 16.2427 3.75736C17.3679 4.88258 18 6.4087 18 8C18 15 21 17 21 17H3C3 17 6 15 6 8Z" stroke="#F5F5F5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={isActive ? 1.5 : undefined} />
              </svg>
            </div>
          ) : (
            <NavIcon path={getIconPath(icon)} strokeWidth={isActive ? 1.5 : undefined} />
          )}
          {hasNotification && (
            <div className="absolute bg-[#dc2626] left-[29px] rounded-[24px] size-[6px] top-[5px]" />
          )}
        </div>

        {/* Simple tooltip — only for dashboard/search when collapsed */}
        {!isExpanded && isSimple && (
          <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-[#1a1a2e] text-zinc-50 text-[12px] font-['SF_Pro_Text:Medium',sans-serif] px-[10px] py-[5px] rounded-[4px] whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-75 z-50 shadow-lg">
            {id === "search" ? "Search" : id === "notifications" ? "Notifications" : pageLabels[id as Page] || id}
            <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-b-[4px] border-r-[4px] border-t-transparent border-b-transparent border-r-[#1a1a2e]" />
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNavigation currentPage={currentPage} onNavigate={onNavigate} />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex">
        <div
          className={`bg-[#001d34] flex flex-col h-full shrink-0 overflow-hidden ${skipAnimation ? '' : 'transition-[width] duration-[160ms] ease-out'}`}
          style={{ width: isExpanded ? 272 : 64 }}
          onTransitionEnd={handleTransitionEnd}
        >
          {/* Main area: rail + panel side by side */}
          <div className="flex flex-1 min-h-0 gap-[12px] items-start p-[12px]">
            {/* Icon Rail — always visible */}
            <div className="flex flex-col h-full items-center pt-[8px] shrink-0 w-[40px]">
              <div className="flex flex-col gap-[8px] items-center shrink-0">
                {/* Logo — always visible */}
                <div
                  className="overflow-clip relative shrink-0 size-[40px] cursor-pointer active:translate-y-[2px] transition-transform duration-150"
                  onClick={() => {
                    if (currentPage !== "dashboard") {
                      onNavigate("dashboard");
                      setIsExpanded(false);
                      setSkipAnimation(true);
                      setHoveredItem(null);
                    }
                  }}
                >
                  <LogoMark />
                </div>

                {/* Home */}
                {renderNavButton("dashboard", "home")}
                {/* Notifications */}
                {renderNavButton("notifications", "bell", true)}
                {/* Search */}
                {renderNavButton("search", "search")}

                {/* Divider */}
                <div className="bg-[rgba(255,255,255,0.16)] h-px rounded-[4px] shrink-0 w-[32px]" />

                {/* Ask Fluent */}
                {renderNavButton("ask-fluent", "sparkle")}

                {/* Product nav items */}
                {productNavItems.map((item) => renderNavButton(item.id, item.icon, item.hasNotification))}
              </div>

              {/* Help icon — pushed to bottom of rail */}
              <div className="mt-auto">
                <div className="flex items-center justify-center shrink-0 size-[40px] cursor-pointer group relative">
                  <svg className="size-[32px]" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="14" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                    <text x="16" y="21" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="16" fontFamily="SF Pro Text, sans-serif">?</text>
                  </svg>
                  {/* Tooltip — only when collapsed */}
                  {!isExpanded && (
                    <div className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-[#1a1a2e] text-zinc-50 text-[12px] font-['SF_Pro_Text:Medium',sans-serif] px-[10px] py-[5px] rounded-[4px] whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-75 z-50 shadow-lg">
                      Help
                      <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-b-[4px] border-r-[4px] border-t-transparent border-b-transparent border-r-[#1a1a2e]" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Expanded panel — shows when sidebar is expanded and page has a panel */}
            {showPanel && (
              <div
                className={`flex flex-col h-full w-[196px] shrink-0 gap-[12px] relative ${skipAnimation ? '' : 'transition-opacity duration-200 ease-in-out'}`}
                style={{ opacity: isExpanded ? 1 : 0 }}
              >
                {renderExpandedPanel()}
              </div>
            )}
          </div>

          {/* ─── Bottom: Account ─── */}
          <div className="flex flex-col shrink-0 px-[12px] pt-[0px] pb-[12px]">
            {/* Divider */}
            <div className="bg-[rgba(255,255,255,0.12)] h-px w-[calc(100%+24px)] -mx-[12px]" />

            {/* Account row */}
            <div
              ref={accountRowRef}
              className={`flex items-center gap-[10px] pt-[12px] pb-[4px] cursor-pointer rounded-[4px] transition-colors duration-150 ease-out ${isAccountOpen ? "bg-[rgba(255,255,255,0.08)]" : "hover:bg-[rgba(255,255,255,0.06)]"}`}
              onClick={() => setIsAccountOpen((v) => !v)}
            >
              <div className="relative rounded-[10px] shrink-0 size-[40px]">
                <img
                  alt="User"
                  className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                  src={imgImage}
                />
              </div>
              {/* Name + email — visible only when expanded */}
              {isExpanded && (
                <>
                  <div className="flex flex-col flex-1 min-w-0">
                    <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[14px] leading-[20px] text-white truncate">Shadcn</p>
                    <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[12px] leading-[16px] text-[rgba(255,255,255,0.5)] truncate">m@example.com</p>
                  </div>
                  <div className="relative shrink-0 size-[16px] mr-[4px]">
                    <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                      <path d="M4.66667 10L8 13.3333L11.3333 10M4.66667 6L8 2.66667L11.3333 6" stroke="rgba(255,255,255,0.5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Fixed-position Account dropdown (outside overflow-hidden) */}
        {isAccountOpen && (
          <div
            ref={accountDropdownRef}
            className="fixed z-[80] bg-white rounded-[6px] w-[280px]"
            style={{ bottom: accountDropdownPos.bottom, left: accountDropdownPos.left }}
          >
            <div aria-hidden="true" className="absolute border border-[#dbdee1] inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
            <div className="flex flex-col gap-[16px] p-[16px] relative">
              {/* User info */}
              <div className="flex gap-[8px] items-center w-full">
                <div className="bg-[#416829] flex items-center justify-center rounded-[48px] shrink-0 size-[40px]">
                  <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[18px] leading-[24px] text-white tracking-[-0.36px]">A</p>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[14px] leading-[19px] text-[#2c3238] truncate">Adam Thompson</p>
                  <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[12px] leading-[17px] text-[#7b7b7b] truncate">adam@fluentcargo.com</p>
                </div>
              </div>

              {/* Workspace section */}
              <div className="flex flex-col w-full">
                <div className="flex h-[32px] items-start w-full">
                  <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[12px] leading-[normal] text-[#7b7b7b] uppercase">WORKSPACE</p>
                </div>
                <div className="flex flex-col gap-[8px] w-full">
                  {/* Fluent Cargo — Team */}
                  <div className="bg-[#f6f6f6] h-[32px] rounded-[4px] w-full">
                    <div className="flex items-center h-full px-[8px] gap-[6px]">
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-black flex-1">Fluent Cargo</p>
                      <div className="bg-[#feca10] flex items-center justify-center px-[4px] py-[2px] rounded-[3px] shrink-0">
                        <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[12px] leading-[16px] text-[#2d3237]">Team</p>
                      </div>
                    </div>
                  </div>
                  {/* Personal Project — Starter */}
                  <div className="h-[32px] w-full cursor-pointer hover:bg-[#f6f6f6] rounded-[4px] transition-colors duration-150 ease-out">
                    <div className="flex items-center h-full px-[8px] gap-[6px]">
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-black flex-1">Personal Project</p>
                      <div className="bg-[#f6f6f6] flex items-center justify-center px-[4px] py-[2px] rounded-[3px] shrink-0">
                        <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[12px] leading-[16px] text-[#7b7b7b]">Starter</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Route searches card */}
                <div className="pt-[8px] w-full">
                  <div className="bg-white rounded-[4px] w-full relative">
                    <div aria-hidden="true" className="absolute border border-[#dbdee1] inset-0 pointer-events-none rounded-[4px]" />
                    <div className="flex flex-col gap-[8px] p-[16px] relative">
                      <div className="flex items-center w-full">
                        <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[14px] leading-[normal] text-black flex-1">Route searches</p>
                        <p className="font-['SF_Pro_Text:Semibold',sans-serif] text-[14px] leading-[normal] text-black shrink-0">5/100</p>
                      </div>
                      <div className="bg-[#dbdee1] h-[4px] rounded-[8px] w-full overflow-hidden">
                        <div className="bg-[#0795ff] h-full" style={{ width: '5%' }} />
                      </div>
                      <div className="flex items-center gap-[4px]">
                        <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-black underline cursor-pointer hover:text-[#0795ff] transition-colors duration-150 ease-out">Upgrade plan</p>
                        <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
                          <path d={userMenuSvg.p31f61a00} stroke="#2C3238" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="flex flex-col gap-[4px] w-full">
                {/* Plan & usage / Invite members */}
                <div className="flex flex-col gap-[4px] w-full">
                  <div className="h-[32px] w-full cursor-pointer hover:bg-[#f6f6f6] rounded-[4px] transition-colors duration-150 ease-out" onClick={() => setIsAccountOpen(false)}>
                    <div className="flex items-center h-full px-[8px] gap-[4px]">
                      <div className="flex items-center justify-center shrink-0 size-[20px]">
                        <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
                          <path d={userMenuSvg.p1b8dc300} stroke="#2C3238" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-[#2c3238]">{`Plan & usage`}</p>
                    </div>
                  </div>
                  <div className="h-[32px] w-full cursor-pointer hover:bg-[#f6f6f6] rounded-[4px] transition-colors duration-150 ease-out" onClick={() => setIsAccountOpen(false)}>
                    <div className="flex items-center h-full px-[8px] gap-[4px]">
                      <div className="flex items-center justify-center shrink-0 size-[20px]">
                        <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
                          <path d={userMenuSvg.p31f61a00} stroke="#2C3238" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-[#2c3238]">Invite members</p>
                    </div>
                  </div>
                </div>

                {/* Manage account / Search history — with top divider */}
                <div className="flex flex-col gap-[4px] pt-[8px] w-full relative">
                  <div aria-hidden="true" className="absolute border-[#dbdee1] border-t inset-x-0 top-0 pointer-events-none" />
                  <div className="h-[32px] w-full cursor-pointer hover:bg-[#f6f6f6] rounded-[4px] transition-colors duration-150 ease-out" onClick={() => setIsAccountOpen(false)}>
                    <div className="flex items-center h-full px-[8px] gap-[4px]">
                      <div className="flex items-center justify-center shrink-0 size-[20px]">
                        <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
                          <g clipPath="url(#clip_account_menu)">
                            <path d={userMenuSvg.p2b6b7a40} stroke="#2C3238" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </g>
                          <defs>
                            <clipPath id="clip_account_menu">
                              <rect fill="white" height="16" width="16" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-[#2c3238]">Manage account</p>
                    </div>
                  </div>
                  <div className="h-[32px] w-full cursor-pointer hover:bg-[#f6f6f6] rounded-[4px] transition-colors duration-150 ease-out" onClick={() => setIsAccountOpen(false)}>
                    <div className="flex items-center h-full px-[8px] gap-[4px]">
                      <div className="flex items-center justify-center shrink-0 size-[20px]">
                        <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
                          <path d={userMenuSvg.p241c7900} stroke="#2C3238" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-[#2c3238]">Search history</p>
                    </div>
                  </div>
                </div>

                {/* Sign out — with top divider */}
                <div className="flex flex-col pt-[8px] w-full relative">
                  <div aria-hidden="true" className="absolute border-[#dbdee1] border-t inset-x-0 top-0 pointer-events-none" />
                  <div className="h-[32px] w-full cursor-pointer hover:bg-[#f6f6f6] rounded-[4px] transition-colors duration-150 ease-out" onClick={() => setIsAccountOpen(false)}>
                    <div className="flex items-center h-full px-[8px] gap-[4px]">
                      <div className="flex items-center justify-center shrink-0 size-[20px]">
                        <svg className="shrink-0 size-[16px]" fill="none" viewBox="0 0 16 16">
                          <path d={userMenuSvg.p27cde00} stroke="#2C3238" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[normal] text-[#2c3238]">Sign out</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Hover Flyout Menus — overlay, allowed even when expanded (except for the active product) */}
        {hoveredItem && flyoutMenuData[hoveredItem] && !(isExpanded && hoveredItem === currentPage) && (
          <div
            className="fixed z-[60]"
            style={{ left: 52, top: hoverMenuTop }}
            onMouseEnter={handleMenuEnter}
            onMouseLeave={handleMenuLeave}
          >
            {/* Invisible hover bridge from rail edge to menu */}
            <div className="pl-[16px]" style={{ animation: 'flyoutSlideIn 120ms ease-out' }}>
              <FlyoutMenuContent
                data={flyoutMenuData[hoveredItem]}
                onNavigate={() => { onNavigate(hoveredItem as Page); setIsExpanded(true); setHoveredItem(null); }}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}