import svgPaths from "./svg-93lmk11q4j";

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[18px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] h-full items-center relative">
        <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] h-full justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[18px] tracking-[-0.36px] w-[60px]">
          <p className="leading-[24px] whitespace-pre-wrap">Recent</p>
        </div>
        <Icon />
      </div>
    </div>
  );
}

function Container1() {
  return <div className="bg-[#dbdee1] flex-[1_0_0] h-px min-h-px min-w-px" data-name="Container" />;
}

function Button() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-full" data-name="Button">
      <Container />
      <Container1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon1 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — In Transit`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px]">Updated 11 hours ago</p>
      <PortCode />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame5 />
      <Frame12 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon4 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container3 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon3 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode1() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">ETA</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode1 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame8 />
      <Frame13 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon6 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container4 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon5 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode2() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px]">1 hour ago</p>
      <PortCode2 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame2 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon8 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container5 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon7 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode3() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode3 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame17 />
      <Frame18 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame3 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon10 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container6 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon9 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode4() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode4 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame20 />
      <Frame21 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame4 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon12 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container7 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon11 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode5() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode5 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame24 />
      <Frame25 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame23 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame6 />
      <Frame10 />
      <Frame9 />
      <Frame16 />
      <Frame19 />
      <Frame22 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon14 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container8 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon13 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode6() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode6 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame29 />
      <Frame30 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame28 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon16 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container9 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon15 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode7() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode7 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame33 />
      <Frame34 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame32 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon18 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container10 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon17 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode8() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode8 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame37 />
      <Frame38 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame36 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon20 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container11 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon19 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode9() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode9 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame41 />
      <Frame42 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame40 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon22 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container12 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon21 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode10() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode10 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame45 />
      <Frame46 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame44 />
    </div>
  );
}

function Icon24() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon24 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container13 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon23 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode11() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode11 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame49 />
      <Frame50 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame48 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame27 />
      <Frame31 />
      <Frame35 />
      <Frame39 />
      <Frame43 />
      <Frame47 />
    </div>
  );
}

function Icon26() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon26 />
    </div>
  );
}

function Icon25() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container14 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon25 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode12() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode12 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame54 />
      <Frame55 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame53 />
    </div>
  );
}

function Icon28() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon28 />
    </div>
  );
}

function Icon27() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container15 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon27 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode13() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode13 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame58 />
      <Frame59 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame57 />
    </div>
  );
}

function Icon30() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon30 />
    </div>
  );
}

function Icon29() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container16 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon29 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode14() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode14 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame62 />
      <Frame63 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame61 />
    </div>
  );
}

function Icon32() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon32 />
    </div>
  );
}

function Icon31() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container17 />
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon31 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode15() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode15 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame66 />
      <Frame67 />
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame65 />
    </div>
  );
}

function Icon34() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon34 />
    </div>
  );
}

function Icon33() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container18 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon33 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode16() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode16 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame70 />
      <Frame71 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame69 />
    </div>
  );
}

function Icon36() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_1068)" id="Icon">
          <path d={svgPaths.p232ba680} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_54_1068">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-[#def3fa] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[32px]" data-name="Container">
      <Icon36 />
    </div>
  );
}

function Icon35() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-center relative shrink-0" data-name="Icon">
      <Container19 />
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Icon35 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px]">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[21px]">CSLU6297711</span>
        <span className="leading-[21px]">{` — Arrived at destination port`}</span>
        <span className="leading-[19px]">, Container</span>
      </p>
    </div>
  );
}

function PortCode17() {
  return (
    <div className="bg-[#ea3e3f] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        <p className="leading-[normal]">DELAYED</p>
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">Updated 11 hours ago</p>
      <PortCode17 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px]">28 March 2026</p>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame74 />
      <Frame75 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame73 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame52 />
      <Frame56 />
      <Frame60 />
      <Frame64 />
      <Frame68 />
      <Frame72 />
    </div>
  );
}

function Frame76() {
  return <div className="h-[112px] shrink-0 w-full" />;
}

export default function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative size-full">
      <Button />
      <Frame7 />
      <Frame26 />
      <Frame51 />
      <Frame76 />
    </div>
  );
}