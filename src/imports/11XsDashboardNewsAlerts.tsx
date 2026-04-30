import svgPaths from "./svg-uo5p789cik";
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

function Frame5() {
  return (
    <div className="content-stretch flex h-full items-center justify-center relative shrink-0 w-[32px]">
      <IconsLucide />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white">Menu</p>
      <Frame5 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="bg-[#001d34] h-[64px] relative shrink-0 w-full" data-name="Navigation">
      <div className="content-stretch flex items-start justify-between p-[12px] relative size-full">
        <Products />
        <Frame6 />
      </div>
    </div>
  );
}

function Frame4() {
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

function Frame3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <IconsLucide1 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] whitespace-nowrap">
        <p className="leading-[19px]">Dashboard</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] whitespace-nowrap">
        <p className="leading-[19px]">Home</p>
      </div>
      <Frame4 />
      <Frame3 />
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="Breadcrumb">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
        <Frame2 />
      </div>
    </div>
  );
}

function Frame7() {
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

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[640px]">
      <Frame7 />
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[36px] min-w-full not-italic relative shrink-0 text-[#2d3237] text-[32px] text-center tracking-[0.32px] w-[min-content] whitespace-pre-wrap">Afternoon, Archie</p>
    </div>
  );
}

function Frame() {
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
        <g clipPath="url(#clip0_81_7892)" id="Icons / Lucide">
          <path d={svgPaths.pbea0700} id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_7892">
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
      <Frame />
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

function Frame12() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start justify-center relative shrink-0 w-full">
      <PillStates />
      <PillStates1 />
      <PillStates2 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
      <Frame11 />
      <Prompt />
      <Frame12 />
    </div>
  );
}

function AiComposer() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[4px] shrink-0 w-full" data-name="AI Composer">
      <Frame10 />
    </div>
  );
}

function IconsLucide4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons / Lucide">
          <path d={svgPaths.p5f1b6c0} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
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
            <p className="leading-[normal]">Track Shipments</p>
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
          <path d={svgPaths.p196f0800} id="Vector" stroke="var(--stroke-0, #003968)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TabLarge1() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-tr-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-tr-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide5 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Search schedules</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
      <TabLarge />
      <TabLarge1 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[342px]">
      <Frame14 />
    </div>
  );
}

function IconsLucide6() {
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

function TabLarge2() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-bl-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-bl-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide6 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Explore routes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconsLucide7() {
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

function TabLarge3() {
  return (
    <div className="bg-white flex-[1_0_0] h-[96px] min-h-px min-w-px relative rounded-br-[4px]" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-[-0.5px] pointer-events-none rounded-br-[4.5px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[16px] relative size-full">
          <IconsLucide7 />
          <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#003968] text-[14px] whitespace-nowrap">
            <p className="leading-[normal]">Explore ports</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative">
      <TabLarge2 />
      <TabLarge3 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[342px]">
      <Frame16 />
    </div>
  );
}

function SectionShortcuts() {
  return (
    <div className="content-center flex flex-wrap gap-0 items-center relative shrink-0 w-[342px]" data-name="Section-Shortcuts">
      <Frame13 />
      <Frame15 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[#538615] text-[24px] text-center tracking-[0.24px] whitespace-pre-wrap">247</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame22 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Active Shipments</p>
      </div>
    </div>
  );
}

function TabLarge4() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-tl-[4px] row-[1] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-solid border-t inset-0 pointer-events-none rounded-tl-[4px]" />
      <div className="content-stretch flex items-start p-[24px] relative w-full">
        <Frame18 />
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[#2d3237] text-[24px] text-center tracking-[0.24px] whitespace-pre-wrap">12</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame24 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Pending Actions</p>
      </div>
    </div>
  );
}

function TabLarge5() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-tr-[4px] row-[1] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tr-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame19 />
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#c92121] text-[24px] tracking-[0.24px]">12</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame25 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">Delayed Shipment</p>
      </div>
    </div>
  );
}

function TabLarge6() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-bl-[4px] row-[2] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame20 />
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">89%</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative">
      <Frame26 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center w-full">
        <p className="leading-[19px] whitespace-pre-wrap">On-Time Rate</p>
      </div>
    </div>
  );
}

function TabLarge7() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-br-[4px] row-[2] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-br-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame21 />
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[__fit-content(100%)_107px] relative shrink-0 w-full">
      <TabLarge4 />
      <TabLarge5 />
      <TabLarge6 />
      <TabLarge7 />
    </div>
  );
}

function Toggle() {
  return (
    <div className="content-stretch flex h-full items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Toggle">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[19px]">Shipments</p>
      </div>
    </div>
  );
}

function Toggle1() {
  return (
    <div className="bg-[#0795ff] content-stretch flex h-full items-center justify-center px-[12px] py-[11px] relative rounded-[4px] shrink-0" data-name="Toggle">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
        <p className="leading-none">{`News & Alerts`}</p>
      </div>
    </div>
  );
}

