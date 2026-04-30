import svgPaths from "./svg-y3ob25w4x6";

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 w-[736px]">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[36px] relative shrink-0 text-[#002441] text-[32px] tracking-[0.32px]">Morning, Archie</p>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] min-w-full relative shrink-0 text-[#2c3238] text-[18px] tracking-[-0.36px] w-[min-content] whitespace-pre-wrap">Fluent Cargo AI is here to help with all cargo needs - schedules, container ETAs, and market rates.</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#e7f7f7] content-stretch flex h-[22px] items-center justify-center p-[4px] relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black uppercase whitespace-nowrap">
        <p className="leading-[normal]">BETA</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
      <Frame3 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]">
        <p className="leading-[normal] whitespace-pre-wrap">How can i help your logistics today?</p>
      </div>
    </div>
  );
}

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_30_3017)" id="Icons / Lucide">
          <path d={svgPaths.p723fd80} id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_30_3017">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_30_2877)" id="Icons / Lucide">
          <path d={svgPaths.p2203880} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_30_2877">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Wrapper() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="wrapper">
      <IconsLucide1 />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic relative shrink-0 text-[14px] text-center text-white">Send</p>
    </div>
  );
}

function Buttons() {
  return (
    <div className="bg-[#0795ff] content-stretch flex h-[32px] items-center justify-center overflow-clip px-[16px] relative rounded-[4px] shrink-0 w-[80px]" data-name="Buttons">
      <Wrapper />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full">
      <IconsLucide />
      <Buttons />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-between min-h-px min-w-px relative">
      <Frame />
      <Frame1 />
    </div>
  );
}

function AiChatComposer() {
  return (
    <div className="bg-white content-stretch flex h-[104px] items-start p-[16px] relative rounded-[6px] shrink-0 w-[736px]" data-name="AI Chat Composer">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <Frame7 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <AiChatComposer />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Content">
      <Frame2 />
      <Frame5 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#7b7b7b] text-[12px] uppercase">
        <p className="leading-[normal] whitespace-pre-wrap">Get Started with an example below</p>
      </div>
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p3e2a8f00} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Icon">
      <IconsLucide2 />
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Shipments</p>
      </div>
    </div>
  );
}

function Prompt() {
  return (
    <div className="bg-[#f6f6f6] flex-[1_0_0] h-[136px] min-h-px min-w-px relative rounded-[4px]" data-name="Prompt">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]" />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative size-full">
        <Icon />
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2c3238] text-[14px] w-full whitespace-pre-wrap">Which of my shipments are delayed</p>
      </div>
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p196f0800} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Icon">
      <IconsLucide3 />
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Schedules</p>
      </div>
    </div>
  );
}

function Prompt1() {
  return (
    <div className="bg-[#f6f6f6] flex-[1_0_0] h-[136px] min-h-px min-w-px relative rounded-[4px]" data-name="Prompt">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]" />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative size-full">
        <Icon1 />
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2c3238] text-[14px] w-full whitespace-pre-wrap">
          When does the next ocean service between Shanghai
          <br aria-hidden="true" />
          and Los Angeles depart?
        </p>
      </div>
    </div>
  );
}

function IconsLucide4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p10c88600} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Icon">
      <IconsLucide4 />
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Latest Rates</p>
      </div>
    </div>
  );
}

function Prompt2() {
  return (
    <div className="bg-[#f6f6f6] flex-[1_0_0] h-[136px] min-h-px min-w-px relative rounded-[4px]" data-name="Prompt">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]" />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative size-full">
        <Icon2 />
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#2c3238] text-[14px] w-full whitespace-pre-wrap">
          What are the latest rates between Antwerp and New
          <br aria-hidden="true" />
          York?
        </p>
      </div>
    </div>
  );
}

function Wrapper1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Wrapper">
      <Prompt />
      <Prompt1 />
      <Prompt2 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Frame4 />
      <Wrapper1 />
    </div>
  );
}

function Prompts() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Prompts">
      <Container />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Prompts />
    </div>
  );
}

export default function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="Content">
      <Content1 />
      <Frame6 />
    </div>
  );
}