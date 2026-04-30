import svgPaths from "./svg-aw648ymlh3";

function Title() {
  return (
    <div className="bg-white relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="Title">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-tl-[4px] rounded-tr-[4px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] w-full">
          <p className="whitespace-pre-wrap">
            <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Routing</span>
            <span className="leading-[19px]">
              <br aria-hidden="true" />
              Optimise routes to cut time and costs
            </span>
          </p>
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
          <path d={svgPaths.p3114e300} id="Vector" stroke="var(--stroke-0, #2D3237)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Menu1() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Menu">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <IconsLucide />
          <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px] whitespace-pre-wrap">Search</p>
        </div>
      </div>
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_3_13333)" id="Icons / Lucide">
          <path d={svgPaths.p2c96d560} id="Vector" stroke="var(--stroke-0, #2D3237)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_3_13333">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Menu2() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Menu">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <IconsLucide1 />
          <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px] whitespace-pre-wrap">Ocean</p>
        </div>
      </div>
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #2D3237)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Menu3() {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full" data-name="Menu">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <IconsLucide2 />
          <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px] whitespace-pre-wrap">Air</p>
        </div>
      </div>
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_3_9493)" id="Icons / Lucide">
          <path d={svgPaths.p31cecd00} id="Vector" stroke="var(--stroke-0, #2D3237)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_3_9493">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Menu4() {
  return (
    <div className="bg-[#f6f6f6] relative rounded-[4px] shrink-0 w-full" data-name="Menu">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <IconsLucide3 />
          <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px] whitespace-pre-wrap">Cargo</p>
        </div>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Actions">
      <Menu1 />
      <Menu2 />
      <Menu3 />
      <Menu4 />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-r border-solid inset-0 pointer-events-none rounded-bl-[4px] rounded-br-[4px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Actions />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Title />
      <Content />
    </div>
  );
}

export default function Menu() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Menu">
      <Container />
    </div>
  );
}