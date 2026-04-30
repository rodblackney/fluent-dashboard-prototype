import svgPaths from "./svg-ofvsmwe7ts";

function Badges() {
  return (
    <div className="bg-[#dc2626] content-stretch flex flex-col items-center justify-center px-[4px] py-[5px] relative rounded-[2px] shrink-0 size-[16px]" data-name="Badges">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-center text-white uppercase w-full">
        <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] text-[12px] whitespace-pre-wrap">2</p>
      </div>
    </div>
  );
}

function Toggle() {
  return (
    <div className="content-stretch flex gap-[4px] h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Toggle">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3237] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Shipments</p>
      </div>
      <Badges />
    </div>
  );
}

function Toggle1() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Toggle">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">{`News & Alerts`}</p>
      </div>
    </div>
  );
}

function TabButtonNone() {
  return (
    <div className="bg-white relative rounded-[6px] shrink-0" data-name="TabButton: None">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-start p-[3px] relative">
        <Toggle />
        <Toggle1 />
      </div>
    </div>
  );
}

function Toggle2() {
  return (
    <div className="content-stretch flex h-[36px] items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0" data-name="Toggle">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7b7b7b] text-[14px] text-center whitespace-nowrap">
        <p className="leading-none">Sort</p>
      </div>
    </div>
  );
}

