import svgPaths from "./svg-sdw37mcsiy";

function LogoMark() {
  return (
    <div className="absolute inset-[6.25%_4.44%_6.25%_6.25%]" data-name="LogoMark">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.7225 35">
        <g id="LogoMark">
          <path d={svgPaths.p202873c0} fill="var(--fill-0, #0795FF)" id="Vector" />
          <path d={svgPaths.p94a9b00} fill="var(--fill-0, #0795FF)" id="Vector_2" />
          <path d={svgPaths.p13b0e800} fill="var(--fill-0, #0795FF)" id="Vector_3" />
          <path d={svgPaths.p3273e000} fill="var(--fill-0, #0795FF)" id="Vector_4" />
          <path d={svgPaths.p18c17168} fill="var(--fill-0, #F5F5F5)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Favicon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[40px]" data-name="Favicon">
      <LogoMark />
    </div>
  );
}

function MenuItems() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Menu-Items">
      <Favicon />
    </div>
  );
}

function Products() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Products">
      <MenuItems />
    </div>
  );
}

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p7528780} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex h-full items-center justify-center relative shrink-0 w-[32px]">
      <IconsLucide />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white">Menu</p>
      <Frame />
    </div>
  );
}

export default function Navigation() {
  return (
    <div className="bg-[#001d34] content-stretch flex items-start justify-between p-[12px] relative size-full" data-name="Navigation">
      <Products />
      <Frame1 />
    </div>
  );
}