import svgPaths from "./svg-8kgdyi55rm";
import imgImage8 from "figma:asset/0784b95186e11110cfb196db8030f4a41f2a8e44.png";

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

function Frame9() {
  return (
    <div className="content-stretch flex h-full items-center justify-center relative shrink-0 w-[32px]">
      <IconsLucide />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white">Menu</p>
      <Frame9 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="bg-[#001d34] h-[64px] relative shrink-0 w-full" data-name="Navigation">
      <div className="content-stretch flex items-start justify-between p-[12px] relative size-full">
        <Products />
        <Frame10 />
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[4px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#dbdee1] text-[14px] whitespace-nowrap">
        <p className="leading-[19px]">/</p>
      </div>
    </div>
  );
}

function IconsLucide1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p1f37cff0} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <IconsLucide1 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[19px]">Dashboard</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] whitespace-nowrap">
        <p className="leading-[19px]">Home</p>
      </div>
      <Frame8 />
      <Frame7 />
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="Breadcrumb">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
        <Frame6 />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#ffe96c] content-stretch flex h-[22px] items-center justify-center p-[4px] relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-black uppercase whitespace-nowrap">
        <p className="text-[12px]">
          <span className="leading-[normal]">{`PLAN: PRO • `}</span>
          <span className="decoration-solid font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic underline uppercase">UPGRADE</span>
        </p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[640px]">
      <Frame11 />
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[36px] min-w-full not-italic relative shrink-0 text-[#2d3237] text-[32px] text-center tracking-[0.32px] w-[min-content] whitespace-pre-wrap">Afternoon, Archie</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px relative">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] h-full justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]">
        <p className="leading-[19px] whitespace-pre-wrap">How can i help you today?</p>
      </div>
    </div>
  );
}

function IconsLucide2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_3_137547)" id="Icons / Lucide">
          <path d={svgPaths.pbea0700} id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_3_137547">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Attach() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Attach">
      <IconsLucide2 />
    </div>
  );
}

function IconsLucide3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p3f191380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Send() {
  return (
    <div className="bg-[#0795ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Send">
      <IconsLucide3 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Actions">
      <Attach />
      <Send />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-h-px min-w-px relative" data-name="Container">
      <Frame4 />
      <Actions />
    </div>
  );
}

function AiChatComposer() {
  return (
    <div className="bg-white h-[48px] relative rounded-[6px] shrink-0 w-full" data-name="AI Chat Composer">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[16px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Prompt() {
  return (
    <div className="content-stretch flex flex-col items-start relative shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_1px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Prompt">
      <AiChatComposer />
    </div>
  );
}

function TextContainer() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Where is my shipment?</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer />
    </div>
  );
}

function PillStates() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container2 />
    </div>
  );
}

function TextContainer1() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center whitespace-nowrap">
        <p className="leading-none">Are there any shipment delays?</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer1 />
    </div>
  );
}

function PillStates1() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container3 />
    </div>
  );
}

function TextContainer2() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center whitespace-nowrap">
        <p className="leading-none">What are the latest rates?</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer2 />
    </div>
  );
}

function PillStates2() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container4 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start justify-center relative shrink-0 w-full">
      <PillStates />
      <PillStates1 />
      <PillStates2 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
      <Frame15 />
      <Prompt />
      <Frame16 />
    </div>
  );
}

function AiComposer() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[4px] shrink-0 w-full" data-name="AI Composer">
      <Frame14 />
    </div>
  );
}

function IconsLucide4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p3336dd80} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TabLarge() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-tl-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-tl-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide4 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Routing</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide5() {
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

function TabLarge1() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide5 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Tracking</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide6() {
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

function TabLarge2() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-tr-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-tr-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide6 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Schedules</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
      <TabLarge />
      <TabLarge1 />
      <TabLarge2 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[342px]">
      <Frame18 />
    </div>
  );
}

function IconsLucide7() {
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

function TabLarge3() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-bl-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide7 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Rates</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide8() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.pb52e8f0} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TabLarge4() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide8 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Insights</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide9() {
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

function TabLarge5() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-br-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-br-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide9 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Emissions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
      <TabLarge3 />
      <TabLarge4 />
      <TabLarge5 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[342px]">
      <Frame20 />
    </div>
  );
}

