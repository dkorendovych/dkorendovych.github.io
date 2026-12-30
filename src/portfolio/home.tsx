// Adapted from the Figma Sites archive (239:146).
import { CardCursor, Charts, Circuit, scrollToNode } from './interactions';
import { useActiveBreakpoint } from "./breakpoint";
import imgCrmConsolidation from '../assets/images/crm_consolidation_mockup.png';
const imgMDesignSystem = "/assets/6513780ba5e0b61add9ee5e30544f876387f1311.png";
const imgMWhisper = "/assets/072d487a3a4c14c0199909a025ddaed6cd3fc7f4.png";
const imgImage79 = "/assets/7ad2fe52ed6f2584db18e8f755dc3353d7cd95f7.png";
const imgMacMonitorAngle22 = "/assets/41709fb59ccab896e5c9e0491f442513063705a3.png";
const imgRectangle125 = "/assets/88df6e1ac3c9e64986a32a27b033b82e4cf29d3f.png";
const imgFrame19430 = "/assets/41d5c34aa6d008b73c939fc54bbe9d182fa0be8b.png";

const picCardGradients = {
  designSystem: {
    default: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.811 21.045 -34.993 7.8614 276.08 97.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(210,220,237,1)' offset='0.25'/><stop stop-color='rgba(167,186,221,1)' offset='0.5'/><stop stop-color='rgba(124,152,204,1)' offset='0.75'/><stop stop-color='rgba(81,118,188,1)' offset='1'/></radialGradient></defs></svg>\")",
    hover: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(14.019 20.253 -31.796 3.966 314 105.5)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(203,211,227,1)' offset='0.25'/><stop stop-color='rgba(152,169,201,1)' offset='0.5'/><stop stop-color='rgba(102,127,174,1)' offset='0.75'/><stop stop-color='rgba(76,106,161,1)' offset='0.875'/><stop stop-color='rgba(51,85,148,1)' offset='1'/></radialGradient></defs></svg>\")",
  },
  realEstate: {
    default: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.811 21.045 -34.993 7.8614 276.08 97.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(219,202,250,1)' offset='0.5'/><stop stop-color='rgba(184,150,246,1)' offset='1'/></radialGradient></defs></svg>\")",
    hover: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(11.119 20.103 -29.876 0.71263 343 107)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(227,215,249,1)' offset='0.25'/><stop stop-color='rgba(201,177,245,1)' offset='0.5'/><stop stop-color='rgba(175,139,241,1)' offset='0.75'/><stop stop-color='rgba(148,100,237,1)' offset='1'/></radialGradient></defs></svg>\")",
  },
  investmentTool: {
    default: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.811 21.045 -34.993 7.8614 276.08 97.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(202,229,250,1)' offset='0.5'/><stop stop-color='rgba(150,205,246,1)' offset='1'/></radialGradient></defs></svg>\")",
    hover: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(10.969 22.603 -32.668 -0.96601 344.5 82)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(206,230,249,1)' offset='0.25'/><stop stop-color='rgba(158,207,245,1)' offset='0.5'/><stop stop-color='rgba(110,184,241,1)' offset='0.75'/><stop stop-color='rgba(62,161,237,1)' offset='1'/></radialGradient></defs></svg>\")",
  },
  dataCatalog: {
    default: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.811 21.045 -34.993 7.8614 276.08 97.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(202,215,250,1)' offset='0.5'/><stop stop-color='rgba(150,177,246,1)' offset='1'/></radialGradient></defs></svg>\")",
    hover: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(4.9192 22.103 -28.448 -7.6405 405 87)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(216,225,249,1)' offset='0.25'/><stop stop-color='rgba(178,196,244,1)' offset='0.5'/><stop stop-color='rgba(140,168,239,1)' offset='0.75'/><stop stop-color='rgba(102,139,234,1)' offset='1'/></radialGradient></defs></svg>\")",
  },
  crmConsolidation: {
    default: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(17.811 21.045 -34.993 7.8614 276.08 97.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(200,236,230,1)' offset='0.5'/><stop stop-color='rgba(130,210,198,1)' offset='1'/></radialGradient></defs></svg>\")",
    hover: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 529 353' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(10.969 22.603 -32.668 -0.96601 344.5 82)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(206,239,234,1)' offset='0.25'/><stop stop-color='rgba(158,224,215,1)' offset='0.5'/><stop stop-color='rgba(105,204,191,1)' offset='0.75'/><stop stop-color='rgba(56,178,164,1)' offset='1'/></radialGradient></defs></svg>\")",
  },
};

function CardGradientHoverOverlay({ backgroundImage }: { backgroundImage: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-size-[100%_100%] opacity-0 saturate-[1.15] transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none"
      style={{ backgroundImage }}
    />
  );
}

const crmCardCopy = {
  title: "CRM [Work in progress]",
  description: "Unified multiple legacy CRM platforms into a single streamlined workspace. Standardized customer records, sales pipelines, and reporting workflows to eliminate duplicate entry and improve team visibility.",
  metric: "3 → 1",
  metricLabel: "legacy CRM systems consolidated",
};

function PicCardCrm({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div
      className={`${className || "h-[353px] relative rounded-[8px] w-[529px]"} overflow-hidden bg-size-[100%_100%]`}
      style={{ backgroundImage: picCardGradients.crmConsolidation.default }}
    >
      <CardGradientHoverOverlay backgroundImage={picCardGradients.crmConsolidation.hover} />
      <div className="relative z-10 flex flex-row items-center justify-center size-full">
        <div className={`content-stretch flex items-center justify-center relative size-full ${compact ? "px-[32px] py-[24px]" : "p-[32px]"}`}>
          <div className="aspect-[921/755] h-full relative shrink-0">
            <img
              alt="CRM Consolidation dashboard preview"
              className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
              referrerPolicy="no-referrer"
              src={imgCrmConsolidation}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CrmCardMobile() {
  return (
    <a data-case-card="true" className="group transition-shadow hover:shadow-md bg-white drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-5" target="_self">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <PicCardCrm className="h-[200px] relative rounded-[8px] shrink-0 w-full" compact />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#242424] text-left w-full">
          <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] w-full">
            {crmCardCopy.title}
          </h2>
          <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]">
            {crmCardCopy.description}
          </p>
          <div className="content-stretch flex flex-col items-start justify-end pt-[24px] relative shrink-0 w-full">
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap">
              {crmCardCopy.metric}
            </p>
            <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]">
              {crmCardCopy.metricLabel}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

function CrmCardTablet() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-5" target="_self">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <PicCardCrm className="h-[353px] relative rounded-[8px] shrink-0 w-full" />
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative shrink-0 text-[#242424] text-left w-[615px]">
          <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full">
            {crmCardCopy.title}
          </h2>
          <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full">
            {crmCardCopy.description}
          </p>
          <div className="content-stretch flex gap-[10px] items-end pt-[24px] relative shrink-0 w-full">
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap">
              {crmCardCopy.metric}
            </p>
            <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]">
              {crmCardCopy.metricLabel}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

function CrmCardDesktop() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-5" target="_self">
      <div className="content-stretch flex gap-[24px] items-start p-[24px] relative size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative self-stretch shrink-0 text-[#242424] text-left w-[615px]">
          <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full">
            {crmCardCopy.title}
          </h2>
          <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full">
            {crmCardCopy.description}
          </p>
          <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-end min-h-px relative w-full">
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap">
              {crmCardCopy.metric}
            </p>
            <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]">
              {crmCardCopy.metricLabel}
            </p>
          </div>
        </div>
        <PicCardCrm className="flex-[1_0_0] h-[353px] min-w-px relative rounded-[8px]" />
      </div>
    </a>
  );
}

type PicCardProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function PicCard({ className, property1 = "Default" }: PicCardProps) {
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={`${className || "h-[353px] relative rounded-[8px] w-[529px]"} overflow-hidden`} style={{ backgroundImage: isVariant2 ? picCardGradients.designSystem.hover : picCardGradients.designSystem.default }} data-node-id={isVariant2 ? "252:306" : "252:304"}>
      {!isVariant2 && <CardGradientHoverOverlay backgroundImage={picCardGradients.designSystem.hover} />}
      <div className="relative z-10 flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[32px] relative size-full">
          <div className="aspect-[342/225] h-full relative shrink-0" data-name="M-Design System" data-node-id={isVariant2 ? "253:1093" : "253:1091"}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[187.56%] left-[-13.16%] max-w-none top-[-44.44%] w-[123.39%]" src={imgMDesignSystem} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type PicCard1Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function PicCard1({ className, property1 = "Default" }: PicCard1Props) {
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={`${className || "h-[353px] relative rounded-[8px] w-[529px]"} overflow-hidden`} style={{ backgroundImage: isVariant2 ? picCardGradients.realEstate.hover : picCardGradients.realEstate.default }} data-node-id={isVariant2 ? "252:315" : "252:313"}>
      {!isVariant2 && <CardGradientHoverOverlay backgroundImage={picCardGradients.realEstate.hover} />}
      <div className="relative z-10 flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[32px] relative size-full">
          <div className="aspect-[352/292] h-full relative shrink-0" data-name="M-Whisper" data-node-id={isVariant2 ? "252:333" : "252:329"}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMWhisper} />
          </div>
        </div>
      </div>
    </div>
  );
}

type PicCard2Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function PicCard2({ className, property1 = "Default" }: PicCard2Props) {
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={`${className || "h-[353px] relative rounded-[8px] w-[529px]"} overflow-hidden`} style={{ backgroundImage: isVariant2 ? picCardGradients.investmentTool.hover : picCardGradients.investmentTool.default }} data-node-id={isVariant2 ? "252:297" : "252:295"}>
      {!isVariant2 && <CardGradientHoverOverlay backgroundImage={picCardGradients.investmentTool.hover} />}
      <div className="relative z-10 flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[32px] relative size-full">
          <div className="aspect-[265/184] h-full relative shrink-0" data-name="image 79" data-node-id={isVariant2 ? "252:325" : "252:321"}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[115.76%] left-[-9.18%] max-w-none top-[-0.27%] w-[127.03%]" src={imgImage79} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type PicCard3Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function PicCard3({ className, property1 = "Default" }: PicCard3Props) {
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={`${className || "h-[353px] relative rounded-[8px] w-[529px]"} overflow-hidden`} style={{ backgroundImage: isVariant2 ? picCardGradients.dataCatalog.hover : picCardGradients.dataCatalog.default }} data-node-id={isVariant2 ? "248:2232" : "248:2230"}>
      {!isVariant2 && <CardGradientHoverOverlay backgroundImage={picCardGradients.dataCatalog.hover} />}
      <div className="relative z-10 flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[32px] relative size-full">
          <div className="aspect-[734/695] h-full relative shrink-0" data-name="Mac monitor angle (2) 2" data-node-id={isVariant2 ? "248:2233" : "248:2221"}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[117.7%] left-[-19.23%] max-w-none top-[-9.5%] w-[139.83%]" src={imgMacMonitorAngle22} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19387Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-node-id="239:414">
      <div className="relative rounded-[70px] shrink-0 size-[120px]" data-node-id="239:415">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[70px]">
          <div className="absolute bg-white inset-0 rounded-[70px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[70px] size-full" src={imgRectangle125} />
        </div>
      </div>
    </div>
  );
}

