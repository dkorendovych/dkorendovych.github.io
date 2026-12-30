// Adapted from the Figma Sites archive (290:331).
import { SiteVideo } from './interactions';
import { useActiveBreakpoint } from "./breakpoint";

function WrapperMobile() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I290:772;154:985">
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
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I290:772;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperMobile />
      </div>
    </div>
  );
}

function ButtonMobile() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[10px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[10px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="290:772">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperMobile />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I290:772;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Frame3Mobile() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-node-id="290:733">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="PlayCircle" data-node-id="290:734">
        <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
          <g id="Union">
            <path clipRule="evenodd" d="M7.21761 4.42118L13.1661 8.74037C13.2071 8.76997 13.2406 8.8089 13.2636 8.85395C13.2867 8.89901 13.2987 8.9489 13.2987 8.99953C13.2987 9.05014 13.2867 9.10004 13.2636 9.1451C13.2406 9.19015 13.2071 9.22908 13.1661 9.25868L7.21761 13.5779C7.00668 13.7306 6.70935 13.5819 6.70935 13.3187V4.68033C6.70907 4.62118 6.72522 4.56311 6.756 4.51259C6.78678 4.46208 6.83098 4.4211 6.88368 4.39423C6.93638 4.36736 6.9955 4.35565 7.05446 4.36041C7.11342 4.36517 7.16991 4.3862 7.21761 4.42118ZM7.99105 6.56671V11.4323L11.3399 8.99953L7.99105 6.56671Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
            <path clipRule="evenodd" d="M0 9C0 4.02991 4.02991 0 9 0C13.9701 0 18 4.02991 18 9C18 13.9701 13.9701 18 9 18C4.02991 18 0 13.9701 0 9ZM1.52679 9C1.52679 13.1263 4.87366 16.4732 9 16.4732C13.1263 16.4732 16.4732 13.1263 16.4732 9C16.4732 4.87366 13.1263 1.52679 9 1.52679C4.87366 1.52679 1.52679 4.87366 1.52679 9Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame19412Mobile() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="290:731">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.02em] whitespace-nowrap" data-node-id="290:732">
        <h4 className="block leading-[1.2]">Figma Make Prototype</h4>
      </div>
      <Frame3Mobile />
    </div>
  );
}

function TextMobile() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text" data-node-id="290:737">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#00000099] text-[14px] tracking-[-0.01em] w-full" data-node-id="290:738">
        <p className="leading-[1.45]">I built this prototype in Figma Make to test a feature that lets users review AI-generated table field values.</p>
      </div>
    </div>
  );
}

function ContentMobile() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="290:736">
      <TextMobile />
    </div>
  );
}

function Feature33Mobile() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 33" data-node-id="290:730">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[80px] pt-[60px] px-[16px] relative size-full">
        <Frame19412Mobile />
        <div className="aspect-[343/158] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-name="Image" data-node-id="290:735"><SiteVideo src="/portfolio-video/17fda47ed2e9b89668299ba1d0ea27f0fd8b77b8.mp4" poster="/portfolio-media/290-735.webp" label="Data Catalog prototype preview" crop={[0, 0.12826724350452423, 1, 0.8189181089401245]} /></div>
        <ContentMobile />
      </div>
    </section>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#ececec] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-290_626" data-height="409" data-name="Mobile" data-node-id="290:626" data-width="375">
      <ButtonMobile />
      <Feature33Mobile />
    </div>
  );
}

