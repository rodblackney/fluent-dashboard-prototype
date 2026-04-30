import imgScreenshot20260211At115811Am1 from "figma:asset/945f777a9fab1921a7eea43c969a17f5714dd445.png";
import imgScreenshot20260211At115808Am2 from "figma:asset/2e498cbe87a4ffe694d1a7062ab10d3776659c39.png";

export default function Group() {
  return (
    <div className="relative size-full">
      <div className="absolute h-[365px] left-0 top-0 w-[290px]" data-name="Screenshot 2026-02-11 at 11.58.11 am 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgScreenshot20260211At115811Am1} />
      </div>
      <div className="absolute h-[232px] left-[8px] top-[31px] w-[196px]" data-name="Screenshot 2026-02-11 at 11.58.08 am 2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[133.19%] left-[-32.65%] max-w-none top-[-22.63%] w-[141.84%]" src={imgScreenshot20260211At115808Am2} />
        </div>
      </div>
    </div>
  );
}