function Frame19411Mobile() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[24px] relative shrink-0" data-node-id="239:419">
      <a className="group block cursor-pointer h-[21px] relative before:absolute before:inset-y-[-12px] before:inset-x-0 shrink-0 w-[71px]" href="https://www.linkedin.com/in/korendovych/" target="_self" data-name="LinkedIn" data-node-id="239:420">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium group-hover:font-['Montserrat:Bold',sans-serif] group-hover:font-bold inset-0 leading-[1.3] text-[#3a63ec] text-[16px] text-left whitespace-nowrap" data-node-id="I239:420;146:7055">
          LinkedIn
        </p>
      </a>
      <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0" data-node-id="239:421">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 14 1" width="14">
                <line id="Line 1" stroke="black" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a className="group block cursor-pointer h-[21px] relative before:absolute before:inset-y-[-12px] before:inset-x-0 shrink-0 w-[71px]" href="https://docs.google.com/document/d/1-ZFUAtMA6MbT8QOgNmAQiJ_vPgP6mVp4craZIbucfi8/edit?usp=sharing" target="_self" data-name="LinkedIn" data-node-id="239:422">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium group-hover:font-['Montserrat:Bold',sans-serif] group-hover:font-bold inset-[0_5.63%_0_0] leading-[1.3] text-[#3a63ec] text-[16px] text-left whitespace-nowrap" data-node-id="I239:422;146:7055">
          Resume
        </p>
      </a>
    </div>
  );
}

function Frame19428Mobile() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="244:857">
      <Frame19387Mobile />
      <h1 className="[word-break:break-word] font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] min-w-full relative shrink-0 text-[#242424] text-[32px] w-[min-content]" data-node-id="239:417">
        Dmytro Korendovych
      </h1>
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#242424] text-[18px] w-[min-content]" data-node-id="239:418">
        Pragmatic UX designer who loves complex systems.
      </p>
      <Frame19411Mobile />
    </div>
  );
}

function Frame19416Mobile() {
  return (
    <div className="relative shrink-0 w-full" data-node-id="239:413">
      <div className="content-stretch flex gap-[24px] items-start px-[8px] relative size-full">
        <Frame19428Mobile />
      </div>
    </div>
  );
}

function Frame19420Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center py-[32px] relative shrink-0 w-full" data-node-id="239:443">
      <Frame19416Mobile />
    </div>
  );
}

function Frame19415Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end pt-[24px] relative shrink-0 w-full" data-node-id="248:2171">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="248:2172">
        350%
      </p>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]" data-node-id="248:2173">
        user base scale over 3 years
      </p>
    </div>
  );
}

function Frame19390Mobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#242424] text-left w-full" data-node-id="248:2168">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="248:2169">
        Data Catalog
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]" data-node-id="248:2170">
        Led the end-to-end redesign of a large-scale enterprise data catalog. Collaborated across four product teams to deliver improved governance, access, and registration flows as well as new AI-powered features.
      </p>
      <Frame19415Mobile />
    </div>
  );
}

function Frame19418Mobile() {
  return (
    <a data-case-card="true" className="group transition-shadow hover:shadow-md bg-white drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-1" target="_self" data-node-id="248:2167">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <div className="h-[200px] overflow-hidden relative rounded-[8px] shrink-0 w-full bg-size-[100%_100%]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 200' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(10.471 11.924 -20.572 4.4541 162.31 55.286)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(202,215,250,1)' offset='0.5'/><stop stop-color='rgba(150,177,246,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Pic card 1" data-node-id="248:2240">
          <CardGradientHoverOverlay backgroundImage={picCardGradients.dataCatalog.hover} />
          <div className="relative z-10 flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[32px] py-[24px] relative size-full">
              <div className="aspect-[734/695] h-full relative shrink-0" data-name="Mac monitor angle (2) 2" data-node-id="I248:2240;248:2221">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[117.7%] left-[-19.23%] max-w-none top-[-9.5%] w-[139.83%]" src={imgMacMonitorAngle22} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Frame19390Mobile />
      </div>
    </a>
  );
}

function Frame19415Mobile1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end pt-[24px] relative shrink-0 w-full whitespace-nowrap" data-node-id="252:405">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px]" data-node-id="252:406">
        40%
      </p>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[16px]" data-node-id="252:407">
        reduction in task completion time
      </p>
    </div>
  );
}

function Frame19390Mobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#242424] text-left w-full" data-node-id="252:402">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="252:403">
        Investment Tool
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]" data-node-id="252:404">
        Modernized a legacy financial application by resolving critical usability issues in complex data entry and table management. Created mobile version of the tool.
      </p>
      <Frame19415Mobile1 />
    </div>
  );
}

function Frame19423Mobile() {
  return (
    <a data-case-card="true" className="group transition-shadow hover:shadow-md bg-white drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-2" target="_self" data-node-id="252:401">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <div className="h-[200px] overflow-hidden relative rounded-[8px] shrink-0 w-full bg-size-[100%_100%]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 200' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(10.471 11.924 -20.572 4.4541 162.31 55.286)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(202,229,250,1)' offset='0.5'/><stop stop-color='rgba(150,205,246,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Pic card 2" data-node-id="252:447">
          <CardGradientHoverOverlay backgroundImage={picCardGradients.investmentTool.hover} />
          <div className="relative z-10 flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[32px] py-[24px] relative size-full">
              <div className="aspect-[265/184] h-full relative shrink-0" data-name="image 79" data-node-id="I252:447;252:321">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[115.76%] left-[-9.18%] max-w-none top-[-0.27%] w-[127.03%]" src={imgImage79} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Frame19390Mobile1 />
      </div>
    </a>
  );
}

