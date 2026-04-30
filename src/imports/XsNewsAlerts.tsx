import svgPaths from "./svg-ysfpa2i7wq";

function TextContainer() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Shipments</p>
      </div>
    </div>
  );
}

function Badges() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer />
      <Badges />
    </div>
  );
}

function PillStates() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container1 />
    </div>
  );
}

function TextContainer1() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">{`News & Alerts`}</p>
      </div>
    </div>
  );
}

function Badges1() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer1 />
      <Badges1 />
    </div>
  );
}

function PillStates1() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container2 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <PillStates />
      <PillStates1 />
    </div>
  );
}

function IconArrowDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon Arrow Down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon Arrow Down">
          <path d={svgPaths.p12c80e00} fill="var(--fill-0, #2D3237)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] whitespace-nowrap">
        <p className="leading-none">Sort by News</p>
      </div>
      <IconArrowDown />
    </div>
  );
}

function Combobox() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[16px] py-[8px] relative rounded-[6px] shrink-0" data-name="Combobox">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <Frame3 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Frame6 />
      <Combobox />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d3237] text-[16px] w-full whitespace-pre-wrap">Activity Feeds</p>
      <Container />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">RECENT</p>
    </div>
  );
}

function ActivityFeed() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[351.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 351.5">
                <path d="M0.5 0V351.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[351.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 351.5">
                <path d="M0.5 0V351.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #8B6F22)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide />
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon1 />
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M12 10L8 6L4 10" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide1 />
    </div>
  );
}

