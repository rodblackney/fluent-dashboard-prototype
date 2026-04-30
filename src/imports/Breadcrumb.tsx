import svgPaths from "./svg-4p0t684g0w";

export default function Breadcrumb() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center p-[16px] relative size-full" data-name="Breadcrumb">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons / Lucide">
          <div className="absolute inset-[12.5%]" data-name="Vector">
            <div className="absolute inset-[-6.25%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 13.5">
                <path d={svgPaths.p249b4200} id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-row items-center self-stretch">
          <div className="bg-[#dbdee1] h-full shrink-0 w-px" data-name="Divider" />
        </div>
        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] whitespace-nowrap">
          <p className="leading-[19px]">Home</p>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-[4px]">
          <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdee1] text-[14px] whitespace-nowrap">
            <p className="leading-[19px]">/</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
          <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
            <p className="leading-[19px]">Routing</p>
          </div>
        </div>
      </div>
    </div>
  );
}