function TabButtonSelected() {
  return (
    <div className="bg-white content-stretch flex gap-[2px] h-[40px] items-start p-[4px] relative rounded-[6px] shrink-0" data-name="TabButton: Selected">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <Toggle />
      <Toggle1 />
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

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] whitespace-nowrap">
        <p className="leading-none">Sort</p>
      </div>
      <IconArrowDown />
    </div>
  );
}

function Combobox() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[16px] py-[8px] relative rounded-[6px] shrink-0" data-name="Combobox">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <Frame1 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <TabButtonSelected />
      <Combobox />
    </div>
  );
}

function IconsLucide8() {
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

function Icon() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide8 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#8b6f22] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Advisory</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame28 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon />
      <Frame32 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame35 />
    </div>
  );
}

function Shipment() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame34 />
    </div>
  );
}

function Timeline() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment />
    </div>
  );
}

function IconsLucide9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #C92121)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="bg-[#ffd6d6] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide9 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#c92121] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Severe</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Typhoon activity</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` near Philippines expected to delay eastbound sailings, Container · 2 hours ago`}</span>
        </p>
      </div>
      <Frame29 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon1 />
      <Frame33 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame37 />
    </div>
  );
}

function Shipment1() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame36 />
    </div>
  );
}

function Timeline1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment1 />
    </div>
  );
}

function IconsLucide10() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide10 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Transport strike</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` Italian nationwide expected to impact road freight, Shipment · 12 mins ago`}</span>
        </p>
      </div>
      <Frame30 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon2 />
      <Frame40 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame39 />
    </div>
  );
}

function Shipment2() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame38 />
    </div>
  );
}

function Timeline2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Container">
      <Timeline />
      <Timeline1 />
      <Timeline2 />
    </div>
  );
}

function Activity1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="😎 Activity">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-[16px] text-black">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] text-[#2d3237]">Recent</span>
        <span className="leading-[24px] text-[#7b7b7b]">(5)</span>
      </p>
      <Container5 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full">
      <Activity1 />
    </div>
  );
}

function Activity() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Activity">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
        <Frame17 />
      </div>
    </div>
  );
}

function IconsLucide11() {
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

function Icon3() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide11 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#8b6f22] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Advisory</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame31 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon3 />
      <Frame43 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame42 />
    </div>
  );
}

function Shipment3() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame41 />
    </div>
  );
}

function Timeline3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment3 />
    </div>
  );
}

function IconsLucide12() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #C92121)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="bg-[#ffd6d6] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide12 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#c92121] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Severe</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Typhoon activity</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` near Philippines expected to delay eastbound sailings, Container · 2 hours ago`}</span>
        </p>
      </div>
      <Frame47 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon4 />
      <Frame46 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame45 />
    </div>
  );
}

function Shipment4() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame44 />
    </div>
  );
}

function Timeline4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment4 />
    </div>
  );
}

function IconsLucide13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon5() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide13 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Transport strike</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` Italian nationwide expected to impact road freight, Shipment · 12 mins ago`}</span>
        </p>
      </div>
      <Frame51 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon5 />
      <Frame50 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame49 />
    </div>
  );
}

function Shipment5() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame48 />
    </div>
  );
}

function Timeline5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment5 />
    </div>
  );
}

function IconsLucide14() {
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

function Icon6() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide14 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#8b6f22] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Advisory</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame55 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon6 />
      <Frame54 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame53 />
    </div>
  );
}

function Shipment6() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame52 />
    </div>
  );
}

function Timeline6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment6 />
    </div>
  );
}

function IconsLucide15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon7() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide15 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Transport strike</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` Italian nationwide expected to impact road freight, Shipment · 12 mins ago`}</span>
        </p>
      </div>
      <Frame59 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon7 />
      <Frame58 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame57 />
    </div>
  );
}

function Shipment7() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame56 />
    </div>
  );
}

function Timeline7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment7 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Container">
      <Timeline3 />
      <Timeline4 />
      <Timeline5 />
      <Timeline6 />
      <Timeline7 />
    </div>
  );
}

function Today() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Today">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-[16px] text-black">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] text-[#2d3237]">Today</span>
        <span className="leading-[24px] text-[#7b7b7b]">(34)</span>
      </p>
      <Container7 />
    </div>
  );
}

function IconsLucide16() {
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

function Icon8() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide16 />
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#8b6f22] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Advisory</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame63 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon8 />
      <Frame62 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame61 />
    </div>
  );
}

function Shipment8() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame60 />
    </div>
  );
}

function Timeline8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment8 />
    </div>
  );
}