function SectionShortcuts() {
  return (
    <div className="content-center flex flex-wrap gap-0 items-center relative shrink-0 w-[342px]" data-name="Section-Shortcuts">
      <Frame17 />
      <Frame19 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[24px] text-center tracking-[0.24px] whitespace-pre-wrap">247</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame26 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Active</p>
      </div>
    </div>
  );
}

function TabLarge6() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-tl-[4px] row-[1] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-solid border-t inset-0 pointer-events-none rounded-tl-[4px]" />
      <div className="content-stretch flex items-start p-[24px] relative w-full">
        <Frame22 />
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[24px] text-center tracking-[0.24px] whitespace-pre-wrap">12</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame28 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Pending</p>
      </div>
    </div>
  );
}

function TabLarge7() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-tr-[4px] row-[1] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tr-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame23 />
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">12</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame29 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Delayed</p>
      </div>
    </div>
  );
}

function TabLarge8() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-bl-[4px] row-[2] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame24 />
        </div>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">8</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame30 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">On-Time</p>
      </div>
    </div>
  );
}

function TabLarge9() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-br-[4px] row-[2] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-br-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame25 />
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[__fit-content(100%)_107px] relative shrink-0 w-full">
      <TabLarge6 />
      <TabLarge7 />
      <TabLarge8 />
      <TabLarge9 />
    </div>
  );
}

function TextContainer3() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Shipments</p>
      </div>
    </div>
  );
}

function Badges() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer3 />
      <Badges />
    </div>
  );
}

function PillStates3() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container6 />
    </div>
  );
}

function TextContainer4() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">{`News & Alerts`}</p>
      </div>
    </div>
  );
}

function Badges1() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer4 />
      <Badges1 />
    </div>
  );
}

function PillStates4() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container7 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <PillStates3 />
      <PillStates4 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d3237] text-[16px] w-full whitespace-pre-wrap">Activity Feed</p>
      <Container5 />
    </div>
  );
}

function IconArrowDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon Arrow Down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon Arrow Down">
          <path d={svgPaths.p12c80e00} fill="var(--fill-0, #2D3237)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]">
        <p className="leading-none whitespace-pre-wrap">Sort by Shipment</p>
      </div>
      <IconArrowDown />
    </div>
  );
}

function Combobox2() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[6px] w-full" data-name="Combobox">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Combobox1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative w-full" data-name="Combobox">
      <Combobox2 />
    </div>
  );
}

function Combobox() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start relative shrink-0 w-full" data-name="Combobox">
      <Combobox1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">RECENT</p>
    </div>
  );
}

function ActivityFeed() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[122.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 122.5">
                <path d="M0.5 0V122.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[122.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 122.5">
                <path d="M0.5 0V122.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37db8270} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide10 />
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon1 />
    </div>
  );
}

function IconsLucide11() {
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

function Icon2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide11 />
    </div>
  );
}

function Event1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic text-[#2d3237]">{`TCKU7338243 `}</span>
          <span className="leading-[19px]">—</span>
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic text-[#2d3237]">&nbsp;</span>
          <span className="leading-[19px]">In transit</span>
        </p>
      </div>
      <Icon2 />
    </div>
  );
}

function TextContainer5() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">In Progress</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer5 />
    </div>
  );
}

function PillStatesInfomationOutline() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container10 />
    </div>
  );
}

function Status() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline />
    </div>
  );
}

function Event() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event1 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">
        <span className="leading-[19px]">7 mins ago,</span>
        <span className="leading-[19px]">{` Container`}</span>
      </p>
      <Status />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event />
    </div>
  );
}

function ActivityFeed1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon />
      <Container9 />
    </div>
  );
}

function IconsLucide12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide12 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon4 />
    </div>
  );
}

function IconsLucide13() {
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
      <IconsLucide13 />
    </div>
  );
}

function Event3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px] whitespace-pre-wrap">
        <span className="leading-[19px]">176-45873210</span>
        <span className="font-['SF_Pro_Text:Bold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">—</span>
        <span className="font-['SF_Pro_Text:Bold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{`Landed in Melbourne `}</span>
        <span className="leading-[19px]">(QF089)</span>
      </p>
      <Icon5 />
    </div>
  );
}

function TextContainer6() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#538615] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Completed</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer6 />
    </div>
  );
}

function PillStatesInfomationOutline1() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#538615] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container12 />
    </div>
  );
}

function Status1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] pt-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline1 />
    </div>
  );
}

