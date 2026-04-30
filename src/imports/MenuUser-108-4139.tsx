import svgPaths from "./svg-f69x8t7vea";

function Icon() {
  return (
    <div className="bg-[#416829] content-stretch flex items-center justify-center p-[8px] relative rounded-[48px] shrink-0 size-[40px]" data-name="Icon">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white tracking-[-0.36px] whitespace-nowrap">
        <p className="leading-[24px]">A</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center leading-[0] min-h-px min-w-px not-italic relative" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center min-w-full relative shrink-0 text-[#2c3238] text-[14px] w-[min-content]">
        <p className="leading-[19px] whitespace-pre-wrap">Adam Thompson</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] h-[17px] justify-center relative shrink-0 text-[#7b7b7b] text-[12px] w-[178px]">
        <p className="leading-[normal] whitespace-pre-wrap">adam@fluentcargo.com</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Icon />
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <Content />
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex h-[32px] items-start relative shrink-0 w-full">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Semibold',sans-serif] h-full justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#7b7b7b] text-[12px] uppercase">
        <p className="leading-[normal] whitespace-pre-wrap">WORKSPACE</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#feca10] content-stretch flex items-center justify-center overflow-clip px-[4px] py-[2px] relative rounded-[3px] shrink-0" data-name="Button">
      <p className="font-['SF_Pro_Text:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#2d3237] text-[12px]">Team</p>
    </div>
  );
}

function PlanTeam() {
  return (
    <div className="bg-[#f6f6f6] h-[32px] relative rounded-[4px] shrink-0 w-full" data-name="Plan Team">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black">
            <p className="leading-[normal] whitespace-pre-wrap">Fluent Cargo</p>
          </div>
          <Button />
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex items-center justify-center overflow-clip px-[4px] py-[2px] relative rounded-[3px] shrink-0" data-name="Button">
      <p className="font-['SF_Pro_Text:Medium',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#7b7b7b] text-[12px]">Starter</p>
    </div>
  );
}

function PlanPersonal() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Plan Personal">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center px-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black">
            <p className="leading-[normal] whitespace-pre-wrap">Personal Project</p>
          </div>
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <PlanTeam />
      <PlanPersonal />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame19 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex font-['SF_Pro_Text:Semibold',sans-serif] gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[14px] text-black w-full">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px relative">
        <p className="leading-[normal] whitespace-pre-wrap">Route searches</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 whitespace-nowrap">
        <p className="leading-[normal]">5/100</p>
      </div>
    </div>
  );
}

function Bar() {
  return (
    <div className="bg-[#dbdee1] content-stretch flex flex-col h-[4px] items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-name="Bar">
      <div className="bg-[#0795ff] flex-[1_0_0] min-h-px min-w-px w-[89px]" />
    </div>
  );
}

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p31f61a00} id="Vector" stroke="var(--stroke-0, #2C3238)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[normal] underline">Upgrade plan</p>
      </div>
      <IconsLucide />
    </div>
  );
}

function Searches() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Searches">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
        <Frame1 />
        <Bar />
        <Frame3 />
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full">
      <Searches />
    </div>
  );
}

function Frame2() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start ml-0 mt-0 relative row-1 w-[248px]">
      <Frame5 />
      <Frame10 />
      <Frame18 />
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Group />
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p1b8dc300} id="Vector" stroke="var(--stroke-0, #2C3238)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]">
      <IconsLucide1 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame13 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">{`Plan & usage`}</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p31f61a00} id="Vector" stroke="var(--stroke-0, #2C3238)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]">
      <IconsLucide2 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame14 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Invite members</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Member() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Member">
      <Frame9 />
      <Frame8 />
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_108_4161)" id="Icons / Lucide">
          <path d={svgPaths.p2b6b7a40} id="Vector" stroke="var(--stroke-0, #2C3238)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_108_4161">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]">
      <IconsLucide3 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame15 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Manage account</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <Frame12 />
        </div>
      </div>
    </div>
  );
}

function IconsLucide4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p241c7900} id="Vector" stroke="var(--stroke-0, #2C3238)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]">
      <IconsLucide4 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame20 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Search history</p>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <Frame17 />
        </div>
      </div>
    </div>
  );
}

function Account() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start pt-[8px] relative shrink-0 w-full" data-name="Account">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-solid border-t inset-0 pointer-events-none" />
      <Frame11 />
      <Frame16 />
    </div>
  );
}

function IconsLucide5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p27cde00} id="Vector" stroke="var(--stroke-0, #2C3238)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]">
      <IconsLucide5 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative">
      <Frame23 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[normal]">Sign out</p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="h-[32px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] relative size-full">
          <Frame22 />
        </div>
      </div>
    </div>
  );
}

function Account1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full" data-name="Account">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-solid border-t inset-0 pointer-events-none" />
      <Frame21 />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Content">
      <Member />
      <Account />
      <Account1 />
    </div>
  );
}

export default function MenuUser() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[6px] size-full" data-name="Menu/User">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <Frame />
      <Frame4 />
      <Content1 />
    </div>
  );
}