import svgPaths from "./svg-2l8hfiktpq";
import imgAvatarImage from "figma:asset/cfa90523740b88f37cf837b3a4b69c4f932d514c.png";

function Circle() {
  return (
    <div className="relative rounded-[8px] shrink-0 size-[32px]" data-name="Circle">
      <div className="absolute inset-0 rounded-[8px]" data-name="avatar-image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgAvatarImage} />
      </div>
    </div>
  );
}

function Wrapper() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic relative text-[#e5e5e5] text-ellipsis whitespace-nowrap" data-name="Wrapper">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] overflow-hidden relative shrink-0 text-[14px] w-full">Shadcn</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] overflow-hidden relative shrink-0 text-[12px] w-full">m@example.com</p>
    </div>
  );
}

function LucideChevronsUpDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide/chevrons-up-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide/chevrons-up-down">
          <path d={svgPaths.p15233480} id="Vector" stroke="var(--stroke-0, #DBDEE1)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Header1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pr-[8px] py-[8px] relative w-full">
          <Circle />
          <Wrapper />
          <LucideChevronsUpDown />
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <div className="bg-[#001d34] content-stretch flex flex-col items-start px-[12px] py-[8px] relative size-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.16)] border-solid border-t inset-0 pointer-events-none" />
      <Header1 />
    </div>
  );
}