function Frame19415Mobile2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end pt-[24px] relative shrink-0 w-full whitespace-nowrap" data-node-id="252:554">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px]" data-node-id="252:555">
        100%
      </p>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[16px]" data-node-id="252:556">
        migration from legacy manual systems
      </p>
    </div>
  );
}

function Frame19390Mobile2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#242424] text-left w-full" data-node-id="252:551">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="252:552">
        Real Estate Platform
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]" data-node-id="252:553">
        Designed a real estate platform comprising a public portal and a custom internal CRM for lead management, while also managing a small development team.
      </p>
      <Frame19415Mobile2 />
    </div>
  );
}

function Frame19425Mobile() {
  return (
    <a data-case-card="true" className="group transition-shadow hover:shadow-md bg-white drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-3" target="_self" data-node-id="252:550">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <div className="h-[200px] overflow-hidden relative rounded-[8px] shrink-0 w-full bg-size-[100%_100%]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 200' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(10.471 11.924 -20.572 4.4541 162.31 55.286)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(219,202,250,1)' offset='0.5'/><stop stop-color='rgba(184,150,246,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Pic card 3" data-node-id="252:596">
          <CardGradientHoverOverlay backgroundImage={picCardGradients.realEstate.hover} />
          <div className="relative z-10 flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[32px] py-[24px] relative size-full">
              <div className="aspect-[352/292] h-full relative shrink-0" data-name="M-Whisper" data-node-id="I252:596;252:329">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMWhisper} />
              </div>
            </div>
          </div>
        </div>
        <Frame19390Mobile2 />
      </div>
    </a>
  );
}

function Frame19415Mobile3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end pt-[24px] relative shrink-0 w-full" data-node-id="252:497">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="252:498">
        35%
      </p>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]" data-node-id="252:499">
        reduction in design mock-up turnaround time
      </p>
    </div>
  );
}

function Frame19390Mobile3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[#242424] text-left w-full" data-node-id="252:494">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="252:495">
        Design System
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[16px] w-[min-content]" data-node-id="252:496">
        Created a scalable Figma design library for internal web and mobile tools. Developed a comprehensive component architecture using variants, auto-layouts, and internal component interactions.
      </p>
      <Frame19415Mobile3 />
    </div>
  );
}

function Frame19424Mobile() {
  return (
    <a data-case-card="true" className="group transition-shadow hover:shadow-md bg-white drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-4" target="_self" data-node-id="252:493">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <div className="h-[200px] overflow-hidden relative rounded-[8px] shrink-0 w-full bg-size-[100%_100%]" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 200' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(10.471 11.924 -20.572 4.4541 162.31 55.286)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(210,220,237,1)' offset='0.25'/><stop stop-color='rgba(167,186,221,1)' offset='0.5'/><stop stop-color='rgba(124,152,204,1)' offset='0.75'/><stop stop-color='rgba(81,118,188,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Pic card 4" data-node-id="252:634">
          <CardGradientHoverOverlay backgroundImage={picCardGradients.designSystem.hover} />
          <div className="relative z-10 flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[32px] py-[24px] relative size-full">
              <div className="aspect-[342/225] h-full relative shrink-0" data-name="M-Design System" data-node-id="I252:634;253:1091">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[187.56%] left-[-13.16%] max-w-none top-[-44.44%] w-[123.39%]" src={imgMDesignSystem} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Frame19390Mobile3 />
      </div>
    </a>
  );
}

function AllCardsMobile() {
  return (
    <div className="content-stretch cursor-pointer flex flex-col gap-[64px] items-start py-[24px] relative shrink-0 w-full" data-name="All cards" data-node-id="240:379">
      <Frame19418Mobile />
      <Frame19423Mobile />
      <Frame19425Mobile />
      <Frame19424Mobile />
      <CrmCardMobile />
    </div>
  );
}

function Frame19421Mobile() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-node-id="239:473">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center max-w-[inherit] px-[8px] relative size-full">
          <Frame19420Mobile />
          <AllCardsMobile />
        </div>
      </div>
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-col items-center py-[24px] relative size-full" data-breakpoint="true" data-breakpoint-id="node-239_181" data-height="2913" data-name="Mobile" data-node-id="239:181" data-width="375">
      <Frame19421Mobile />
    </div>
  );
}

function Frame19387Tablet() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-node-id="239:403">
      <div className="relative rounded-[70px] shrink-0 size-[120px]" data-node-id="239:404">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[70px]">
          <div className="absolute bg-white inset-0 rounded-[70px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[70px] size-full" src={imgRectangle125} />
        </div>
      </div>
    </div>
  );
}

function Frame19424Tablet() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-node-id="239:840">
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#242424] text-[18px] whitespace-nowrap" data-node-id="239:715">
        I will take care of your
      </p>
      <Charts />
    </div>
  );
}

function Frame19411Tablet() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[24px] relative shrink-0" data-node-id="239:408">
      <a className="group block cursor-pointer h-[21px] relative before:absolute before:inset-y-[-12px] before:inset-x-0 shrink-0 w-[71px]" href="https://www.linkedin.com/in/korendovych/" target="_self" data-name="LinkedIn" data-node-id="239:409">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium group-hover:font-['Montserrat:Bold',sans-serif] group-hover:font-bold inset-0 leading-[1.3] text-[#3a63ec] text-[16px] text-left whitespace-nowrap" data-node-id="I239:409;146:7055">
          LinkedIn
        </p>
      </a>
      <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0" data-node-id="239:410">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 14 1" width="14">
                <line id="Line 1" stroke="black" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a className="group block cursor-pointer h-[21px] relative before:absolute before:inset-y-[-12px] before:inset-x-0 shrink-0 w-[71px]" href="https://docs.google.com/document/d/1-ZFUAtMA6MbT8QOgNmAQiJ_vPgP6mVp4craZIbucfi8/edit?usp=sharing" target="_self" data-name="LinkedIn" data-node-id="239:411">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium group-hover:font-['Montserrat:Bold',sans-serif] group-hover:font-bold inset-[0_5.63%_0_0] leading-[1.3] text-[#3a63ec] text-[16px] text-left whitespace-nowrap" data-node-id="I239:411;146:7055">
          Resume
        </p>
      </a>
    </div>
  );
}