function Grid() {
  return (
    <div className="font-['SF_Pro_Text:Regular',sans-serif] gap-[16px] gap-[4px] grid grid-cols-[repeat(1,_fit-content(100%))] grid-rows-[repeat(8,_fit-content(100%))] not-italic relative shrink-0 text-[#2d3237] text-[14px] w-full" data-name="Grid">
      <p className="col-[1] justify-self-stretch leading-[19px] relative row-[1] self-start shrink-0 whitespace-pre-wrap">ID: 345-4823489</p>
      <p className="col-[1] justify-self-stretch leading-[19px] relative row-[2] self-start shrink-0 whitespace-pre-wrap">Type: Air Waybill</p>
      <p className="col-[1] justify-self-start leading-[19px] relative row-[4] self-start shrink-0">Carrier: Qantas</p>
      <p className="col-[1] justify-self-start leading-[0] relative row-[3] self-start shrink-0">
        <span className="leading-[19px]">{`Flight: `}</span>
        <span className="leading-[19px]">QF063</span>
      </p>
      <p className="col-[1] justify-self-start leading-[19px] relative row-[5] self-start shrink-0">Journey: MXP → MEL</p>
      <p className="col-[1] justify-self-start leading-[19px] relative row-[6] self-start shrink-0">Event: Landed in Melbourne</p>
      <p className="col-[1] justify-self-start leading-[19px] relative row-[7] self-start shrink-0">Local time: 03:59</p>
      <p className="col-[1] justify-self-start leading-[19px] relative row-[8] self-start shrink-0">Aircraft: B787-9</p>
    </div>
  );
}

function Details() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Details">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start p-[14px] relative w-full">
        <Grid />
      </div>
    </div>
  );
}

function Event2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[12px] relative" data-name="Event">
      <Event3 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">2 hours ago, AWB</p>
      <Status1 />
      <Details />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event2 />
    </div>
  );
}

function ActivityFeed2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon3 />
      <Container11 />
    </div>
  );
}

function IconsLucide14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_3_114095)" id="Icons / Lucide">
          <path d={svgPaths.p31cecd00} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_3_114095">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon7() {
  return (
    <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide14 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon7 />
      <div className="flex-[1_0_0] min-h-px min-w-px relative w-0" data-name="Connection">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 62">
            <path d="M0.5 0V62" id="Connection" stroke="var(--stroke-0, #DBDEE1)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Event5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">MSCU5894607</span>
        <span className="leading-[19px]">{` `}</span>
        <span className="leading-[19px]">Discharged</span>
      </p>
    </div>
  );
}

function TextContainer7() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Discharged</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer7 />
    </div>
  );
}

function PillStatesInfomationOutline2() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container14 />
    </div>
  );
}

function Status2() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline2 />
    </div>
  );
}

function Event4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event5 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">2 hours ago, Container</p>
      <Status2 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event4 />
    </div>
  );
}

function ActivityFeed3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon6 />
      <Container13 />
    </div>
  );
}

function IconsLucide15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37db8270} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon9() {
  return (
    <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide15 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon9 />
    </div>
  );
}

function IconsLucide16() {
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

function Icon10() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide16 />
    </div>
  );
}

function Event7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">OOLU4229693</span>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="leading-[19px]">—</span>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="leading-[19px]">Gate-out</span>
      </p>
      <Icon10 />
    </div>
  );
}

function TextContainer8() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">In Progress</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer8 />
    </div>
  );
}

function PillStatesInfomationOutline3() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container16 />
    </div>
  );
}

function Status3() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline3 />
    </div>
  );
}

function Event6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Event">
      <Event7 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">
        <span className="leading-[19px]">Expected next week,</span>
        <span className="leading-[19px]">{` Container`}</span>
      </p>
      <Status3 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event6 />
    </div>
  );
}

function ActivityFeed4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon8 />
      <Container15 />
    </div>
  );
}

function FeedShipment() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <ActivityFeed1 />
      <ActivityFeed2 />
      <ActivityFeed3 />
      <ActivityFeed4 />
    </div>
  );
}

function ContentRecent() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Recent">
      <ActivityFeed />
      <FeedShipment />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">TODAY</p>
    </div>
  );
}

function ActivityFeed5() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[126px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 126">
                <path d="M0.5 0V126" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame1 />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[126px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 126">
                <path d="M0.5 0V126" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon12() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide17 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon12 />
    </div>
  );
}