function IconsLucide17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d={svgPaths.p342c7900} id="Vector" stroke="var(--stroke-0, #C92121)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon9() {
  return (
    <div className="bg-[#ffd6d6] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide17 />
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#c92121] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Severe</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Typhoon activity</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` near Philippines expected to delay eastbound sailings, Container · 2 hours ago`}</span>
        </p>
      </div>
      <Frame67 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon9 />
      <Frame66 />
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame65 />
    </div>
  );
}

function Shipment9() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame64 />
    </div>
  );
}

function Timeline9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment9 />
    </div>
  );
}

function IconsLucide18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon10() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide18 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Transport strike</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` Italian nationwide expected to impact road freight, Shipment · 12 mins ago`}</span>
        </p>
      </div>
      <Frame71 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon10 />
      <Frame70 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame69 />
    </div>
  );
}

function Shipment10() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame68 />
    </div>
  );
}

function Timeline10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment10 />
    </div>
  );
}

function IconsLucide19() {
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

function Icon11() {
  return (
    <div className="bg-[#fff3cd] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide19 />
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#8b6f22] whitespace-nowrap">
        <p className="leading-[19px]">Disruption: Advisory</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[19px] not-italic">Port Congestion</span>
          <span className="leading-[19px]">{` reported at Los Angeles due to increased import volumes, Container · 5 mins ago`}</span>
        </p>
      </div>
      <Frame75 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon11 />
      <Frame74 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame73 />
    </div>
  );
}

function Shipment11() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame72 />
    </div>
  );
}

function Timeline11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment11 />
    </div>
  );
}

function IconsLucide20() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_81_11335)" id="Icons / Lucide">
          <path d={svgPaths.p2a3c0980} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_81_11335">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon12() {
  return (
    <div className="bg-[#e5f1d7] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[52px] shrink-0 size-[32px]" data-name="Icon">
      <IconsLucide20 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#538615] whitespace-nowrap">
        <p className="leading-[19px]">News</p>
      </div>
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] relative shrink-0 text-[#2d3237]">27 Feb 2026</p>
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px not-italic relative text-[14px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#2d3237] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[19px]">Transport strike</span>
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] not-italic">{` Italian nationwide expected to impact road freight, Shipment · 12 mins ago`}</span>
        </p>
      </div>
      <Frame79 />
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative">
      <Icon12 />
      <Frame78 />
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-start flex flex-[1_0_0] flex-wrap gap-[8px] items-start min-h-px min-w-px relative">
      <Frame77 />
    </div>
  );
}

function Shipment12() {
  return (
    <div className="content-start flex flex-wrap gap-[7px] items-start justify-between relative shrink-0 w-[310px]" data-name="Shipment">
      <Frame76 />
    </div>
  );
}

function Timeline12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Timeline">
      <Shipment12 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="Container">
      <Timeline8 />
      <Timeline9 />
      <Timeline10 />
      <Timeline11 />
      <Timeline12 />
    </div>
  );
}

function Today1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Today">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-[16px] text-black">
        <span className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] text-[#2d3237]">Tomorrow</span>
        <span className="leading-[24px] text-[#7b7b7b]">(34)</span>
      </p>
      <Container8 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full" data-name="Container">
      <Today />
      <div className="flex h-px items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
        <div className="flex-none rotate-90 w-full">
          <div className="h-[310px] relative w-full" data-name="Divider">
            <div className="absolute bottom-0 left-[-50%] right-1/2 top-0">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 310">
                <path d="M0.5 0V310" id="Divider" stroke="var(--stroke-0, #DBDEE1)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Today1 />
    </div>
  );
}

function Activity2() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Activity">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col items-start pb-[24px] pt-[16px] px-[16px] relative w-full">
        <Container6 />
      </div>
    </div>
  );
}

function TextContainer3() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Active</p>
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

function Container9() {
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
      <Container9 />
    </div>
  );
}

function TextContainer4() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Tracked</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer4 />
    </div>
  );
}

function PillStates4() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container10 />
    </div>
  );
}

function TextContainer5() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Vessels</p>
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

function Container11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer5 />
      <Badges1 />
    </div>
  );
}

function PillStates5() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container11 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full">
      <PillStates3 />
      <PillStates4 />
      <PillStates5 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d3237] text-[16px] w-full whitespace-pre-wrap">Activity Map</p>
      <Frame8 />
    </div>
  );
}

function ActivityMap() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="Activity-Map">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Frame9 />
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
        <Frame23 />
        <Frame27 />
        <Activity />
        <Activity2 />
        <ActivityMap />
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[19px] min-w-full not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-[min-content] whitespace-pre-wrap">
          © 2026 Fluent Cargo, Inc.
          <br aria-hidden="true" />
          Terms of Services • Privacy Policy
          <br aria-hidden="true" />
          About • Send Feedback • FAQs
          <br aria-hidden="true" />
          Guides • Contact Support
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

export default function Component11XsDashboardNewsAlerts() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex flex-col items-start relative size-full" data-name="1.1 > XS > Dashboard > News-Alerts">
      <Navigation />
      <Dashboard />
    </div>
  );
}