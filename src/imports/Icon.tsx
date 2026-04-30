import svgPaths from "./svg-innm0yefy3";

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

export default function Icon() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] size-full" data-name="Icon">
      <IconsLucide />
    </div>
  );
}