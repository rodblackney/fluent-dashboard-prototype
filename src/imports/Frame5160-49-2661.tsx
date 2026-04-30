import svgPaths from "./svg-x60yzw2qm7";

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <g id="Vector">
            <path d={svgPaths.pace200} stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p7dce040} stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function TabLarge() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Track a shipment</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p196f0800} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TabLarge1() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide1 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Search schedules</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p10c88600} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TabLarge2() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide2 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Explore routes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p25ad400} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TabLarge3() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-br-[4px] rounded-tr-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-br-[4.5px] rounded-tr-[4.5px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide3 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Explore ports</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex items-start relative size-full">
      <TabLarge />
      <TabLarge1 />
      <TabLarge2 />
      <TabLarge3 />
    </div>
  );
}