function Frame19428Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="244:858">
      <Frame19387Tablet />
      <h1 className="[word-break:break-word] font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#242424] text-[40px] w-[473px]" data-node-id="239:406">
        Dmytro Korendovych
      </h1>
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#242424] text-[18px] w-[677px]" data-node-id="239:407">
        <span className="leading-[1.5]">
          {`Pragmatic UX designer who loves complex systems & AI.`}
          <br aria-hidden />
          {`I simplify workflows and interfaces `}
        </span>
        <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] underline">without disrupting</span>
        <span className="leading-[1.5]">{` what already works.`}</span>
      </p>
      <Frame19424Tablet />
      <Frame19411Tablet />
    </div>
  );
}

function Frame19430Tablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[360px] items-center justify-center min-w-px relative" data-node-id="277:299">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFrame19430} />
      <Circuit />
    </div>
  );
}

function Frame19416Tablet() {
  return (
    <div className="relative shrink-0 w-full" data-node-id="239:402">
      <div className="content-stretch flex gap-[32px] items-start px-[24px] relative size-full">
        <Frame19428Tablet />
        <Frame19430Tablet />
      </div>
    </div>
  );
}

function Frame19425Tablet() {
  return (
    <button type="button" onClick={() => scrollToNode('240:380')} aria-label="Scroll down button" className="bg-white content-stretch cursor-pointer drop-shadow-[0px_2px_2px_#00000026] flex items-center p-[17.6px] relative rounded-[32px] shrink-0 size-[64px]" data-node-id="244:1422">
      <div className="overflow-clip relative shrink-0 size-[28.8px]" data-name="ArrowDown" data-node-id="244:1423">
        <div className="absolute inset-[9.83%_10.05%_9.81%_10.05%]" data-name="Vector" data-node-id="I244:1423;806:7722">
          <svg className="absolute block inset-0 size-full" fill="none" height="23.1437" preserveAspectRatio="none" viewBox="0 0 23.0126 23.1437" width="23.0126">
            <path d="M22.7563 10.0704H20.1527C20.0049 10.0704 19.8634 10.1346 19.7638 10.2471L12.7277 18.3568V0.257143C12.7277 0.115714 12.612 0 12.4706 0H10.542C10.4006 0 10.2849 0.115714 10.2849 0.257143V18.3568L3.2488 10.2471C3.15237 10.1346 3.01095 10.0704 2.85987 10.0704H0.256303C0.0377316 10.0704 -0.081197 10.3307 0.0634459 10.4946L10.7317 22.7893C10.8281 22.9005 10.9473 22.9898 11.0812 23.0509C11.2152 23.1121 11.3607 23.1437 11.5079 23.1437C11.6551 23.1437 11.8006 23.1121 11.9346 23.0509C12.0685 22.9898 12.1877 22.9005 12.2842 22.7893L22.9492 10.4946C23.0938 10.3275 22.9749 10.0704 22.7563 10.0704Z" fill="black" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </button>
  );
}

function Frame19426Tablet() {
  return (
    <div className="content-stretch flex items-center justify-center pt-[24px] relative shrink-0 w-full" data-node-id="244:1421">
      <Frame19425Tablet />
    </div>
  );
}

function Frame19420Tablet() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center py-[32px] relative shrink-0 w-full" data-node-id="239:444">
      <Frame19416Tablet />
      <Frame19426Tablet />
    </div>
  );
}

function Frame19415Tablet() {
  return (
    <div className="content-stretch flex gap-[10px] items-end pt-[24px] relative shrink-0 w-full" data-node-id="248:2153">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="248:2154">
        350%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="248:2155">
        user base scale over 3 years
      </p>
    </div>
  );
}

function Frame19390Tablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative shrink-0 text-[#242424] text-left w-[615px]" data-node-id="248:2150">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="248:2151">
        Data Catalog
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="248:2152">
        Led the end-to-end redesign of a large-scale enterprise data catalog. Collaborated across four product teams to deliver improved governance, access, and registration flows as well as new AI-powered features.
      </p>
      <Frame19415Tablet />
    </div>
  );
}

function Frame19418Tablet() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-1" target="_self" data-node-id="248:2149">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <PicCard3 className="h-[353px] relative rounded-[8px] shrink-0 w-full" />
        <Frame19390Tablet />
      </div>
    </a>
  );
}

function Frame19415Tablet1() {
  return (
    <div className="content-stretch flex gap-[10px] items-end pt-[24px] relative shrink-0 w-full" data-node-id="252:398">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="252:399">
        40%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="252:400">
        reduction in task completion time
      </p>
    </div>
  );
}

function Frame19390Tablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative shrink-0 text-[#242424] text-left w-[615px]" data-node-id="252:395">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="252:396">
        Investment Tool
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="252:397">
        Modernized a legacy financial application by resolving critical usability issues in complex data entry and table management. Created mobile version of the tool.
      </p>
      <Frame19415Tablet1 />
    </div>
  );
}

function Frame19423Tablet() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-2" target="_self" data-node-id="252:393">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <PicCard2 className="h-[353px] relative rounded-[8px] shrink-0 w-full" />
        <Frame19390Tablet1 />
      </div>
    </a>
  );
}

function Frame19415Tablet2() {
  return (
    <div className="content-stretch flex gap-[10px] items-end pt-[24px] relative shrink-0 w-full" data-node-id="252:546">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="252:547">
        100%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="252:548">
        migration from legacy manual systems
      </p>
    </div>
  );
}

