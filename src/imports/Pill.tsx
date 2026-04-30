import svgPaths from "./svg-86ttarvpel";

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_43_11876)" id="Icons / Lucide">
          <path d={svgPaths.p3b51300} id="Vector" stroke="var(--stroke-0, #0086DF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_43_11876">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function TextContainer() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Label</p>
      </div>
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_43_11294)" id="Icons / Lucide">
          <path d={svgPaths.p10ba7d80} id="Vector" stroke="var(--stroke-0, #0086DF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_43_11294">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <IconsLucide />
      <TextContainer />
      <IconsLucide1 />
    </div>
  );
}

export default function Pill() {
  return (
    <div className="bg-[#d4ebfd] content-stretch flex items-center px-[12px] relative rounded-[30px] size-full" data-name="Pill">
      <Container />
    </div>
  );
}