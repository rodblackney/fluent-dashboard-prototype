import svgPaths from "./svg-vqdxlhlx9";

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

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#8b6f22] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Advisory</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Event1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px relative self-stretch text-[#2d3237]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame1 />
    </div>
  );
}

function Event() {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start justify-between relative shrink-0 w-full" data-name="Event">
      <Event1 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Event />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container2 />
    </div>
  );
}

function Timeline() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon />
      <Container1 />
    </div>
  );
}

function IconsLucide1() {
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

function Icon3() {
  return (
    <div className="bg-[#ffd6d6] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon3 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#c92121] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Severe</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Event3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px relative self-stretch text-[#2d3237]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame2 />
    </div>
  );
}

function Event2() {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start justify-between relative shrink-0 w-full" data-name="Event">
      <Event3 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Event2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container4 />
    </div>
  );
}

function Timeline1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon2 />
      <Container3 />
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon5() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide2 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon5 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Event5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px relative self-stretch text-[#2d3237]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame3 />
    </div>
  );
}

function Event4() {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start justify-between relative shrink-0 w-full" data-name="Event">
      <Event5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Event4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container6 />
    </div>
  );
}

function Timeline2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon4 />
      <Container5 />
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon7() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide3 />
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

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Event7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px relative self-stretch text-[#2d3237]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame4 />
    </div>
  );
}

function Event6() {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start justify-between relative shrink-0 w-full" data-name="Event">
      <Event7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Event6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container8 />
    </div>
  );
}

function Timeline3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon6 />
      <Container7 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Timeline />
      <Timeline1 />
      <Timeline2 />
      <Timeline3 />
    </div>
  );
}

function Activity1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="😎 Activity">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-[16px] text-black">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] text-[#2d3237]">Recent</span>
        <span className="leading-[24px] text-[#7b7b7b]">(5)</span>
      </p>
      <Container />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full">
      <Activity1 />
    </div>
  );
}

export default function Activity() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[24px] pt-[16px] px-[16px] relative rounded-[4px] size-full" data-name="Activity">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Frame />
    </div>
  );
}