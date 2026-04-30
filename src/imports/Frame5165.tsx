import imgImage8 from "figma:asset/0784b95186e11110cfb196db8030f4a41f2a8e44.png";

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic relative">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">247</p>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#7b7b7b] text-[14px] w-[min-content]">
        <p className="leading-[19px] whitespace-pre-wrap">Active</p>
      </div>
    </div>
  );
}

function TabLarge() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-tl-[4px] row-[1] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-solid border-t inset-0 pointer-events-none rounded-tl-[4px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center p-[24px] relative w-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px not-italic relative">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">12</p>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#7b7b7b] text-[14px] w-[min-content]">
        <p className="leading-[19px] whitespace-pre-wrap">Pending</p>
      </div>
    </div>
  );
}

function TabLarge1() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-tr-[4px] row-[1] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tr-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px not-italic relative">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">12</p>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#7b7b7b] text-[14px] w-[min-content]">
        <p className="leading-[19px] whitespace-pre-wrap">Delayed</p>
      </div>
    </div>
  );
}

function TabLarge2() {
  return (
    <div className="bg-white col-[1] justify-self-stretch relative rounded-bl-[4px] row-[2] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border-[#dbdee1] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px not-italic relative">
      <p className="font-['SF_Pro_Display:Semibold',sans-serif] leading-[32px] relative shrink-0 text-[#2d3237] text-[24px] tracking-[0.24px]">8</p>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] min-w-full relative shrink-0 text-[#7b7b7b] text-[14px] w-[min-content]">
        <p className="leading-[19px] whitespace-pre-wrap">On-Time</p>
      </div>
    </div>
  );
}

function TabLarge3() {
  return (
    <div className="bg-white col-[2] justify-self-stretch relative rounded-br-[4px] row-[2] self-start shrink-0" data-name="Tab-Large">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-br-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative w-full">
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(2,_fit-content(100%))] relative shrink-0 w-full">
      <TabLarge />
      <TabLarge1 />
      <TabLarge2 />
      <TabLarge3 />
    </div>
  );
}

function TextContainer() {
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

function Container1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer />
      <Badges />
    </div>
  );
}

function PillStates() {
  return (
    <div className="bg-[#f6f6f6] content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#f6f6f6] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container1 />
    </div>
  );
}

function TextContainer1() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="Text Container">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c3238] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Tracked</p>
      </div>
    </div>
  );
}

function Container2() {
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
      <Container2 />
    </div>
  );
}

function TextContainer2() {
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

function Container3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <TextContainer2 />
      <Badges1 />
    </div>
  );
}

function PillStates2() {
  return (
    <div className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[30px] shrink-0" data-name="Pill/States">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Container3 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-center flex flex-[1_0_0] flex-wrap gap-[4px] items-center min-h-px min-w-px relative" data-name="Container">
      <PillStates />
      <PillStates1 />
      <PillStates2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0 w-full">
      <Container />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="aspect-[1562/946] bg-size-[624.8000093102455px_378.4000056385994px] bg-top-left relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="image 8" style={{ backgroundImage: `url('${imgImage8}')` }}>
        <div aria-hidden="true" className="absolute border-[#dbdee1] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tl-[4px] rounded-tr-[4px]" />
      </div>
      <Frame2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame4 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white relative rounded-bl-[4px] rounded-br-[4px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-bl-[4px] rounded-br-[4px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame3 />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative size-full">
      <Frame9 />
      <Frame10 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center w-full whitespace-pre-wrap">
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
  );
}