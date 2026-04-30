import svgPaths from "./svg-8394wfu4vw";

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[16px] whitespace-nowrap">
        <span className="leading-[24px]">At Risk</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] text-[#7b7b7b]">(8)</span>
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
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-0" data-name="Connection">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 0V6" id="Connection" stroke="var(--stroke-0, #DBDEE1)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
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

function Frame14() {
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
      <Frame14 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
            <div className="absolute inset-[-12.5%_-6.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
                <path d="M8.5 4.5L4.5 0.5L0.5 4.5" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" />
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
        <Frame13 />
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

function Frame15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">MAEU4728190</span>
          <span className="leading-[19px]">{` — Uplift `}</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">Pending</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Air · PVG → FRA · Awaiting carrier confirmation</p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#2d3237]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">3 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame18 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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
        <Frame15 />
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

function Icon2() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[8.65%_8.33%]" data-name="Vector">
            <div className="absolute inset-[-5.67%_-5.62%_-5.67%_-5.63%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8333 14.7329">
                <path d={svgPaths.p3847a200} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">ONEU9928172</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Weather advisory (48h)`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Ocean · KRPUS → USNYC · Storm advisory</p>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#2d3237]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">4 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame20 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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
        <Frame19 />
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

function Icon3() {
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

function Frame21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">DHL3920182</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Customs hold`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Air · HKG → SYD · Clearance pending</p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#2d3237]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">5 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame22 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event7() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame21 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame4 />
      </div>
    </div>
  );
}

function Event6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container8 />
    </div>
  );
}

function Icon4() {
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

function Frame23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">DHL3920182</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Customs hold`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Air · HKG → SYD · Clearance pending</p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#2d3237]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">6 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame24 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event9() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame23 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame5 />
      </div>
    </div>
  );
}

function Event8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container10 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[624px]" data-name="Activity.Row">
        <Timeline />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon1 />
        <Container3 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon2 />
        <Container5 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon3 />
        <Container7 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon4 />
        <Container9 />
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame16 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[16px] w-full">
        <p className="leading-[24px]">Show more</p>
      </div>
    </div>
  );
}

function ContentRecent() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content-Recent">
      <Frame17 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[16px] whitespace-nowrap">
        <span className="leading-[24px]">On Track</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] text-[#7b7b7b]">(247)</span>
      </p>
      <div className="bg-[#dbdee1] flex-[1_0_0] h-px min-h-px min-w-px" data-name="Divider" />
    </div>
  );
}

function Icon5() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[8.65%_8.33%]" data-name="Vector">
            <div className="absolute inset-[-5.67%_-5.62%_-5.67%_-5.63%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8333 14.7329">
                <path d={svgPaths.p3847a200} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">CMAU8821001</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Departed origin`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Ocean · CNSHA → LGB</p>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#538615]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">4 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame28 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event11() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame27 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame6 />
      </div>
    </div>
  );
}

function Event10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event10 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container12 />
    </div>
  );
}

function Icon6() {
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

function Frame29() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">QTR0091827</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — In transit`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Air · SYD → LAX</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#538615]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">5 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame30 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event13() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame29 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame7 />
      </div>
    </div>
  );
}

function Event12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container14 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[8.65%_8.33%]" data-name="Vector">
            <div className="absolute inset-[-5.67%_-5.62%_-5.67%_-5.63%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8333 14.7329">
                <path d={svgPaths.p3847a200} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">MSCU7710293</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Vessel en route`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Ocean · YTN → LAX</p>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#538615]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">4 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame32 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event15() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame31 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame8 />
      </div>
    </div>
  );
}

function Event14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event15 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container16 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[8.65%_8.33%]" data-name="Vector">
            <div className="absolute inset-[-5.67%_-5.62%_-5.67%_-5.63%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8333 14.7329">
                <path d={svgPaths.p3847a200} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">ANLU4920182</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Cleared export`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Ocean · CNSHA → LGB</p>
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#538615]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">4 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame34 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event17() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame33 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame9 />
      </div>
    </div>
  );
}

function Event16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event16 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container18 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[8.65%_8.33%]" data-name="Vector">
            <div className="absolute inset-[-5.67%_-5.62%_-5.67%_-5.63%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.8333 14.7329">
                <path d={svgPaths.p3847a200} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col justify-center relative shrink-0 text-[#2d3237] w-full">
        <p>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">HMMU2093847</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — Discharged terminal`}</span>
        </p>
      </div>
      <div className="flex flex-col justify-center overflow-hidden relative shrink-0 text-[#7b7b7b] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[19px] overflow-hidden">Ocean · RTM → HAM</p>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col items-end leading-[0] not-italic relative shrink-0 text-[14px] whitespace-nowrap">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center relative shrink-0 text-[#538615]">
        <p className="leading-[19px]">ETA</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center relative shrink-0 text-[#7b7b7b]">
        <p className="leading-[19px]">4 Mar 2026</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start justify-end relative shrink-0">
      <Frame36 />
      <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
        <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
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

function Event19() {
  return (
    <div className="content-stretch flex gap-[8px] h-[38px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Frame35 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Frame10 />
      </div>
    </div>
  );
}

function Event18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Event">
      <Event19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Event18 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative self-stretch" data-name="Container">
      <Container20 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon5 />
        <Container11 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon6 />
        <Container13 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon7 />
        <Container15 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon8 />
        <Container17 />
      </div>
      <div className="content-stretch flex gap-[8px] h-[38px] items-start relative shrink-0 w-full" data-name="Timeline 📦">
        <Icon9 />
        <Container19 />
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame26 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[16px] w-full">
        <p className="leading-[24px]">Show more</p>
      </div>
    </div>
  );
}

function ContentRecent1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content-Recent">
      <Frame25 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Frame11 />
      <ContentRecent />
      <Frame12 />
      <ContentRecent1 />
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