function Frame3Tablet() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-node-id="290:586">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="PlayCircle" data-node-id="290:587">
        <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
          <g id="Union">
            <path clipRule="evenodd" d="M7.21761 4.42118L13.1661 8.74037C13.2071 8.76997 13.2406 8.8089 13.2636 8.85395C13.2867 8.89901 13.2987 8.9489 13.2987 8.99953C13.2987 9.05014 13.2867 9.10004 13.2636 9.1451C13.2406 9.19015 13.2071 9.22908 13.1661 9.25868L7.21761 13.5779C7.00668 13.7306 6.70935 13.5819 6.70935 13.3187V4.68033C6.70907 4.62118 6.72522 4.56311 6.756 4.51259C6.78678 4.46208 6.83098 4.4211 6.88368 4.39423C6.93638 4.36736 6.9955 4.35565 7.05446 4.36041C7.11342 4.36517 7.16991 4.3862 7.21761 4.42118ZM7.99105 6.56671V11.4323L11.3399 8.99953L7.99105 6.56671Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
            <path clipRule="evenodd" d="M0 9C0 4.02991 4.02991 0 9 0C13.9701 0 18 4.02991 18 9C18 13.9701 13.9701 18 9 18C4.02991 18 0 13.9701 0 9ZM1.52679 9C1.52679 13.1263 4.87366 16.4732 9 16.4732C13.1263 16.4732 16.4732 13.1263 16.4732 9C16.4732 4.87366 13.1263 1.52679 9 1.52679C4.87366 1.52679 1.52679 4.87366 1.52679 9Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame19412Tablet() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="290:584">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.02em] whitespace-nowrap" data-node-id="290:585">
        <h4 className="block leading-[1.2]">Figma Make Prototype</h4>
      </div>
      <Frame3Tablet />
    </div>
  );
}

function TextTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text" data-node-id="290:590">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#00000099] text-[14px] tracking-[-0.01em] w-full" data-node-id="290:591">
        <p className="leading-[1.45]">I built this prototype in Figma Make to test a feature that lets users review AI-generated table field values.</p>
      </div>
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="290:589">
      <TextTablet />
    </div>
  );
}

function Feature33Tablet() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 33" data-node-id="290:583">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[80px] pt-[60px] px-[32px] relative size-full">
        <Frame19412Tablet />
        <div className="aspect-[736/340] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-name="Image" data-node-id="290:588"><SiteVideo src="/portfolio-video/17fda47ed2e9b89668299ba1d0ea27f0fd8b77b8.mp4" poster="/portfolio-media/290-588.webp" label="Data Catalog prototype preview" crop={[0, 0.12346439063549042, 1, 0.8212560415267944]} /></div>
        <ContentTablet />
      </div>
    </section>
  );
}

function WrapperTablet() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I290:625;154:985">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="wrapper">
          <path d="M10.1113 1.10434C10.1926 1.04036 10.3125 1.09831 10.3125 1.20297V2.41098C10.3124 2.48732 10.2769 2.56044 10.2178 2.60727L4.59278 6.99985L10.2178 11.3905C10.2771 11.4374 10.3125 11.5112 10.3125 11.5877V12.7948C10.3125 12.8995 10.1941 12.9575 10.1113 12.8934L3.06739 7.39243C3.00754 7.34588 2.9591 7.28572 2.92579 7.21762C2.89253 7.14956 2.875 7.07462 2.875 6.99887C2.87502 6.9231 2.89249 6.84819 2.92579 6.78012C2.95905 6.71212 3.00766 6.6528 3.06739 6.60629L10.1113 1.10434Z" fill="white" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperTablet() {
  return (
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I290:625;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperTablet />
      </div>
    </div>
  );
}

function ButtonTablet() {
  return (
    <a className="absolute bg-black flex items-center cursor-pointer left-[10px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[10px]" href="/" target="_self" data-name="Button" data-node-id="290:625">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperTablet />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I290:625;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#ececec] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-290_479" data-height="551" data-name="Tablet" data-node-id="290:479" data-width="800">
      <Feature33Tablet />
      <ButtonTablet />
    </div>
  );
}

