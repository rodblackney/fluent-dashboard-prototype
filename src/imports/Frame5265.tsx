import svgPaths from "./svg-ug71hk73vg";

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pee06000} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[28px]" data-name="Container">
      <Icon />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Container />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[21px] underline">176-45873210</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">{` — Landed in Melbourne (QF089), AWB, 3 mins ago`}</span>
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame2 />
    </div>
  );
}

function IconsLucide() {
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

function Icon1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-right">
        <span className="leading-[21px] text-[#538615]">ETA</span>
        <span className="leading-[21px]">{` `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">12 Feb 2026</span>
      </p>
      <Icon1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame1 />
      <Frame3 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pee06000} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[28px]" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Container1 />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[21px] underline">176-45873210</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">{` — Landed in Melbourne (QF089), AWB, 3 mins ago`}</span>
      </p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame7 />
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

function Icon3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-right">
        <span className="leading-[21px] text-[#ea3e3f]">Delayed</span>
        <span className="leading-[21px]">{` `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">12 Feb 2026</span>
      </p>
      <Icon3 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame6 />
      <Frame8 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pee06000} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[28px]" data-name="Container">
      <Icon4 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Container2 />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[21px] underline">176-45873210</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">{` — Landed in Melbourne (QF089), AWB, 3 mins ago`}</span>
      </p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame11 />
    </div>
  );
}

function IconsLucide2() {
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

function Icon5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide2 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-right">
        <span className="leading-[21px]">{`ATA `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">12 Feb 2026</span>
      </p>
      <Icon5 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame10 />
      <Frame12 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pee06000} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[28px]" data-name="Container">
      <Icon6 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Container3 />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[21px] underline">176-45873210</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">{` — Landed in Melbourne (QF089), AWB, 3 mins ago`}</span>
      </p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame15 />
    </div>
  );
}

function IconsLucide3() {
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

function Icon7() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide3 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-right">
        <span className="leading-[21px] text-[#538615]">ETA</span>
        <span className="leading-[21px]">{` `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">12 Feb 2026</span>
      </p>
      <Icon7 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame14 />
      <Frame16 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pee06000} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[28px]" data-name="Container">
      <Icon8 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Container4 />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[21px] underline">176-45873210</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">{` — Landed in Melbourne (QF089), AWB, 3 mins ago`}</span>
      </p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame19 />
    </div>
  );
}

function IconsLucide4() {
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

function Icon9() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide4 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-right">
        <span className="leading-[21px] text-[#538615]">ETA</span>
        <span className="leading-[21px]">{` `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">12 Feb 2026</span>
      </p>
      <Icon9 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame18 />
      <Frame20 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pee06000} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex items-center justify-center relative rounded-[52px] shrink-0 size-[28px]" data-name="Container">
      <Icon10 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Container5 />
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[21px] underline">176-45873210</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">{` — Landed in Melbourne (QF089), AWB, 3 mins ago`}</span>
      </p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame23 />
    </div>
  );
}

function IconsLucide5() {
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
      <IconsLucide5 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[0px] text-[14px] text-right">
        <span className="leading-[21px]">{`ATA `}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px]">12 Feb 2026</span>
      </p>
      <Icon11 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame22 />
      <Frame24 />
    </div>
  );
}

export default function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full">
      <Frame />
      <div className="bg-[#d9d9d9] h-px shrink-0 w-full" />
      <Frame5 />
      <div className="bg-[#d9d9d9] h-px shrink-0 w-full" />
      <Frame9 />
      <div className="bg-[#d9d9d9] h-px shrink-0 w-full" />
      <Frame13 />
      <div className="bg-[#d9d9d9] h-px shrink-0 w-full" />
      <Frame17 />
      <div className="bg-[#d9d9d9] h-px shrink-0 w-full" />
      <Frame21 />
    </div>
  );
}