function Frame19390Tablet2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative shrink-0 text-[#242424] text-left w-[615px]" data-node-id="252:543">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="252:544">
        Real Estate Platform
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="252:545">
        Designed a real estate platform comprising a public portal and a custom internal CRM for lead management, while also managing a small development team.
      </p>
      <Frame19415Tablet2 />
    </div>
  );
}

function Frame19425Tablet1() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-3" target="_self" data-node-id="252:542">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <PicCard1 className="h-[353px] relative rounded-[8px] shrink-0 w-full" />
        <Frame19390Tablet2 />
      </div>
    </a>
  );
}

function Frame19415Tablet3() {
  return (
    <div className="content-stretch flex gap-[10px] items-end pt-[24px] relative shrink-0 w-full" data-node-id="252:489">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="252:490">
        35%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="252:491">
        reduction in design mock-up turnaround time
      </p>
    </div>
  );
}

function Frame19390Tablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative shrink-0 text-[#242424] text-left w-[615px]" data-node-id="252:486">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="252:487">
        Design System
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="252:488">
        Created a scalable Figma design library for internal web and mobile tools. Developed a comprehensive component architecture using variants, auto-layouts, and internal component interactions.
      </p>
      <Frame19415Tablet3 />
    </div>
  );
}

function Frame19424Tablet1() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-4" target="_self" data-node-id="252:485">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <PicCard className="h-[353px] relative rounded-[8px] shrink-0 w-full" />
        <Frame19390Tablet3 />
      </div>
    </a>
  );
}

function Frame19425Tablet2() {
  return (
    <button type="button" aria-label="Back to introduction" onClick={() => scrollToNode('239:444')} className="bg-white content-stretch cursor-pointer drop-shadow-[0px_2px_2px_#00000026] flex items-center p-[17.6px] relative rounded-[32px] shrink-0 size-[64px]" data-node-id="252:970">
      <div className="flex items-center justify-center relative shrink-0" data-node-id="252:971">
        <div className="-scale-y-100 flex-none">
          <div className="overflow-clip relative size-[28.8px]" data-name="ArrowDown">
            <div className="absolute inset-[9.83%_10.05%_9.81%_10.05%]" data-name="Vector" data-node-id="I252:971;806:7722">
              <svg className="absolute block inset-0 size-full" fill="none" height="23.1437" preserveAspectRatio="none" viewBox="0 0 23.0126 23.1437" width="23.0126">
                <path d="M22.7563 10.0704H20.1527C20.0049 10.0704 19.8634 10.1346 19.7638 10.2471L12.7277 18.3568V0.257143C12.7277 0.115714 12.612 0 12.4706 0H10.542C10.4006 0 10.2849 0.115714 10.2849 0.257143V18.3568L3.2488 10.2471C3.15237 10.1346 3.01095 10.0704 2.85987 10.0704H0.256303C0.0377316 10.0704 -0.081197 10.3307 0.0634459 10.4946L10.7317 22.7893C10.8281 22.9005 10.9473 22.9898 11.0812 23.0509C11.2152 23.1121 11.3607 23.1437 11.5079 23.1437C11.6551 23.1437 11.8006 23.1121 11.9346 23.0509C12.0685 22.9898 12.1877 22.9005 12.2842 22.7893L22.9492 10.4946C23.0938 10.3275 22.9749 10.0704 22.7563 10.0704Z" fill="black" fillOpacity="0.85" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

function Frame19426Tablet1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="252:969">
      <Frame19425Tablet2 />
    </div>
  );
}

function AllCardsTablet() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start py-[32px] relative shrink-0 w-full" data-name="All cards" data-node-id="240:380">
      <Frame19418Tablet />
      <Frame19423Tablet />
      <Frame19425Tablet1 />
      <Frame19424Tablet1 />
      <CrmCardTablet />
      <Frame19426Tablet1 />
    </div>
  );
}

function Frame19421Tablet() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-node-id="239:474">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center max-w-[inherit] px-[32px] relative size-full">
          <Frame19420Tablet />
          <AllCardsTablet />
        </div>
      </div>
    </div>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-col items-center py-[24px] relative size-full" data-breakpoint="true" data-breakpoint-id="node-239_164" data-height="3598" data-name="Tablet" data-node-id="239:164" data-width="800">
      <Frame19421Tablet />
    </div>
  );
}

function Frame19387Desktop() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-node-id="239:369">
      <div className="relative rounded-[70px] shrink-0 size-[120px]" data-node-id="239:370">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[70px]">
          <div className="absolute bg-white inset-0 rounded-[70px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[70px] size-full" src={imgRectangle125} />
        </div>
      </div>
    </div>
  );
}

function Frame19424Desktop() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[286.656px]" data-node-id="239:841">
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#242424] text-[18px] whitespace-nowrap" data-node-id="239:714">
        I will take care of your
      </p>
      <Charts />
    </div>
  );
}

function Frame19411Desktop() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[24px] relative shrink-0" data-node-id="239:374">
      <a className="group block cursor-pointer h-[21px] relative before:absolute before:inset-y-[-12px] before:inset-x-0 shrink-0 w-[71px]" href="https://www.linkedin.com/in/korendovych/" target="_self" data-name="LinkedIn" data-node-id="239:375">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium group-hover:font-['Montserrat:Bold',sans-serif] group-hover:font-bold inset-0 leading-[1.3] text-[#3a63ec] text-[16px] text-left whitespace-nowrap" data-node-id="I239:375;146:7055">
          LinkedIn
        </p>
      </a>
      <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0" data-node-id="239:376">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 14 1" width="14">
                <line id="Line 1" stroke="black" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a className="group block cursor-pointer h-[21px] relative before:absolute before:inset-y-[-12px] before:inset-x-0 shrink-0 w-[71px]" href="https://docs.google.com/document/d/1-ZFUAtMA6MbT8QOgNmAQiJ_vPgP6mVp4craZIbucfi8/edit?usp=sharing" target="_self" data-name="LinkedIn" data-node-id="239:377">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium group-hover:font-['Montserrat:Bold',sans-serif] group-hover:font-bold inset-[0_5.63%_0_0] leading-[1.3] text-[#3a63ec] text-[16px] text-left whitespace-nowrap" data-node-id="I239:377;146:7055">
          Resume
        </p>
      </a>
    </div>
  );
}