function WrapperDesktop() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I290:478;154:985">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="wrapper">
          <path d="M10.1113 1.10434C10.1926 1.04036 10.3125 1.09831 10.3125 1.20297V2.41098C10.3124 2.48732 10.2769 2.56044 10.2178 2.60727L4.59278 6.99985L10.2178 11.3905C10.2771 11.4374 10.3125 11.5112 10.3125 11.5877V12.7948C10.3125 12.8995 10.1941 12.9575 10.1113 12.8934L3.06739 7.39243C3.00754 7.34588 2.9591 7.28572 2.92579 7.21762C2.89253 7.14956 2.875 7.07462 2.875 6.99887C2.87502 6.9231 2.89249 6.84819 2.92579 6.78012C2.95905 6.71212 3.00766 6.6528 3.06739 6.60629L10.1113 1.10434Z" fill="white" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperDesktop() {
  return (
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I290:478;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperDesktop />
      </div>
    </div>
  );
}

function ButtonDesktop() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[20px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[20px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="290:478">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperDesktop />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I290:478;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Frame3Desktop() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-node-id="290:439">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="PlayCircle" data-node-id="290:440">
        <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
          <g id="Union">
            <path clipRule="evenodd" d="M7.21761 4.42118L13.1661 8.74037C13.2071 8.76997 13.2406 8.8089 13.2636 8.85395C13.2867 8.89901 13.2987 8.9489 13.2987 8.99953C13.2987 9.05014 13.2867 9.10004 13.2636 9.1451C13.2406 9.19015 13.2071 9.22908 13.1661 9.25868L7.21761 13.5779C7.00668 13.7306 6.70935 13.5819 6.70935 13.3187V4.68033C6.70907 4.62118 6.72522 4.56311 6.756 4.51259C6.78678 4.46208 6.83098 4.4211 6.88368 4.39423C6.93638 4.36736 6.9955 4.35565 7.05446 4.36041C7.11342 4.36517 7.16991 4.3862 7.21761 4.42118ZM7.99105 6.56671V11.4323L11.3399 8.99953L7.99105 6.56671Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
            <path clipRule="evenodd" d="M0 9C0 4.02991 4.02991 0 9 0C13.9701 0 18 4.02991 18 9C18 13.9701 13.9701 18 9 18C4.02991 18 0 13.9701 0 9ZM1.52679 9C1.52679 13.1263 4.87366 16.4732 9 16.4732C13.1263 16.4732 16.4732 13.1263 16.4732 9C16.4732 4.87366 13.1263 1.52679 9 1.52679C4.87366 1.52679 1.52679 4.87366 1.52679 9Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame19412Desktop() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="290:437">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.02em] whitespace-nowrap" data-node-id="290:438">
        <h4 className="block leading-[1.2]">Figma Make Prototype</h4>
      </div>
      <Frame3Desktop />
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text" data-node-id="290:443">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#00000099] text-[14px] tracking-[-0.01em] whitespace-nowrap" data-node-id="290:444">
        <p className="leading-[1.45]">I built this prototype in Figma Make to test a feature that lets users review AI-generated table field values.</p>
      </div>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="290:442">
      <TextDesktop />
    </div>
  );
}

function Feature33Desktop() {
  return (
    <section className="bg-[#f7f7f7] content-stretch flex flex-col gap-[16px] items-start justify-center pb-[120px] pt-[60px] px-[64px] relative shrink-0 w-[1280px]" data-name="Feature 33" data-node-id="290:436">
      <Frame19412Desktop />
      <div className="aspect-[1152/531] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-name="Image" data-node-id="290:441"><SiteVideo src="/portfolio-video/17fda47ed2e9b89668299ba1d0ea27f0fd8b77b8.mp4" poster="/portfolio-media/290-441.webp" label="Data Catalog prototype preview" crop={[0, 0.12803497910499573, 1, 0.819444477558136]} /></div>
      <ContentDesktop />
    </section>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#ececec] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-290_332" data-height="782" data-name="Desktop" data-node-id="290:332" data-width="1280">
      <ButtonDesktop />
      <Feature33Desktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  if (width < 800) {
    return <MobileMobile />;
  }
  if (width < 1280) {
    return <TabletTablet />;
  }
  return <DesktopDesktop />;
}

export default Desktop;