function TabButtonNone1() {
  return (
    <div className="bg-white relative rounded-[6px] shrink-0" data-name="TabButton: None">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[2px_2px_6px_0px_rgba(0,0,0,0.03)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[2px] items-start p-[3px] relative">
        <Toggle2 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <TabButtonNone />
      <TabButtonNone1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Container />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col h-[30px] items-start py-[14px] relative shrink-0 w-full">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[18px] top-0 tracking-[-0.36px] w-[646px] whitespace-pre-wrap">
        <span className="leading-[24px]">Recent</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px]">(4)</span>
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p264f2a00} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[#def3fa] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[41px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container5 />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[22px] left-[4px] top-[3px] w-[427.875px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[428px] whitespace-pre-wrap">
        <span className="leading-[22px]">OOLU7382910</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` Vessel departure AIS`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, Container · 8 days ago</span>
      </p>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.656px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[-1.94px] not-italic text-[#538615] text-[13px] top-0">ETA</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[70.688px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">4 Feb 2026</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[506.66px] top-[5px]" data-name="Container">
      <Text />
      <Text1 />
    </div>
  );
}

function Container6() {
  return (
    <div className="flex-[1_0_0] h-[25px] min-h-px min-w-px relative rounded-[6px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph />
        <Container7 />
      </div>
    </div>
  );
}

function IconsLucide() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icons / Lucide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons / Lucide">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #7B7B7B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[32px]" data-name="Icon">
      <div aria-hidden="true" className="absolute border border-[#dbdee1] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <IconsLucide />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[41px] items-start left-0 top-0 w-[646px]" data-name="Container">
      <Container4 />
      <Container6 />
      <Icon1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_58_4174)" id="Icon">
          <path d={svgPaths.p2bf99a80} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
        <defs>
          <clipPath id="clip0_58_4174">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#def3fa] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[63px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container10 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[44px] left-[4px] top-[3px] w-[468.125px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[439px] whitespace-pre-wrap">
        <span className="leading-[22px]">CMAU3829471</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` Arrived at destination port`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, Container · 9 days ago</span>
      </p>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[51.391px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[-2.61px] not-italic text-[#ea3e3f] text-[13px] top-0">DELAYED</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">3 Feb 2026</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[480.13px] top-[5px] w-[129.875px]" data-name="Container">
      <Text2 />
      <Text3 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[47px] relative rounded-[6px] shrink-0 w-[614px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph1 />
        <Container12 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[63px] items-start left-0 top-[41px] w-[646px]" data-name="Container">
      <Container9 />
      <Container11 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_58_4188)" id="Icon">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
        <defs>
          <clipPath id="clip0_58_4188">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[#e5f1d7] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon3 />
      </div>
    </div>
  );
}

function Container16() {
  return <div className="bg-[#e5e7ea] flex-[1_0_0] min-h-px min-w-px rounded-[33554400px] w-[2px]" data-name="Container" />;
}

function Container14() {
  return (
    <div className="h-[41px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container15 />
        <Container16 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[22px] left-[4px] top-[3px] w-[426.844px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[427px] whitespace-pre-wrap">
        <span className="leading-[22px]">451-293847</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` Delivered, Proof of delivery`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, AWB · 10 days ago</span>
      </p>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.922px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[-2.19px] not-italic text-[#2d3237] text-[13px] top-0">ATA</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">2 Feb 2026</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[506.91px] top-[5px] w-[103.094px]" data-name="Container">
      <Text4 />
      <Text5 />
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[25px] relative rounded-[6px] shrink-0 w-[614px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph2 />
        <Container18 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[41px] items-start left-0 top-[104px] w-[646px]" data-name="Container">
      <Container14 />
      <Container17 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_58_4174)" id="Icon">
          <path d={svgPaths.p2bf99a80} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
        <defs>
          <clipPath id="clip0_58_4174">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[#def3fa] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[41px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container21 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[22px] left-[4px] top-[3px] w-[465.422px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[466px] whitespace-pre-wrap">
        <span className="leading-[22px]">HLXU9102938</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` Empty container returned`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, Container · 11 days ago</span>
      </p>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.922px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[-4px] not-italic text-[#2d3237] text-[13px] top-0">ATA</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">1 Feb 2026</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[508.72px] top-[5px] w-[101.281px]" data-name="Container">
      <Text6 />
      <Text7 />
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[25px] relative rounded-[6px] shrink-0 w-[614px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph3 />
        <Container23 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[41px] items-start left-0 top-[145px] w-[646px]" data-name="Container">
      <Container20 />
      <Container22 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p264f2a00} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#def3fa] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[41px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container26 />
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[22px] left-[4px] top-[3px] w-[472.984px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[473px] whitespace-pre-wrap">
        <span className="leading-[22px]">MAEU8291034</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` Transshipment completed`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, Container · 12 days ago</span>
      </p>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.656px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[2.78px] not-italic text-[#538615] text-[13px] top-0">ETA</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">31 Jan 2026</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[501.94px] top-[5px] w-[108.063px]" data-name="Container">
      <Text8 />
      <Text9 />
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[25px] relative rounded-[6px] shrink-0 w-[614px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph4 />
        <Container28 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[41px] items-start left-0 top-[186px] w-[646px]" data-name="Container">
      <Container25 />
      <Container27 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_58_4188)" id="Icon">
          <path d={svgPaths.p37181900} id="Vector" stroke="var(--stroke-0, #538615)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
        <defs>
          <clipPath id="clip0_58_4188">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="bg-[#e5f1d7] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[41px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container31 />
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[22px] left-[4px] top-[3px] w-[361.172px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[362px] whitespace-pre-wrap">
        <span className="leading-[22px]">712-839201</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` In Transit (QR815)`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, AWB · 13 days ago</span>
      </p>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[20px] relative shrink-0 w-[51.391px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[-3.33px] not-italic text-[#ea3e3f] text-[13px] top-0">DELAYED</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">30 Jan 2026</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[473.05px] top-[5px] w-[136.953px]" data-name="Container">
      <Text10 />
      <Text11 />
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[25px] relative rounded-[6px] shrink-0 w-[614px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph5 />
        <Container33 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[41px] items-start left-0 top-[227px] w-[646px]" data-name="Container">
      <Container30 />
      <Container32 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p264f2a00} id="Vector" stroke="var(--stroke-0, #0795FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3125" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="bg-[#def3fa] relative rounded-[33554400px] shadow-[0px_0px_0px_0px_white] shrink-0 size-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[63px] relative shrink-0 w-[28px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[35px] relative size-full">
        <Container36 />
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[44px] left-[4px] top-[3px] w-[487.969px]" data-name="Paragraph">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[0] left-0 not-italic text-[#2d3237] text-[0px] text-[15px] top-0 w-[448px] whitespace-pre-wrap">
        <span className="leading-[22px]">TCNU2839104</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#57606a]">{` Vessel departure from Rotterdam`}</span>
        <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[22px] text-[#9a9a9a]">, Container · 2 weeks ago</span>
      </p>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.656px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[20px] left-[4.75px] not-italic text-[#538615] text-[13px] top-0">ETA</p>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="flex-[1_0_0] h-[20px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#9a9a9a] text-[13px] top-0">28 Jan 2026</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[20px] items-center left-[499.97px] top-[5px] w-[110.031px]" data-name="Container">
      <Text12 />
      <Text13 />
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[47px] relative rounded-[6px] shrink-0 w-[614px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph6 />
        <Container38 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[63px] items-start left-0 top-[268px] w-[646px]" data-name="Container">
      <Container35 />
      <Container37 />
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[331px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container8 />
      <Container13 />
      <Container19 />
      <Container24 />
      <Container29 />
      <Container34 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col h-[315px] items-start relative shrink-0 w-full" data-name="Container">
      <Container2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Frame1 />
        <Container1 />
      </div>
    </div>
  );
}

export default function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative size-full">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#2d3237] text-[18px] tracking-[-0.36px] w-full whitespace-pre-wrap">Activity Feeds</p>
      <Frame />
      <Frame2 />
    </div>
  );
}