function Frame19428Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="244:859">
      <Frame19387Desktop />
      <h1 className="[word-break:break-word] font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#242424] text-[40px] w-[473px]" data-node-id="239:372">
        Dmytro Korendovych
      </h1>
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#242424] text-[0px] w-[677px]" data-node-id="239:373">
        <span className="leading-[1.5] text-[18px]">Pragmatic UX designer who loves complex systems</span>
        <span className="leading-[1.5] text-[18px]">{` & AI.`}</span>
        <span className="leading-[1.5] text-[18px]">
          <br aria-hidden />
          {`I simplify workflows and interfaces `}
        </span>
        <span className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] text-[18px] underline">without disrupting</span>
        <span className="leading-[1.5] text-[18px]">{` what already works.`}</span>
      </p>
      <Frame19424Desktop />
      <Frame19411Desktop />
    </div>
  );
}

function Frame19430Desktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[360px] items-center justify-center min-w-px relative" data-node-id="277:291">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFrame19430} />
      <Circuit />
    </div>
  );
}

function Frame19416Desktop() {
  return (
    <div className="relative shrink-0 w-full" data-node-id="239:368">
      <div className="content-stretch flex gap-[32px] items-start px-[24px] relative size-full">
        <Frame19428Desktop />
        <Frame19430Desktop />
      </div>
    </div>
  );
}

function Frame19425Desktop() {
  return (
    <button type="button" onClick={() => scrollToNode('240:381')} aria-label="Scroll down button" className="bg-white content-stretch cursor-pointer drop-shadow-[0px_2px_2px_#00000026] flex items-center p-[17.6px] relative rounded-[32px] shrink-0 size-[64px]" data-node-id="244:1419">
      <div className="overflow-clip relative shrink-0 size-[28.8px]" data-name="ArrowDown" data-node-id="244:1420">
        <div className="absolute inset-[9.83%_10.05%_9.81%_10.05%]" data-name="Vector" data-node-id="I244:1420;806:7722">
          <svg className="absolute block inset-0 size-full" fill="none" height="23.1437" preserveAspectRatio="none" viewBox="0 0 23.0126 23.1437" width="23.0126">
            <path d="M22.7563 10.0704H20.1527C20.0049 10.0704 19.8634 10.1346 19.7638 10.2471L12.7277 18.3568V0.257143C12.7277 0.115714 12.612 0 12.4706 0H10.542C10.4006 0 10.2849 0.115714 10.2849 0.257143V18.3568L3.2488 10.2471C3.15237 10.1346 3.01095 10.0704 2.85987 10.0704H0.256303C0.0377316 10.0704 -0.081197 10.3307 0.0634459 10.4946L10.7317 22.7893C10.8281 22.9005 10.9473 22.9898 11.0812 23.0509C11.2152 23.1121 11.3607 23.1437 11.5079 23.1437C11.6551 23.1437 11.8006 23.1121 11.9346 23.0509C12.0685 22.9898 12.1877 22.9005 12.2842 22.7893L22.9492 10.4946C23.0938 10.3275 22.9749 10.0704 22.7563 10.0704Z" fill="black" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </button>
  );
}

function Frame19426Desktop() {
  return (
    <div className="content-stretch flex items-center justify-center pt-[24px] relative shrink-0 w-full" data-node-id="244:1418">
      <Frame19425Desktop />
    </div>
  );
}

function Frame19420Desktop() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center py-[64px] relative shrink-0 w-full" data-node-id="239:445">
      <Frame19416Desktop />
      <Frame19426Desktop />
    </div>
  );
}

function Frame19415Desktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-end min-h-px relative w-full" data-node-id="248:2162">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="248:2163">
        350%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="248:2164">
        user base scale over 3 years
      </p>
    </div>
  );
}

function Frame19390Desktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative self-stretch shrink-0 text-[#242424] text-left w-[615px]" data-node-id="248:2159">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="248:2160">
        Data Catalog
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="248:2161">
        Led the end-to-end redesign of a large-scale enterprise data catalog. Collaborated across four product teams to deliver improved governance, access, and registration flows as well as new AI-powered features.
      </p>
      <Frame19415Desktop />
    </div>
  );
}

function Frame19418Desktop() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-1" target="_self" data-node-id="248:2158">
      <div className="content-stretch flex gap-[24px] items-start p-[24px] relative size-full">
        <Frame19390Desktop />
        <PicCard3 className="flex-[1_0_0] h-[353px] min-w-px relative rounded-[8px]" />
      </div>
    </a>
  );
}

function Frame19415Desktop1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-end min-h-px relative w-full" data-node-id="252:389">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="252:390">
        40%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="252:391">
        reduction in task completion time
      </p>
    </div>
  );
}

function Frame19390Desktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative self-stretch shrink-0 text-[#242424] text-left w-[615px]" data-node-id="252:386">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="252:387">
        Investment Tool
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="252:388">
        Modernized a legacy financial application by resolving critical usability issues in complex data entry and table management. Created mobile version of the tool.
      </p>
      <Frame19415Desktop1 />
    </div>
  );
}