function Event1() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#8b6f22]">Port Congestion</span>
        <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes`}</span>
      </p>
      <Icon2 />
    </div>
  );
}

function TextContainer2() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8b6f22] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Disruption: Advisory</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer2 />
    </div>
  );
}

function PillStatesInfomationOutline() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#8b6f22] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container6 />
    </div>
  );
}

function Status() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline />
    </div>
  );
}

function Event() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event1 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">
        <span className="leading-[19px]">5 mins ago,</span>
        <span className="leading-[19px]">{` Shipment`}</span>
      </p>
      <Status />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event />
    </div>
  );
}

function ActivityFeed1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon />
      <Container5 />
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_15_12049)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_15_12049">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon4 />
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide3 />
    </div>
  );
}

function Event3() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#538615]">Transport strike</span>
        <span className="leading-[19px]">{` Italian nationwide expected to impact road freight`}</span>
      </p>
      <Icon5 />
    </div>
  );
}

function TextContainer3() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#538615] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">News</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer3 />
    </div>
  );
}

function PillStatesInfomationOutline1() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#538615] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container8 />
    </div>
  );
}

function Status1() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline1 />
    </div>
  );
}

function Grid() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Grid">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px] w-full whitespace-pre-wrap">“Nationwide strike action across Italian road transport may delay domestic container movements. Expected impact: 24–48 hours. Source: Transport unions.”</p>
    </div>
  );
}

function Details() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Details">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start p-[14px] relative w-full">
        <Grid />
      </div>
    </div>
  );
}

function Event2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[12px] relative" data-name="Event">
      <Event3 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">
        <span className="leading-[19px]">12 mins ago,</span>
        <span className="leading-[19px]">{` Shipment`}</span>
      </p>
      <Status1 />
      <Details />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event2 />
    </div>
  );
}

function ActivityFeed2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon3 />
      <Container7 />
    </div>
  );
}

function IconsLucide4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #C92121)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon7() {
  return (
    <div className="bg-[#ffd6d6] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide4 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon7 />
    </div>
  );
}

function IconsLucide5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon8() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide5 />
    </div>
  );
}

function Event5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#c92121]">Red Sea</span>
        <span className="leading-[19px]">{` security situation causes vessel diversions around Cape of Good Hope`}</span>
      </p>
      <Icon8 />
    </div>
  );
}

function TextContainer4() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c92121] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Disruption: Severe</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer4 />
    </div>
  );
}

function PillStatesInfomationOutline2() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#c92121] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container10 />
    </div>
  );
}

function Status2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] pt-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline2 />
    </div>
  );
}

function Event4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[12px] relative" data-name="Event">
      <Event5 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">18 mins ago, Container</p>
      <Status2 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event4 />
    </div>
  );
}

function ActivityFeed3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon6 />
      <Container9 />
    </div>
  );
}

function IconsLucide6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #8B6F22)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon10() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide6 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon10 />
    </div>
  );
}

function IconsLucide7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M12 10L8 6L4 10" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon11() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide7 />
    </div>
  );
}

function Event7() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#8b6f22]">Customs systems</span>
        <span className="leading-[19px]">{` outage reported in Singapore`}</span>
      </p>
      <Icon11 />
    </div>
  );
}

function TextContainer5() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8b6f22] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Disruption: Advisory</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer5 />
    </div>
  );
}

function PillStatesInfomationOutline3() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#8b6f22] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container12 />
    </div>
  );
}

function Status3() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline3 />
    </div>
  );
}

function Event6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event7 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">
        <span className="leading-[19px]">25 mins ago,</span>
        <span className="leading-[19px]">{` AWB`}</span>
      </p>
      <Status3 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event6 />
    </div>
  );
}

function ActivityFeed4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon9 />
      <Container11 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <ActivityFeed1 />
      <ActivityFeed2 />
      <ActivityFeed3 />
      <ActivityFeed4 />
    </div>
  );
}

function FeedShipment() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <Container4 />
    </div>
  );
}

function ContentRecent() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Recent">
      <ActivityFeed />
      <FeedShipment />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">TODAY</p>
    </div>
  );
}

function ActivityFeed5() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[355px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 355">
                <path d="M0.5 0V355" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame1 />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[355px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 355">
                <path d="M0.5 0V355" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #C92121)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon13() {
  return (
    <div className="bg-[#ffd6d6] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide8 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon13 />
    </div>
  );
}

function IconsLucide9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M12 10L8 6L4 10" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon14() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide9 />
    </div>
  );
}

function Event9() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#c92121]">Typhoon activity</span>
        <span className="leading-[19px]">{` near Philippines expected to delay eastbound sailings`}</span>
      </p>
      <Icon14 />
    </div>
  );
}

function TextContainer6() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c92121] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Disruption: Severe</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer6 />
    </div>
  );
}

function PillStatesInfomationOutline4() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#c92121] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container14 />
    </div>
  );
}

function Status4() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline4 />
    </div>
  );
}

function Event8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event9 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">
        <span className="leading-[19px]">2 hours ago,</span>
        <span className="leading-[19px]">{` Container`}</span>
      </p>
      <Status4 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event8 />
    </div>
  );
}

function ActivityFeed6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon12 />
      <Container13 />
    </div>
  );
}

function IconsLucide10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_15_12049)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_15_12049">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon16() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide10 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon16 />
    </div>
  );
}

function IconsLucide11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon17() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide11 />
    </div>
  );
}

function Event11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#538615]">Confirmed strike</span>
        <span className="leading-[19px]">{` UK port workers strike action for later this week`}</span>
      </p>
      <Icon17 />
    </div>
  );
}

function TextContainer7() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#538615] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">News</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer7 />
    </div>
  );
}

function PillStatesInfomationOutline5() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#538615] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container16 />
    </div>
  );
}

function Status5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] pt-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline5 />
    </div>
  );
}

function Event10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[12px] relative" data-name="Event">
      <Event11 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">2 hours ago, Shipment</p>
      <Status5 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event10 />
    </div>
  );
}

function ActivityFeed7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon15 />
      <Container15 />
    </div>
  );
}

function IconsLucide12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_15_12049)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_15_12049">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon19() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide12 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon19 />
    </div>
  );
}

function IconsLucide13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon20() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide13 />
    </div>
  );
}

function Event13() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#538615]">German rail</span>
        <span className="leading-[19px]">{` services resume after weather-related disruptions`}</span>
      </p>
      <Icon20 />
    </div>
  );
}

function TextContainer8() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#538615] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">News</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer8 />
    </div>
  );
}

function PillStatesInfomationOutline6() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#538615] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container18 />
    </div>
  );
}

function Status6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] pt-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline6 />
    </div>
  );
}

function Event12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Event">
      <Event13 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">2 hours ago, Shipment</p>
      <Status6 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event12 />
    </div>
  );
}

function ActivityFeed8() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon18 />
      <Container17 />
    </div>
  );
}

function FeedShipment1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <ActivityFeed6 />
      <ActivityFeed7 />
      <ActivityFeed8 />
    </div>
  );
}

function ContentToday() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Today">
      <ActivityFeed5 />
      <FeedShipment1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">TOMORROW</p>
    </div>
  );
}

function ActivityFeed9() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[338.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 338.5">
                <path d="M0.5 0V338.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame2 />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[338.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 338.5">
                <path d="M0.5 0V338.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #8B6F22)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon22() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide14 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon22 />
    </div>
  );
}

function IconsLucide15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Icon23() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide15 />
    </div>
  );
}

function Event15() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] text-[#8b6f22]">Typhoon activity</span>
        <span className="leading-[19px]">{` near Philippines expected to delay eastbound sailings`}</span>
      </p>
      <Icon23 />
    </div>
  );
}

function TextContainer9() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8b6f22] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Disruption: Advisory</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer9 />
    </div>
  );
}

function PillStatesInfomationOutline7() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#8b6f22] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container20 />
    </div>
  );
}

function Status7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] pt-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline7 />
    </div>
  );
}

function Event14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Event">
      <Event15 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">2 hours ago, Container</p>
      <Status7 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event14 />
    </div>
  );
}

function ActivityFeed10() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon21 />
      <Container19 />
    </div>
  );
}

function FeedShipment2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <ActivityFeed10 />
    </div>
  );
}

function ContentToday1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Today">
      <ActivityFeed9 />
      <FeedShipment2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Container">
      <ContentRecent />
      <ContentToday />
      <ContentToday1 />
    </div>
  );
}

function Activity() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="😎 Activity">
      <Container3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-start relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full">
      <Activity />
    </div>
  );
}

export default function XsNewsAlerts() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[4px] size-full" data-name="XS/News-Alerts">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Frame5 />
      <Frame4 />
    </div>
  );
}