function Event9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[14px] whitespace-pre-wrap">
        <span className="leading-[19px]">162-094994</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px]">{` — In transit`}</span>
      </p>
    </div>
  );
}

function TextContainer9() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">In Progress</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer9 />
    </div>
  );
}

function PillStatesInfomationOutline4() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container18 />
    </div>
  );
}

function Status4() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline4 />
    </div>
  );
}

function Event8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event9 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">1 hour ago, AWB</p>
      <Status4 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event8 />
    </div>
  );
}

function ActivityFeed6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon11 />
      <Container17 />
    </div>
  );
}

function IconsLucide18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_3_114095)" id="Icons / Lucide">
          <path d={svgPaths.p31cecd00} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_3_114095">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon14() {
  return (
    <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide18 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon14 />
    </div>
  );
}

function IconsLucide19() {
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

function Icon15() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide19 />
    </div>
  );
}

function Event11() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro:Regular',sans-serif] font-normal leading-[0] min-h-px min-w-px relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">CSLU6297711</span>
        <span className="leading-[19px]">{` — Arrived at destination port`}</span>
      </p>
      <Icon15 />
    </div>
  );
}

function TextContainer10() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Destination</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer10 />
    </div>
  );
}

function PillStatesInfomationOutline5() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container20 />
    </div>
  );
}

function Status5() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline5 />
    </div>
  );
}

function Event10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Event">
      <Event11 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">
        <span className="leading-[19px]">11 hours ago,</span>
        <span className="leading-[19px]">{` Container`}</span>
      </p>
      <Status5 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event10 />
    </div>
  );
}

function ActivityFeed7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon13 />
      <Container19 />
    </div>
  );
}

function FeedShipment1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <ActivityFeed6 />
      <ActivityFeed7 />
    </div>
  );
}

function ContentToday() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Today">
      <ActivityFeed5 />
      <FeedShipment1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">TOMORROW</p>
    </div>
  );
}

function ActivityFeed8() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[109.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 109.5">
                <path d="M0.5 0V109.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame2 />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[109.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 109.5">
                <path d="M0.5 0V109.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide20() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37db8270} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon17() {
  return (
    <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide20 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon17 />
    </div>
  );
}

function IconsLucide21() {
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

function Icon18() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide21 />
    </div>
  );
}

function Event13() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">9400111899223847293021</span>
        <span className="leading-[19px]">{` `}</span>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="leading-[19px]">—</span>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="leading-[19px]">Delivery</span>
      </p>
      <Icon18 />
    </div>
  );
}

function TextContainer11() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">In Progress</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer11 />
    </div>
  );
}

function PillStatesInfomationOutline6() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container22 />
    </div>
  );
}

function Status6() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline6 />
    </div>
  );
}

function Event12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Event">
      <Event13 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">
        <span className="leading-[19px]">Expected tomorrow</span>
        <span className="leading-[19px]">,</span>
        <span className="leading-[19px]">{` Package`}</span>
      </p>
      <Status6 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event12 />
    </div>
  );
}

function ActivityFeed9() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon16 />
      <Container21 />
    </div>
  );
}

function FeedShipment2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <ActivityFeed9 />
    </div>
  );
}

function ContentToday1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Today">
      <ActivityFeed8 />
      <FeedShipment2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center px-[8px] relative shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#2d3237] text-[12px] uppercase">NEXT WEEK</p>
    </div>
  );
}

function ActivityFeed10() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Activity Feed">
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[111.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 111.5">
                <path d="M0.5 0V111.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame3 />
      <div className="flex flex-[1_0_0] h-px items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[111.5px] relative w-full">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 111.5">
                <path d="M0.5 0V111.5" id="Vector 3" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_3_107584)" id="Icons / Lucide">
          <path d={svgPaths.p31cecd00} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_3_107584">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon20() {
  return (
    <div className="bg-[#def3fa] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide22 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon20 />
    </div>
  );
}

function IconsLucide23() {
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

function Icon21() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[4px] shrink-0 size-[24px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <IconsLucide23 />
    </div>
  );
}

function Event15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">OOLU4229693</span>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="leading-[19px]">—</span>
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">&nbsp;</span>
        <span className="leading-[19px]">Gate-out</span>
      </p>
      <Icon21 />
    </div>
  );
}

function TextContainer12() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">In Progress</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer12 />
    </div>
  );
}

function PillStatesInfomationOutline7() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container24 />
    </div>
  );
}

