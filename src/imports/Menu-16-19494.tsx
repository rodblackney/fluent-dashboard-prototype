import svgPaths from "./svg-msxb5wluy8";

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p3c1a0b80} id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white">Routing</p>
      <IconsLucide />
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p3114e300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
      <IconsLucide1 />
      <p className="font-['SF_Pro_Text:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-center text-white">Search</p>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#0795ff] h-[40px] relative rounded-[4px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] relative size-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Actions">
      <Button />
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Menu1() {
  return (
    <div className="bg-[rgba(255,255,255,0.16)] relative rounded-[4px] shrink-0 w-full" data-name="Menu">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <IconsLucide2 />
          <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[14px] text-white whitespace-pre-wrap">Air</p>
        </div>
      </div>
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37db8270} id="Vector" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Menu2() {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full" data-name="Menu">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
          <IconsLucide3 />
          <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative text-[14px] text-white whitespace-pre-wrap">Cargo</p>
        </div>
      </div>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Actions">
      <Menu1 />
      <Menu2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-white uppercase w-full whitespace-pre-wrap">Recent</p>
      <Actions1 />
    </div>
  );
}

export default function Menu() {
  return (
    <div className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[4px] size-full" data-name="Menu">
      <Frame2 />
      <Actions />
      <Frame1 />
    </div>
  );
}