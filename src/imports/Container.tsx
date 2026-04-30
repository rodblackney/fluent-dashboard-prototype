import svgPaths from "./svg-0sq3f75zlz";

function Paragraph() {
  return (
    <div className="h-[18px] relative shrink-0 w-[136.219px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[12px] text-black top-0 uppercase w-[137px] whitespace-pre-wrap">
          <span className="leading-[18px]">{`PLAN: PRO • `}</span>
          <span className="[text-decoration-skip-ink:none] decoration-solid leading-[18px] underline">UPGRADE</span>
        </p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#ffe96c] h-[22px] relative shrink-0 w-[144.219px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Paragraph />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[251.172px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['SF_Pro_Display:Semibold',sans-serif] leading-[36px] left-[126.5px] not-italic text-[#2d3237] text-[32px] text-center top-0 tracking-[0.32px]">Welcome, Archie</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[62px] relative shrink-0 w-[251.172px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative size-full">
        <Container2 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function TextInput() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Text Input">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip py-[16px] relative rounded-[inherit] size-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#b8bec4] text-[15px]">Are there any sh</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] relative size-full">
          <TextInput />
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d={svgPaths.p3aa50900} id="Vector" stroke="var(--stroke-0, #B8BEC4)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6875" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p3f191380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#0795ff] flex-[1_0_0] h-[28px] min-h-px min-w-px relative rounded-[4px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[28px] relative shrink-0 w-[54px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Icon />
        <Button />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end px-[16px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-white h-[120px] relative rounded-[6px] shrink-0 w-[662px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_1px_3px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end p-px relative size-full">
        <Container4 />
        <Container5 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] left-[77px] not-italic text-[#2d3237] text-[14px] text-center top-0">Where is my shipment?</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-center left-0 px-[13px] py-px rounded-[30px] top-0 w-[179.203px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] left-[103.5px] not-italic text-[#2d3237] text-[14px] text-center top-0">Are there any shipment delays?</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-center left-[187.2px] px-[13px] py-px rounded-[30px] top-0 w-[232.484px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Paragraph3 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="flex-[1_0_0] h-[21px] min-h-px min-w-px relative" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] left-[85px] not-italic text-[#2d3237] text-[14px] text-center top-0">What are the latest rates?</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute content-stretch flex h-[32px] items-center left-[427.69px] px-[13px] py-px rounded-[30px] top-0 w-[195.656px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <Paragraph4 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[32px] relative shrink-0 w-[623.344px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button1 />
        <Button2 />
        <Button3 />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center pb-[24px] relative size-full" data-name="Container">
      <Container1 />
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center w-[571.998px] whitespace-pre-wrap">Fluent AI is ready to assist you with anything cargo related that you need - from routing queries, to schedules, to container ETAs and market rates, ask away.</p>
      <Container3 />
      <Container7 />
    </div>
  );
}