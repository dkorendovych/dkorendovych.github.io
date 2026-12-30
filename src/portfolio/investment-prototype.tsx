// Adapted from the Figma Sites archive (291:218).
import { SiteVideo } from './interactions';
import { useActiveBreakpoint } from "./breakpoint";

function WrapperMobile() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I291:442;154:985">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="wrapper">
          <path d="M10.1113 1.10434C10.1926 1.04036 10.3125 1.09831 10.3125 1.20297V2.41098C10.3124 2.48732 10.2769 2.56044 10.2178 2.60727L4.59278 6.99985L10.2178 11.3905C10.2771 11.4374 10.3125 11.5112 10.3125 11.5877V12.7948C10.3125 12.8995 10.1941 12.9575 10.1113 12.8934L3.06739 7.39243C3.00754 7.34588 2.9591 7.28572 2.92579 7.21762C2.89253 7.14956 2.875 7.07462 2.875 6.99887C2.87502 6.9231 2.89249 6.84819 2.92579 6.78012C2.95905 6.71212 3.00766 6.6528 3.06739 6.60629L10.1113 1.10434Z" fill="white" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperMobile() {
  return (
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I291:442;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperMobile />
      </div>
    </div>
  );
}

function ButtonMobile() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[10px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[10px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="291:442">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperMobile />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I291:442;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Image53Mobile() {
  return <div className="h-[626px] max-h-[11555.0361328125px] max-w-[11110px] relative shrink-0 w-full" data-name="image 53" data-node-id="291:409"><SiteVideo src="/portfolio-video/dc2daaa995d4ecbeaf97d0d998c39111825ef7a0.mp4" poster="/portfolio-media/97-122002.webp" label="Mobile investment proposal tool" crop={[0.35492607951164246, 0.0736948698759079, 0.2901478707790375, 0.861072838306427]} /></div>;
}

function MobileMobile() {
  return (
    <div className="bg-[#888] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-291_331" data-height="626" data-name="Mobile" data-node-id="291:331" data-width="375">
      <ButtonMobile />
      <Image53Mobile />
    </div>
  );
}

function WrapperCaseDesignSystem() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I291:330;154:985">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="wrapper">
          <path d="M10.1113 1.10434C10.1926 1.04036 10.3125 1.09831 10.3125 1.20297V2.41098C10.3124 2.48732 10.2769 2.56044 10.2178 2.60727L4.59278 6.99985L10.2178 11.3905C10.2771 11.4374 10.3125 11.5112 10.3125 11.5877V12.7948C10.3125 12.8995 10.1941 12.9575 10.1113 12.8934L3.06739 7.39243C3.00754 7.34588 2.9591 7.28572 2.92579 7.21762C2.89253 7.14956 2.875 7.07462 2.875 6.99887C2.87502 6.9231 2.89249 6.84819 2.92579 6.78012C2.95905 6.71212 3.00766 6.6528 3.06739 6.60629L10.1113 1.10434Z" fill="white" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperCaseDesignSystem() {
  return (
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I291:330;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperCaseDesignSystem />
      </div>
    </div>
  );
}

function ButtonCaseDesignSystem() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[20px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[20px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="291:330">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperCaseDesignSystem />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I291:330;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Image53CaseDesignSystem() {
  return <div className="h-[700px] max-h-dvh max-w-[11110px] relative shrink-0 w-full" data-name="image 53" data-node-id="291:297"><SiteVideo src="/portfolio-video/dc2daaa995d4ecbeaf97d0d998c39111825ef7a0.mp4" poster="/portfolio-media/97-121996.webp" label="Mobile investment proposal tool" crop={[0.05720730498433113, 0.04071424901485443, 0.885585367679596, 0.9151049256324768]} /></div>;
}

function CaseDesignSystemCaseDesignSystem() {
  return (
    <div className="bg-[#888] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-291_219" data-height="700" data-name="Case Design System" data-node-id="291:219" data-width="1280">
      <ButtonCaseDesignSystem />
      <Image53CaseDesignSystem />
    </div>
  );
}

function CaseDesignSystem() {
  const { width } = useActiveBreakpoint();
  if (width < 1280) {
    return <MobileMobile />;
  }
  return <CaseDesignSystemCaseDesignSystem />;
}

export default CaseDesignSystem;