function Frame19423Desktop() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-2" target="_self" data-node-id="252:385">
      <div className="content-stretch flex gap-[24px] items-start p-[24px] relative size-full">
        <Frame19390Desktop1 />
        <PicCard2 className="flex-[1_0_0] h-[353px] min-w-px relative rounded-[8px]" />
      </div>
    </a>
  );
}

function Frame19415Desktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-end min-h-px relative w-full" data-node-id="252:538">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="252:539">
        100%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="252:540">
        migration from legacy manual systems
      </p>
    </div>
  );
}

function Frame19390Desktop2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative self-stretch shrink-0 text-[#242424] text-left w-[615px]" data-node-id="252:535">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="252:536">
        Real Estate Platform
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="252:537">
        Designed a real estate platform comprising a public portal and a custom internal CRM for lead management, while also managing a small development team.
      </p>
      <Frame19415Desktop2 />
    </div>
  );
}

function Frame19425Desktop1() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-3" target="_self" data-node-id="252:534">
      <div className="content-stretch flex gap-[24px] items-start p-[24px] relative size-full">
        <Frame19390Desktop2 />
        <PicCard1 className="flex-[1_0_0] h-[353px] min-w-px relative rounded-[8px]" />
      </div>
    </a>
  );
}

function Frame19415Desktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-end min-h-px relative w-full" data-node-id="252:481">
      <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] whitespace-nowrap" data-node-id="252:482">
        35%
      </p>
      <p className="flex-[1_0_0] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] min-w-px relative text-[18px]" data-node-id="252:483">
        reduction in design mock-up turnaround time
      </p>
    </div>
  );
}

function Frame19390Desktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start pr-[40px] relative self-stretch shrink-0 text-[#242424] text-left w-[615px]" data-node-id="252:478">
      <h2 className="font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[36px] w-full" data-node-id="252:479">
        Design System
      </h2>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[18px] w-full" data-node-id="252:480">
        Created a scalable Figma design library for internal web and mobile tools. Developed a comprehensive component architecture using variants, auto-layouts, and internal component interactions.
      </p>
      <Frame19415Desktop3 />
    </div>
  );
}

function Frame19424Desktop1() {
  return (
    <a data-case-card="true" className="group bg-white cursor-pointer drop-shadow-[0px_2px_2px_#00000026] relative rounded-[8px] shrink-0 w-full [@media(hover:hover)_and_(pointer:fine)]:cursor-none" href="/case-4" target="_self" data-node-id="252:477">
      <div className="content-stretch flex gap-[24px] items-start p-[24px] relative size-full">
        <Frame19390Desktop3 />
        <PicCard className="flex-[1_0_0] h-[353px] min-w-px relative rounded-[8px]" />
      </div>
    </a>
  );
}

function Frame19425Desktop2() {
  return (
    <button type="button" aria-label="Back to introduction" onClick={() => scrollToNode('239:445')} className="bg-white content-stretch cursor-pointer drop-shadow-[0px_2px_2px_#00000026] flex items-center p-[17.6px] relative rounded-[32px] shrink-0 size-[64px]" data-node-id="252:967">
      <div className="flex items-center justify-center relative shrink-0" data-node-id="252:968">
        <div className="-scale-y-100 flex-none">
          <div className="overflow-clip relative size-[28.8px]" data-name="ArrowDown">
            <div className="absolute inset-[9.83%_10.05%_9.81%_10.05%]" data-name="Vector" data-node-id="I252:968;806:7722">
              <svg className="absolute block inset-0 size-full" fill="none" height="23.1437" preserveAspectRatio="none" viewBox="0 0 23.0126 23.1437" width="23.0126">
                <path d="M22.7563 10.0704H20.1527C20.0049 10.0704 19.8634 10.1346 19.7638 10.2471L12.7277 18.3568V0.257143C12.7277 0.115714 12.612 0 12.4706 0H10.542C10.4006 0 10.2849 0.115714 10.2849 0.257143V18.3568L3.2488 10.2471C3.15237 10.1346 3.01095 10.0704 2.85987 10.0704H0.256303C0.0377316 10.0704 -0.081197 10.3307 0.0634459 10.4946L10.7317 22.7893C10.8281 22.9005 10.9473 22.9898 11.0812 23.0509C11.2152 23.1121 11.3607 23.1437 11.5079 23.1437C11.6551 23.1437 11.8006 23.1121 11.9346 23.0509C12.0685 22.9898 12.1877 22.9005 12.2842 22.7893L22.9492 10.4946C23.0938 10.3275 22.9749 10.0704 22.7563 10.0704Z" fill="black" fillOpacity="0.85" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

function Frame19426Desktop1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="252:966">
      <Frame19425Desktop2 />
    </div>
  );
}

function AllCardsDesktop() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start py-[64px] relative shrink-0 w-full" data-name="All cards" data-node-id="240:381">
      <Frame19418Desktop />
      <Frame19423Desktop />
      <Frame19425Desktop1 />
      <Frame19424Desktop1 />
      <CrmCardDesktop />
      <Frame19426Desktop1 />
    </div>
  );
}

function Frame19421Desktop() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-node-id="239:475">
      <div className="flex flex-col items-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center max-w-[inherit] px-[32px] relative size-full">
          <Frame19420Desktop />
          <AllCardsDesktop />
        </div>
      </div>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex flex-col items-center py-[24px] relative size-full" data-breakpoint="true" data-breakpoint-id="node-239_147" data-height="2676" data-name="Desktop" data-node-id="239:147" data-width="1280">
      <Frame19421Desktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  return (
    <>
      {width < 800 ? <MobileMobile /> : width < 1280 ? <TabletTablet /> : <DesktopDesktop />}
      <CardCursor />
    </>
  );
}

export default Desktop;