function Status7() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline7 />
    </div>
  );
}

function Event14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pb-[8px] relative" data-name="Event">
      <Event15 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-full whitespace-pre-wrap">
        <span className="leading-[19px]">Gate-out expected next week,</span>
        <span className="leading-[19px]">{` Container`}</span>
      </p>
      <Status7 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event14 />
    </div>
  );
}

function ActivityFeed11() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon19 />
      <Container23 />
    </div>
  );
}

function IconsLucide24() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon23() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide24 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Icon">
      <Icon23 />
    </div>
  );
}

function Event17() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Event">
      <p className="flex-[1_0_0] font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#2d3237] text-[0px] text-[14px] whitespace-pre-wrap">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px]">020-78145236</span>
        <span className="leading-[19px]">{` — ETA updated`}</span>
      </p>
    </div>
  );
}

function TextContainer13() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0086df] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">In Progress</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer13 />
    </div>
  );
}

function PillStatesInfomationOutline8() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States/Infomation/Outline">
      <div aria-hidden="true" className="absolute border border-[#0086df] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container26 />
    </div>
  );
}

function Status8() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] pt-[8px] relative shrink-0 w-full" data-name="Status">
      <PillStatesInfomationOutline8 />
    </div>
  );
}

function Event16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Event">
      <Event17 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] w-[270px] whitespace-pre-wrap">Next week, AWB</p>
      <Status8 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <Event16 />
    </div>
  );
}

function ActivityFeed12() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Activity Feed">
      <Icon22 />
      <Container25 />
    </div>
  );
}

function FeedShipment3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Feed-Shipment">
      <ActivityFeed11 />
      <ActivityFeed12 />
    </div>
  );
}

function ContentToday2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content-Today">
      <ActivityFeed10 />
      <FeedShipment3 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Combobox />
      <ContentRecent />
      <ContentToday />
      <ContentToday1 />
      <ContentToday2 />
    </div>
  );
}

function Activity() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="😎 Activity">
      <Container8 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-start relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full">
      <Activity />
    </div>
  );
}

function XsShipments() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="XS/Shipments">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Frame31 />
        <Frame21 />
      </div>
    </div>
  );
}

function TextContainer14() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Active</p>
      </div>
    </div>
  );
}

function Badges2() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer14 />
      <Badges2 />
    </div>
  );
}

function PillStates5() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container27 />
    </div>
  );
}

function TextContainer15() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Tracked</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer15 />
    </div>
  );
}

function PillStates6() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container28 />
    </div>
  );
}

function TextContainer16() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Vessels</p>
      </div>
    </div>
  );
}

function Badges3() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer16 />
      <Badges3 />
    </div>
  );
}

function PillStates7() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container29 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <PillStates5 />
      <PillStates6 />
      <PillStates7 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d3237] text-[18px] tracking-[-0.36px] w-full whitespace-pre-wrap">Activity Map</p>
      <Frame12 />
    </div>
  );
}

function ActivityMap() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Activity-Map">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Frame13 />
        <div className="aspect-[1562/946] relative shrink-0 w-full" data-name="image 8">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative w-full">
        <AiComposer />
        <SectionShortcuts />
        <Frame27 />
        <XsShipments />
        <ActivityMap />
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-[min-content] whitespace-pre-wrap">
          <span className="leading-[19px]">© 2026 Fluent Cargo, Inc.</span>
          <span className="leading-[19px]">
            <br aria-hidden="true" />
          </span>
          <span className="leading-[19px]">Terms of Services</span>
          <span className="leading-[19px]">{` • `}</span>
          <a className="cursor-pointer leading-[19px]" href="https://docs.digg.com/privacy">
            <span className="leading-[19px]" href="https://docs.digg.com/privacy">
              Privacy Policy
            </span>
          </a>
          <span className="leading-[19px]">
            <br aria-hidden="true" />
          </span>
          <a className="cursor-pointer leading-[19px]" href="https://about.digg.com/">
            <span className="leading-[19px]" href="https://about.digg.com/">
              About
            </span>
          </a>
          <span className="leading-[19px]">{` • Feedback`}</span>
        </p>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Dashboard">
      <Breadcrumb />
      <Container />
    </div>
  );
}

export default function Component10XsDashboardShipments() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex flex-col items-start relative size-full" data-name="1.0 > XS > Dashboard > Shipments">
      <Navigation />
      <Dashboard />
    </div>
  );
}