import svgPaths from "./svg-hx2ypbdlmy";

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[16px] whitespace-nowrap">
        <span className="leading-[24px]">Exceptions</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] text-[#7b7b7b]">(3)</span>
      </p>
      <div className="bg-[#dbdee1] flex-[1_0_0] h-px min-h-px min-w-px" data-name="Divider" />
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[11.72%_11.72%_12.5%_12.5%]" data-name="Vector">
            <div className="absolute inset-[-6.19%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.625 13.625">
                <path d={svgPaths.p34a72270} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-ellipsis whitespace-nowrap">
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#2d3237] w-full">
        <p className="overflow-hidden">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">OOLU738910</span>
          <span className="leading-[19px]">{` — `}</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">Late aircraft arrival (DOH)</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] w-full">
        <p className="leading-[19px] overflow-hidden">Air · MXP → MEL · Landed MEL 03:59</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#c92121]">
        <p className="leading-[19px]">Delayed +18 hrs</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">27 Feb 2026</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame6 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
            <div className="absolute inset-[-12.5%_-6.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                <path d="M0.5 0.5L4.5 4.5L8.5 0.5" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Event1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame5 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame1 />
      </div>
    </div>
  );
}

function Event() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event1 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container2 />
    </div>
  );
}

function Timeline() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon />
      <Container1 />
    </div>
  );
}

function Grid() {
  return (
    <div className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] gap-x-[4px] gap-y-[4px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(4,fit-content(100%))] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]" data-name="Grid">
      <p className="col-1 justify-self-start relative row-1 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">ID:</span>
        <span className="leading-[19px]">{` 176-45873210`}</span>
      </p>
      <p className="col-1 justify-self-start relative row-2 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Type:</span>
        <span className="leading-[19px]">{` Air Waybill`}</span>
      </p>
      <p className="col-1 justify-self-start relative row-3 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Carrier:</span>
        <span className="leading-[19px]">{` Qantas`}</span>
      </p>
      <p className="col-1 justify-self-start relative row-4 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Flight:</span>
        <span className="leading-[19px]">{` `}</span>
        <span className="leading-[19px]">QF063</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-1 self-start shrink-0">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Journey:</span>
        <span className="leading-[19px]">{` MXP → MEL`}</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-2 self-start shrink-0">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Event:</span>
        <span className="leading-[19px]">{` Landed in Melbourne`}</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-3 self-start shrink-0">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Local time:</span>
        <span className="leading-[19px]">{` 03:59`}</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-4 self-start shrink-0">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Aircraft:</span>
        <span className="leading-[19px]">{` B787-9`}</span>
      </p>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex items-start p-[16px] relative w-full">
        <Grid />
      </div>
    </div>
  );
}

function Details() {
  return (
    <div className="relative shrink-0 w-full" data-name="Details">
      <div className="content-stretch flex flex-col items-start pl-[40px] relative w-full">
        <Content />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[11.72%_11.72%_12.5%_12.5%]" data-name="Vector">
            <div className="absolute inset-[-6.19%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.625 13.625">
                <path d={svgPaths.p34a72270} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-ellipsis whitespace-nowrap">
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#2d3237] w-full">
        <p className="overflow-hidden">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">OOLU738910</span>
          <span className="leading-[19px]">{` — `}</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">Late aircraft arrival (DOH)</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] w-full">
        <p className="leading-[19px] overflow-hidden">Air · MXP → MEL · Landed MEL 03:59</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#c92121]">
        <p className="leading-[19px]">Delayed +18 hrs</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">27 Feb 2026</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame8 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
            <div className="absolute inset-[-12.5%_-6.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                <path d="M0.5 0.5L4.5 4.5L8.5 0.5" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Event3() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame7 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame2 />
      </div>
    </div>
  );
}

function Event2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event3 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container4 />
    </div>
  );
}

function Timeline1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon1 />
      <Container3 />
    </div>
  );
}

