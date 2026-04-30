import svgPaths from "./svg-1m3hjcgx7k";

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[512px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#2d3237] text-[14px] text-ellipsis whitespace-nowrap">
        <p className="overflow-hidden">
          <span className="leading-none">F</span>
          <span className="leading-none text-[#2d3237]">{`astest shipping route between `}</span>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-none not-italic">Tokyo → Los Angeles</span>
        </p>
      </div>
    </div>
  );
}

function PortCode() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[normal]">ROUTE</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame4 />
      <PortCode />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[512px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#2d3237] text-[14px] text-ellipsis whitespace-nowrap">
        <p className="overflow-hidden">
          <span className="leading-none">{`Schedule View ocean schedules for `}</span>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-none not-italic text-[#2d3237]">Tokyo → Los Angeles</span>
        </p>
      </div>
    </div>
  );
}

function PortCode1() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[normal]">SCHEDULES</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame6 />
      <PortCode1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[512px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#2d3237] text-[14px] text-ellipsis whitespace-nowrap">
        <p className="overflow-hidden">
          <span className="leading-none">{`View `}</span>
          <span className="leading-none text-[#2d3237]">{`current market rates for `}</span>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-none not-italic text-[#2d3237]">Tokyo → Los Angeles</span>
        </p>
      </div>
    </div>
  );
}

function PortCode2() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex flex-col items-start px-[4px] py-[5px] relative shrink-0" data-name="Port Code">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[12px] text-center whitespace-nowrap">
        <p className="leading-[normal]">RATES</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame7 />
      <PortCode2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame />
      <Frame1 />
      <Frame2 />
    </div>
  );
}

function Suggestions() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Suggestions">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] w-full">
          <p className="leading-[19px] whitespace-pre-wrap">Suggested</p>
        </div>
        <Frame5 />
      </div>
    </div>
  );
}

function Action() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Action">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-[16px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Press Enter to ask Fluent about “</span>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Tokyo to Los Angeles”.</span>
        </p>
      </div>
    </div>
  );
}

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p2420ab80} id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <IconsLucide />
    </div>
  );
}

function Action1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Action">
      <Frame3 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Ask Fluent</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-center relative shrink-0 w-full" data-name="Content">
      <Action />
      <Action1 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative" data-name="Container">
      <Content />
    </div>
  );
}

function Input() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[6px] rounded-br-[6px] w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[6px] rounded-br-[6px]" />
      <div className="content-stretch flex items-start p-[16px] relative size-full">
        <Container />
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-col h-[48px] items-start relative shrink-0 w-full" data-name="Navigation">
      <Input />
    </div>
  );
}

function Search() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Search">
      <Navigation />
    </div>
  );
}

export default function Prompt() {
  return (
    <div className="content-stretch flex flex-col items-start relative shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_1px_3px_0px_rgba(0,0,0,0.1)] size-full" data-name="Prompt">
      <Suggestions />
      <Search />
    </div>
  );
}