function Grid1() {
  return (
    <div className="flex-[1_0_0] gap-x-[4px] gap-y-[4px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(4,fit-content(100%))] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]" data-name="Grid">
      <p className="col-1 font-['SF_Pro_Text:Regular',sans-serif] justify-self-start relative row-1 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">ID:</span>
        <span className="leading-[19px]">{` 982-77120458`}</span>
      </p>
      <p className="col-1 font-['SF_Pro_Text:Regular',sans-serif] justify-self-start relative row-2 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Type:</span>
        <span className="leading-[19px]">{` Bill of Lading`}</span>
      </p>
      <p className="col-1 font-['SF_Pro_Text:Regular',sans-serif] justify-self-start relative row-3 self-start shrink-0 whitespace-nowrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Carrier:</span>
        <span className="leading-[19px]">{` MSC`}</span>
      </p>
      <p className="col-1 font-['SF_Pro_Text:Semibold',sans-serif] justify-self-start relative row-4 self-start shrink-0 whitespace-pre">
        <span className="leading-[19px]">{`Vessel:  `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">MSC Aurora</span>
      </p>
      <p className="col-2 font-['SF_Pro_Text:Semibold',sans-serif] justify-self-stretch relative row-1 self-start shrink-0">
        <span className="leading-[19px]">Journey:</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` YTN → LAX`}</span>
      </p>
      <p className="col-2 font-['SF_Pro_Text:Regular',sans-serif] justify-self-stretch relative row-2 self-start shrink-0">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">Event:</span>
        <span className="font-['SF_Pro_Text:Bold',sans-serif] leading-[19px]">{` `}</span>
        <span className="leading-[19px]">Awaiting berth</span>
      </p>
      <p className="col-2 font-['SF_Pro_Text:Semibold',sans-serif] justify-self-stretch relative row-3 self-start shrink-0">
        <span className="leading-[19px]">Last update:</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` 27 Feb 2026 · 08:14`}</span>
      </p>
      <p className="col-2 font-['SF_Pro_Text:Semibold',sans-serif] justify-self-stretch relative row-4 self-start shrink-0">
        <span className="leading-[19px]">Containers:</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` 3`}</span>
      </p>
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex items-start p-[16px] relative w-full">
        <Grid1 />
      </div>
    </div>
  );
}

function Details1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Details">
      <div className="content-stretch flex flex-col items-start pl-[40px] relative w-full">
        <Content1 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[11.72%_11.72%_12.5%_12.5%]" data-name="Vector">
            <div className="absolute inset-[-6.19%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.625 13.625">
                <path d={svgPaths.p34a72270} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-ellipsis whitespace-nowrap">
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#2d3237] w-full">
        <p className="overflow-hidden">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">OOLU738910</span>
          <span className="leading-[19px]">{` — `}</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">Late aircraft arrival (DOH)</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] w-full">
        <p className="leading-[19px] overflow-hidden">Air · MXP → MEL · Landed MEL 03:59</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#c92121]">
        <p className="leading-[19px]">Delayed +18 hrs</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">27 Feb 2026</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame10 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
            <div className="absolute inset-[-12.5%_-6.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                <path d="M0.5 0.5L4.5 4.5L8.5 0.5" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Event5() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame9 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame3 />
      </div>
    </div>
  );
}

function Event4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container6 />
    </div>
  );
}

function Timeline2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline">
      <Icon2 />
      <Container5 />
    </div>
  );
}

function Grid2() {
  return (
    <div className="flex-[1_0_0] font-['SF_Pro_Text:Semibold',sans-serif] gap-x-[4px] gap-y-[4px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(4,fit-content(100%))] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]" data-name="Grid">
      <p className="col-1 justify-self-start relative row-1 self-start shrink-0 whitespace-nowrap">
        <span className="leading-[19px]">{`ID: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">771-99234188</span>
      </p>
      <p className="col-1 justify-self-start relative row-2 self-start shrink-0 whitespace-nowrap">
        <span className="leading-[19px]">{`Type: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">Bill of Lading</span>
      </p>
      <p className="col-1 justify-self-start relative row-3 self-start shrink-0 whitespace-nowrap">
        <span className="leading-[19px]">{`Carrier: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">CMA CGM</span>
      </p>
      <p className="col-1 justify-self-start relative row-4 self-start shrink-0 whitespace-nowrap">
        <span className="leading-[19px]">{`Vessel: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">CMA Horizon</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-1 self-start shrink-0">
        <span className="leading-[19px]">{`Journey: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">SIN → RTM</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-2 self-start shrink-0">
        <span className="leading-[19px]">Event:</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` At terminal`}</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-3 self-start shrink-0">
        <span className="leading-[19px]">{`Last update: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">27 Feb 2026 · 14:22</span>
      </p>
      <p className="col-2 justify-self-stretch relative row-4 self-start shrink-0">
        <span className="leading-[19px]">{`Dwell time: `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">72 hrs</span>
      </p>
    </div>
  );
}

function Content2() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Content">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex items-start p-[16px] relative w-full">
        <Grid2 />
      </div>
    </div>
  );
}

function Details2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Details">
      <div className="content-stretch flex flex-col items-start pl-[40px] relative w-full">
        <Content2 />
      </div>
    </div>
  );
}

function ContentRecent() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content-Recent">
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[624px]" data-name="Activity.Row">
        <Timeline />
        <Details />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[624px]" data-name="Activity.Row">
        <Timeline1 />
        <Details1 />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[624px]" data-name="Activity.Row">
        <Timeline2 />
        <Details2 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Frame4 />
      <ContentRecent />
    </div>
  );
}

function Activity1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="😎 Activity">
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
    <div className="bg-white content-stretch flex flex-col items-start p-[16px] relative rounded-[4px] size-full" data-name="Activity">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Frame />
    </div>
  );
}