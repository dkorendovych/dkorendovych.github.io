// Adapted from the Figma Sites archive (3:680).
import { SiteVideo, Metric } from './interactions';
import { useActiveBreakpoint } from "./breakpoint";
const imgRectangle1 = "/assets/371ec2f49e62976bde448066fae157e7eebab938.png";
const imgImage = "/assets/93676db344e5c8f81194f299a42ae20a49c4df08.png";
const imgImage85 = "/assets/db15cd0e9908b5c3fefdc68e0a12d100ddf30bbc.png";
const imgImage1 = "/assets/ed3d4cdf63c4fa18f6c7ab7d918559d7c22f9bce.png";
const imgImage2 = "/assets/3177acad4ca28995d083125e14c172b34b8834db.png";
const imgImage3 = "/assets/47598c2b7cae704d8143d0b05ab45b545f9127c5.png";
const imgImage4 = "/assets/b9270546d71a7aa724d2773469bb481005ce6afb.png";
const imgImage5 = "/assets/ba67b50ddb7ecc981c7eecf13c9d067a3af38522.png";
const imgImage6 = "/assets/bc81ede7aa4cef0818ab68805ee9efbfd6ada443.png";
const imgImage10 = "/assets/e9c32cfe37e94700bc4bceb73d2b7f58e7ad4ae5.png";
const imgImage7 = "/assets/1cff8f8ee1c5df902a23a35ba71a5c3ae07fead8.png";
const imgImage8 = "/assets/73f5108b8a0964852619fca82e9ffe6dd98c1df9.png";
const imgImage9 = "/assets/b281a3e521e6fbaf04e43726298ab1ee7864aaf5.png";
const imgImage11 = "/assets/0227a1973eeb079d97c9a2769eebb277ba650378.png";
const imgImage12 = "/assets/732231d74a97d11757d1d25dd9314ca6ee493af0.png";

function WrapperMobile() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I152:4122;154:985">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="wrapper">
          <path d="M10.1113 1.10487C10.1925 1.04088 10.3122 1.09808 10.3125 1.20253V2.41053C10.3125 2.48708 10.2771 2.56092 10.2178 2.6078L4.59278 6.9994L10.2178 11.39C10.2772 11.4369 10.3125 11.5107 10.3125 11.5873V12.7953C10.3123 12.8998 10.1941 12.9577 10.1113 12.8939L3.06739 7.39198C3.00767 7.34551 2.95907 7.2861 2.92579 7.21815C2.89253 7.15017 2.87507 7.07508 2.875 6.9994C2.875 6.92373 2.8926 6.84865 2.92579 6.78065C2.95909 6.71256 3.00755 6.65238 3.06739 6.60585L10.1113 1.10487Z" fill="white" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperMobile() {
  return (
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I152:4122;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperMobile />
      </div>
    </div>
  );
}

function ButtonMobile() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[10px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[10px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="152:4122">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperMobile />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I152:4122;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

const catalogHero = {
  mobile: { heroId: '83:283', imageId: '83:284', layout: 'px-4 py-20', frame: 'aspect-[800/413]', crop: 'h-[161.52%] left-[0.04%] top-[0.04%] w-[133.45%]' },
  tablet: { heroId: '174:7977', imageId: '174:7978', layout: 'px-8 py-20', frame: 'aspect-[800/413]', crop: 'h-[161.52%] left-[0.04%] top-[0.04%] w-[133.45%]' },
  desktop: { heroId: '83:281', imageId: '83:282', layout: 'h-[800px] items-end', frame: 'h-[661px] max-w-[1280px]', crop: 'h-[121.03%] left-0 top-[0.38%] w-full' },
}

function CatalogHero({ variant }: { variant: keyof typeof catalogHero }) {
  const { heroId, imageId, layout, frame, crop } = catalogHero[variant]
  return (
    <section className={`relative flex w-full shrink-0 justify-center ${layout}`} data-name="Hero 11" data-node-id={heroId}>
      <SiteVideo src="/portfolio-video/4d146370c21ad7d62bdf243715186c307eef0739.mp4" poster="/portfolio-media/catalog-hero-background.webp" label="" />
      <div className={`pointer-events-none relative w-full shadow-[0px_4px_4px_0px_#00000040,0px_4px_4px_0px_#00000040] ${frame}`} data-node-id={imageId}>
        <div className="absolute inset-0 overflow-hidden">
          <img alt="Data Catalog interface" className={`absolute max-w-none ${crop}`} src={imgRectangle1} />
        </div>
        <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0px_-4px_16px_0px_#5379f626]" />
      </div>
    </section>
  );
}

function Hero11Mobile() {
  return <CatalogHero variant="mobile" />;
}

function Frame10Mobile() {
  return (
    <div className="h-[120px] relative shrink-0 w-full" data-node-id="81:147">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center justify-center leading-[0] px-[32px] py-[8px] relative size-full text-black text-center">
          <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] tracking-[0.02em] w-full" data-node-id="81:148">
            <h1 className="block leading-[1.1]">DATA CATALOG</h1>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[0px] tracking-[-0.005em] w-full" data-node-id="81:149">
            <p className="text-[16px]">
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">Discover</span>
              <span className="leading-[1.4]">{`, `}</span>
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">access</span>
              <span className="leading-[1.4]">{`, and `}</span>
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">govern</span>
              <span className="leading-[1.4]">{` your data with ease!`}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextMobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="81:91">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="81:92">
        <h4 className="block leading-[1.2]">Intro</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="81:93">
        <p className="leading-[1.45]">A data catalog is the vital source of truth.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="81:94">
        <p className="leading-[1.45] mb-0">A data catalog brings all of an organization’s data assets together in one place. For companies like UnitedHealthcare, serving millions of users, having this kind of tool isn’t optional—it’s essential.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">Because the healthcare industry handles highly sensitive data, strong governance was a key focus of our catalog.</p>
      </div>
    </div>
  );
}

function ContentMobile() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="81:88">
      <TextMobile />
    </div>
  );
}

function Frame9Mobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="81:87">
      <div aria-hidden className="h-[192px] relative shrink-0 w-[262px]" role="presentation" data-name="Image" data-node-id="81:95">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage} />
      </div>
      <ContentMobile />
    </div>
  );
}

function TextMobile1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="224:207">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#000000bf] text-[18px] w-full" data-node-id="224:208">
        <p className="leading-[1.45]">Complex team structure</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full whitespace-pre-wrap" data-node-id="224:209">
        <p className="leading-[1.45] mb-0">As a senior UX designer, I handled all design needs in close partnership with four teams, each responsible for different parts of the catalog.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">This required frequent parallel work across multiple features owned by different product owners.</p>
      </div>
    </div>
  );
}

function ContentMobile1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="224:206">
      <TextMobile1 />
    </div>
  );
}

function Frame12Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pt-[24px] relative shrink-0 w-full" data-node-id="224:205">
      <ContentMobile1 />
      <div className="aspect-[2064/652] relative shrink-0 w-full" data-name="image 85" data-node-id="224:240">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage85} />
      </div>
    </div>
  );
}

function Feature30Mobile() {
  return (
    <section className="bg-white drop-shadow-[0px_4px_2px_#00000040] relative shrink-0 w-full" data-name="Feature 30" data-node-id="81:29">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[16px] py-[80px] relative size-full">
          <Frame10Mobile />
          <Frame9Mobile />
          <Frame12Mobile />
        </div>
      </div>
    </section>
  );
}

function Feature20Mobile() {
  return (
    <section className="bg-[#e2eaff] relative shrink-0 w-full" data-name="Feature 20" data-node-id="35:223">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[80px] relative size-full">
          <div aria-hidden className="aspect-[343/246] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" role="presentation" data-name="Image" data-node-id="35:231">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frame19419Mobile() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="222:199">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="221:193">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I221:193;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={200} />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="221:195">
        Hours
      </p>
    </div>
  );
}

function ContentMobile3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start justify-center min-w-px relative" data-name="content" data-node-id="221:191">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]" data-node-id="221:192">
        Saved approximately 200+ hours of development time per quarter.
      </p>
      <Frame19419Mobile />
    </div>
  );
}

function AlertMobile() {
  return (
    <div className="bg-[#3a63ec] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="221:190">
      <div className="content-stretch flex items-start px-[16px] py-[12px] relative size-full">
        <ContentMobile3 />
      </div>
    </div>
  );
}

function TextMobile2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="25:1739">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="25:1740">
        <h4 className="block leading-[1.2]">Design System</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="25:1741">
        <p className="leading-[1.45]">A solid design system is 50% of success.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="25:1742">
        <p className="leading-[1.45] mb-0">{`Initially, I was expected to use our in-house corporate design system (A). But the catalog was already built on a platform using a different design system (B). I realized that using system A would require developers to spend extra time adjusting components and could create inconsistencies, since the catalog is large and changes are made gradually in specific sections. `}</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45] mb-0">{`I recognized this as a significant issue, so I convinced our Director of Design to make an exception and allow me to use design system B. Of course, I customized it to align with our company’s branding. `}</p>
        <p className="leading-[1.45]">​</p>
      </div>
      <AlertMobile />
    </div>
  );
}

function ContentMobile2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="25:1736">
      <TextMobile2 />
    </div>
  );
}

function Feature5Mobile() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 5" data-node-id="9:1176">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[64px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile2 />
          <div aria-hidden className="aspect-[343/160] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="9:1181">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage2} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextMobile3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="53:218">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[219px]" data-node-id="53:219">
        <h4 className="block leading-[1.2]">{`Product & Subscription`}</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="53:220">
        <p className="leading-[1.45]">Users prefer experiences that feel familiar.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="53:221">
        <p className="leading-[1.45] mb-0 whitespace-pre-wrap">To make the experience intuitive, we introduced two concepts users could easily relate to:</p>
        <p className="leading-[1.45] mb-0 whitespace-pre-wrap">​</p>
        <ul className="leading-[1.45] list-disc mb-0">
          <li className="mb-0 ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Data Product</span>
            {` – A ready-to-use collection of data designed for common business and analytics needs.`}
          </li>
          <li className="ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Subscription</span>
            <span>
              {` – A straightforward way to get time-limited access to those products.`}
              <br aria-hidden />
              <br aria-hidden />
            </span>
          </li>
        </ul>
        <p className="leading-[1.45] whitespace-pre-wrap">This approach replaced the overwhelming task of browsing countless datasets with a simple, familiar flow: choose a product and subscribe.</p>
      </div>
    </div>
  );
}

function ContentMobile4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="53:215">
      <TextMobile3 />
    </div>
  );
}

function Feature23Mobile() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 23" data-node-id="53:214">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile4 />
          <div aria-hidden className="aspect-[343/140] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="53:222">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage3} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextMobile4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="25:1521">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="25:1522">
        <h4 className="block leading-[1.2]">Forms</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="25:1523">
        <p className="leading-[1.45]">Data-heavy forms need more space.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="25:1524">
        <p className="leading-[1.45]">Handling multiple forms was a major part of this project. To streamline design and development, I crafted a scalable form template that accommodated our complex use cases.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="25:1525">
        <ul className="leading-[1.45] list-disc">
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Step navigation in left panel</span>
            {` – Placed on the left side to allow plenty of room for multiple steps, unlike a top header with limited horizontal space.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Clear main area</span>
            {` – The main content area occupies the rest of the screen. I intentionally removed extra sections and decorations to maximize space for various inputs and even tables.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Accessible actions</span>
            {` – Exit and Save buttons are always visible in the header for quick access.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Instructions</span>
            {` – A dedicated link provides detailed instructions and related documents for user guidance.`}
          </li>
          <li className="ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Summary page</span>
            {` – Displays all entered information in a table format, making it easy to review before submission.`}
          </li>
        </ul>
      </div>
    </div>
  );
}

function ContentMobile5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="25:1518">
      <TextMobile4 />
    </div>
  );
}

function Feature9Mobile() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 9" data-node-id="17:487">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile5 />
          <div aria-hidden className="aspect-[343/264] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" role="presentation" data-name="Image" data-node-id="17:493">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frame19419Mobile1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="222:23853">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="222:23854">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I222:23854;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={48} />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="222:23856">
        Hours
      </p>
    </div>
  );
}

function ContentMobile8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start justify-center min-w-px relative" data-name="content" data-node-id="222:23851">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]" data-node-id="222:23852">
        Reduced the approval time from 2+ weeks to under 48 hours
      </p>
      <Frame19419Mobile1 />
    </div>
  );
}

function AlertMobile1() {
  return (
    <div className="bg-[#3a63ec] max-w-[1000px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="222:23850">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentMobile8 />
      </div>
    </div>
  );
}

function TextMobile5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="72:342">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="72:343">
        <h4 className="block leading-[1.2]">Governance</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="72:344">
        <p className="leading-[1.45]">Governance keeps data trustworthy and compliant.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="72:345">
        <p className="leading-[1.45] mb-0">
          Dealing with sensitive data requires a strong governance process. We introduced several approval workflows to validate data before it enters the catalog and to manage access permissions for different user roles.
          <br aria-hidden />
          <br aria-hidden />
          On the Approval page, I wanted to give users a simple way to understand the full approval picture. I organized all teams into a single expandable table, where each team appears as a collapsible row. This lets users see the overall status at a glance and expand individual rows to dive into details only when they need them.
        </p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">We also added a dedicated dashboard to surface the most important items and give users a quick snapshot of basic stats.</p>
      </div>
      <AlertMobile1 />
    </div>
  );
}

function ContentMobile7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="72:339">
      <TextMobile5 />
    </div>
  );
}

function ContentMobile6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[343px]" data-name="Content" data-node-id="72:338">
      <ContentMobile7 />
    </div>
  );
}

function Feature29Mobile() {
  return (
    <section className="bg-[#e2eaff] relative shrink-0 w-full" data-name="Feature 29" data-node-id="72:336">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center pb-[20px] pt-[80px] px-[16px] relative size-full">
          <ContentMobile6 />
          <div aria-hidden className="aspect-[343/270] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="72:337">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage5} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature24Mobile() {
  return (
    <section className="bg-[#e2eaff] relative shrink-0 w-full" data-name="Feature 24" data-node-id="54:296">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[20px] px-[16px] relative size-full">
          <div aria-hidden className="aspect-[343/199] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" role="presentation" data-name="Image" data-node-id="54:297">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage6} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextMobile6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="25:1775">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="25:1776">
        <h4 className="block leading-[1.2]">AI Feature: Chat</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="72:492">
        <p className="leading-[1.45]">LLMs are everywhere.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="25:1778">
        <p className="leading-[1.45] mb-0">A conversational assistant that helps users find specific data and explains workflows. Users can also open the chat from a selected data product to ask product-specific questions.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">After exploring different options, I recommended using a drawer because it allows users to open the chat on any catalog page without losing context.</p>
      </div>
    </div>
  );
}

function ContentMobile9() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="25:1772">
      <TextMobile6 />
    </div>
  );
}

function Frame5Mobile() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex items-center justify-center py-[16px] relative shrink-0 w-full" data-node-id="63:36">
      <div className="h-[750px] relative shrink-0 w-[333.203px]" data-name="image 10" data-node-id="63:35">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} />
      </div>
    </div>
  );
}

function Feature14Mobile() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 14" data-node-id="25:1771">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile9 />
          <Frame5Mobile />
        </div>
      </div>
    </section>
  );
}

function Frame19419Mobile2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="223:24766">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="223:24767">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I223:24767;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={80} suffix="%" />
    </div>
  );
}

function ContentMobile11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start justify-center min-w-px relative" data-name="content" data-node-id="223:24764">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]" data-node-id="223:24765">
        Reduced the time required for data owners to document new datasets by 80%
      </p>
      <Frame19419Mobile2 />
    </div>
  );
}

function AlertMobile2() {
  return (
    <div className="bg-[#3a63ec] max-w-[1000px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="223:24763">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentMobile11 />
      </div>
    </div>
  );
}

function TextMobile7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="28:2111">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-full" data-node-id="28:2112">
        <h4 className="block leading-[1.2] whitespace-pre-wrap">
          {`AI Feature: `}
          <br aria-hidden />
          Data Enrichment
        </h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000bf] text-[18px] w-full" data-node-id="28:2113">
        <p className="leading-[1.45]">Give me suggestions and I will review.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full whitespace-pre-wrap" data-node-id="28:2114">
        <p className="leading-[1.45] mb-0">This feature helps data owners improve dataset quality by suggesting field values and relevant tags.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">We also created a review workflow where users can quickly review all suggestions and accept or reject them in bulk.</p>
      </div>
      <AlertMobile2 />
    </div>
  );
}

function ContentMobile10() {
  return (
    <div className="content-stretch flex gap-[8px] items-start pb-[24px] relative shrink-0 w-[343px]" data-name="Content" data-node-id="28:2108">
      <TextMobile7 />
    </div>
  );
}

function Frame4Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="28:2164">
      <div aria-hidden className="h-[217px] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="28:2167">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function Feature17Mobile() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 17" data-node-id="28:2107">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center pb-[32px] pt-[80px] px-[16px] relative size-full">
          <ContentMobile10 />
          <Frame4Mobile />
        </div>
      </div>
    </section>
  );
}

function Frame3Mobile() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-node-id="177:174">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="PlayCircle" data-node-id="177:197">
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
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="177:166">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.02em] whitespace-nowrap" data-node-id="176:165">
        <h4 className="block leading-[1.2]">Figma Make Prototype</h4>
      </div>
      <Frame3Mobile />
    </div>
  );
}

function TextMobile8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text" data-node-id="115:186">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full" data-node-id="115:189">
        <p className="leading-[1.45]">I built this prototype in Figma Make to test a feature that lets users review AI-generated table field values.</p>
      </div>
    </div>
  );
}

function ContentMobile12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="115:183">
      <TextMobile8 />
    </div>
  );
}

function Feature33Mobile() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 33" data-node-id="115:182">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[80px] pt-[60px] px-[16px] relative size-full">
        <Frame19412Mobile />
        <div className="aspect-[343/158] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-name="Image" data-node-id="115:191"><a className="absolute inset-0 block" href="/prototype-1" aria-label="Open data catalog prototype preview"><SiteVideo src="/portfolio-video/17fda47ed2e9b89668299ba1d0ea27f0fd8b77b8.mp4" poster="/portfolio-media/290-735.webp" label="" crop={[0, 0.12826724350452423, 1, 0.8189181089401245]} /></a></div>
        <ContentMobile12 />
      </div>
    </section>
  );
}

function TextMobile9() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="92:32">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="92:33">
        <h4 className="block leading-[1.2]">AI Feature: Approval</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="92:34">
        <p className="leading-[1.45]">Looks like I can approve this one!</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="92:35">
        <p className="leading-[1.45] whitespace-pre-wrap">
          AI suggests a decision and points users to the exact areas that deserve attention.
          <br aria-hidden />
          <br aria-hidden />
          Users can also dive deeper to see which specific fields were highlighted by AI and review comments explaining the reasoning behind each suggestion.
        </p>
      </div>
    </div>
  );
}

function ContentMobile13() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="92:29">
      <TextMobile9 />
    </div>
  );
}

function Feature32Mobile() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 32" data-node-id="92:28">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile13 />
          <div aria-hidden className="aspect-[343/370] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="92:36">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage8} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextMobile10() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="65:53">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="65:54">
        <h4 className="block leading-[1.2]">Visualizing Complexity</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="65:55">
        <p className="leading-[1.45]">{`I love diagramss. `}</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="65:56">
        <p className="leading-[1.45] mb-0">{`While solution architects define scenarios and edge cases, I often created diagrams to visualize these complexities. `}</p>
        <p className="leading-[1.45] mb-0">{`This approach helps teams quickly grasp relationships and dependencies without digging through lengthy documentation. `}</p>
        <p className="leading-[1.45]">​</p>
      </div>
    </div>
  );
}

function ContentMobile14() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="65:50">
      <TextMobile10 />
    </div>
  );
}

function Feature26Mobile() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 26" data-node-id="65:49">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile14 />
          <div aria-hidden className="aspect-[343/150] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="65:58">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage9} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frame19419Mobile3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="223:30067">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="223:30068">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I223:30068;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={350} from={100} suffix="%" />
    </div>
  );
}

function ContentMobile16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start justify-center min-w-px relative" data-name="content" data-node-id="223:30065">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]" data-node-id="223:30066">
        Scaled the Data Catalog user base by 350% over 3 years
      </p>
      <Frame19419Mobile3 />
    </div>
  );
}

function AlertMobile3() {
  return (
    <div className="bg-[#3a63ec] max-w-[414px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="223:30064">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentMobile16 />
      </div>
    </div>
  );
}

function TextMobile11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="85:94">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="85:95">
        <h4 className="block leading-[1.2]">Research</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="85:96">
        <p className="leading-[1.45]">We needed answers, not assumptions.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="85:97">
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">Interviews</p>
        <p className="leading-[1.45] mb-0">{`Interviews are one of my favorite research methods. I often organized or joined sessions with internal users to understand their goals early on or to get feedback on initial Figma concepts. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="mb-0">
          <span className="[word-break:break-word] font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] not-italic">{`Competitor analysis `}</span>
          <span className="leading-[1.45]">{` `}</span>
        </p>
        <p className="leading-[1.45] mb-0">{`I systematically analyzed other data catalogs to understand common patterns and best practices. Adopting well-established solutions is essential—especially when the company’s primary focus isn’t on building a data catalog from scratch. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">Surveys</p>
        <p className="leading-[1.45] mb-0">{`We collected dozens of survey responses through the homepage. Thankfully, my colleagues organized the data, so I focused on drawing conclusions and applying them to the designs. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">{`Behavioral data `}</p>
        <p className="leading-[1.45] mb-0">{`Our developers collected extensive usage data and set up a customizable dashboard. Sometimes I asked them to add custom trackers to specific UI elements, which helped capture more detailed interaction patterns. `}</p>
        <p className="leading-[1.45]">{` `}</p>
      </div>
      <AlertMobile3 />
    </div>
  );
}

function ContentMobile15() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="85:91">
      <TextMobile11 />
    </div>
  );
}

function Feature31Mobile() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 31" data-node-id="85:29">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[16px] py-[80px] relative size-full">
          <ContentMobile15 />
          <div aria-hidden className="aspect-[343/436] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="85:103">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage11} />
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#ececec] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-4_819" data-height="11050.4248046875" data-name="Mobile" data-node-id="4:819" data-width="375">
      <ButtonMobile />
      <Hero11Mobile />
      <Feature30Mobile />
      <Feature20Mobile />
      <Feature5Mobile />
      <Feature23Mobile />
      <Feature9Mobile />
      <Feature29Mobile />
      <Feature24Mobile />
      <Feature14Mobile />
      <Feature17Mobile />
      <Feature33Mobile />
      <Feature32Mobile />
      <Feature26Mobile />
      <Feature31Mobile />
    </div>
  );
}

function Hero11Tablet() {
  return <CatalogHero variant="tablet" />;
}

function Frame10Tablet() {
  return (
    <div className="h-[120px] relative shrink-0 w-full" data-node-id="174:7980">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center justify-center leading-[0] px-[32px] py-[8px] relative size-full text-black text-center">
          <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] tracking-[0.02em] w-full" data-node-id="174:7981">
            <h1 className="block leading-[1.1]">DATA CATALOG</h1>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[0px] tracking-[-0.005em] w-full" data-node-id="174:7982">
            <p className="text-[16px]">
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">Discover</span>
              <span className="leading-[1.4]">{`, `}</span>
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">access</span>
              <span className="leading-[1.4]">{`, and `}</span>
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">govern</span>
              <span className="leading-[1.4]">{` your data with ease!`}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextTablet() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="174:7988">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:7989">
        <h4 className="block leading-[1.2]">Intro</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:7990">
        <p className="leading-[1.45]">A data catalog is the vital source of truth.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="174:7991">
        <p className="leading-[1.45] mb-0">A data catalog brings all of an organization’s data assets together in one place. For companies like UnitedHealthcare, serving millions of users, having this kind of tool isn’t optional—it’s essential.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">Because the healthcare industry handles highly sensitive data, strong governance was a key focus of our catalog.</p>
      </div>
    </div>
  );
}

function ContentTablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[252px] items-start min-w-[400px] relative" data-name="Content" data-node-id="174:7985">
      <TextTablet />
    </div>
  );
}

function Frame9Tablet() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="174:7983">
      <ContentTablet />
      <div aria-hidden className="aspect-[262/192] flex-[1_0_0] min-w-px relative" role="presentation" data-name="Image" data-node-id="174:7984">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage} />
      </div>
    </div>
  );
}

function TextTablet1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="224:201">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#000000bf] text-[18px] w-full" data-node-id="224:202">
        <p className="leading-[1.45]">Complex team structure</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full whitespace-pre-wrap" data-node-id="224:203">
        <p className="leading-[1.45] mb-0">As a senior UX designer, I handled all design needs in close partnership with four teams, each responsible for different parts of the catalog.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">This required frequent parallel work across multiple features owned by different product owners.</p>
      </div>
    </div>
  );
}

function ContentTablet1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-[400px] relative" data-name="Content" data-node-id="224:200">
      <TextTablet1 />
    </div>
  );
}

function Frame12Tablet() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-center pt-[24px] relative shrink-0 w-full" data-node-id="224:199">
      <ContentTablet1 />
      <div className="aspect-[2064/652] flex-[1_0_0] min-w-px relative" data-name="image 85" data-node-id="224:239">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage85} />
      </div>
    </div>
  );
}

function Feature30Tablet() {
  return (
    <section className="bg-white drop-shadow-[0px_4px_2px_#00000040] relative shrink-0 w-full" data-name="Feature 30" data-node-id="174:7979">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[32px] py-[80px] relative size-full">
          <Frame10Tablet />
          <Frame9Tablet />
          <Frame12Tablet />
        </div>
      </div>
    </section>
  );
}

function Feature20Tablet() {
  return (
    <section className="bg-[#e2eaff] relative shrink-0 w-full" data-name="Feature 20" data-node-id="174:7992">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center px-[32px] py-[80px] relative size-full">
          <div aria-hidden className="aspect-[343/246] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:7993">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frame19419Tablet() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="222:200">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="221:181">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I221:181;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={200} />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="221:183">
        Hours
      </p>
    </div>
  );
}

function ContentTablet3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="221:179">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-px not-italic relative text-[14px] text-white" data-node-id="221:180">
        Saved approximately 200+ hours of development time per quarter.
      </p>
      <Frame19419Tablet />
    </div>
  );
}

function AlertTablet() {
  return (
    <div className="bg-[#3a63ec] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="221:178">
      <div className="content-stretch flex items-start px-[16px] py-[12px] relative size-full">
        <ContentTablet3 />
      </div>
    </div>
  );
}

function TextTablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="174:7998">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:7999">
        <h4 className="block leading-[1.2]">Design System</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8000">
        <p className="leading-[1.45]">A solid design system is 50% of success.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="174:8001">
        <p className="leading-[1.45] mb-0">{`Initially, I was expected to use our in-house corporate design system (A). But the catalog was already built on a platform using a different design system (B). I realized that using system A would require developers to spend extra time adjusting components and could create inconsistencies, since the catalog is large and changes are made gradually in specific sections. `}</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45] mb-0">{`I recognized this as a significant issue, so I convinced our Director of Design to make an exception and allow me to use design system B. Of course, I customized it to align with our company’s branding. `}</p>
        <p className="leading-[1.45]">​</p>
      </div>
      <AlertTablet />
    </div>
  );
}

function ContentTablet2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:7995">
      <TextTablet2 />
    </div>
  );
}

function Feature5Tablet() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 5" data-node-id="174:7994">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[64px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet2 />
          <div aria-hidden className="aspect-[343/160] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8002">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage2} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextTablet3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="174:8007">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[219px]" data-node-id="174:8008">
        <h4 className="block leading-[1.2]">{`Product & Subscription`}</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8009">
        <p className="leading-[1.45]">Users prefer experiences that feel familiar.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="174:8010">
        <p className="leading-[1.45] mb-0 whitespace-pre-wrap">To make the experience intuitive, we introduced two concepts users could easily relate to:</p>
        <p className="leading-[1.45] mb-0 whitespace-pre-wrap">​</p>
        <ul className="leading-[1.45] list-disc mb-0">
          <li className="mb-0 ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Data Product</span>
            {` – A ready-to-use collection of data designed for common business and analytics needs.`}
          </li>
          <li className="ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Subscription</span>
            <span>
              {` – A straightforward way to get time-limited access to those products.`}
              <br aria-hidden />
              <br aria-hidden />
            </span>
          </li>
        </ul>
        <p className="leading-[1.45] whitespace-pre-wrap">This approach replaced the overwhelming task of browsing countless datasets with a simple, familiar flow: choose a product and subscribe.</p>
      </div>
    </div>
  );
}

function ContentTablet4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8004">
      <TextTablet3 />
    </div>
  );
}

function Feature23Tablet() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 23" data-node-id="174:8003">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet4 />
          <div aria-hidden className="aspect-[343/140] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8011">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage3} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextTablet4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="174:8016">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:8017">
        <h4 className="block leading-[1.2]">Forms</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8018">
        <p className="leading-[1.45]">Data-heavy forms need more space.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="174:8019">
        <p className="leading-[1.45]">Handling multiple forms was a major part of this project. To streamline design and development, I crafted a scalable form template that accommodated our complex use cases.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="174:8020">
        <ul className="leading-[1.45] list-disc">
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Step navigation in left panel</span>
            {` – Placed on the left side to allow plenty of room for multiple steps, unlike a top header with limited horizontal space.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Clear main area</span>
            {` – The main content area occupies the rest of the screen. I intentionally removed extra sections and decorations to maximize space for various inputs and even tables.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Accessible actions</span>
            {` – Exit and Save buttons are always visible in the header for quick access.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Instructions</span>
            {` – A dedicated link provides detailed instructions and related documents for user guidance.`}
          </li>
          <li className="ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Summary page</span>
            {` – Displays all entered information in a table format, making it easy to review before submission.`}
          </li>
        </ul>
      </div>
    </div>
  );
}

function ContentTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8013">
      <TextTablet4 />
    </div>
  );
}

function Feature9Tablet() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 9" data-node-id="174:8012">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet5 />
          <div aria-hidden className="aspect-[343/264] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8021">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frame19419Tablet1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="222:23846">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="222:23847">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I222:23847;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={48} />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="222:23849">
        Hours
      </p>
    </div>
  );
}

function ContentTablet8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="222:23844">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-px not-italic relative text-[14px] text-white" data-node-id="222:23845">
        Reduced the approval time from 2+ weeks to under 48 hours
      </p>
      <Frame19419Tablet1 />
    </div>
  );
}

function AlertTablet1() {
  return (
    <div className="bg-[#3a63ec] max-w-[1000px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="222:23843">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentTablet8 />
      </div>
    </div>
  );
}

function TextTablet5() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="174:8027">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:8028">
        <h4 className="block leading-[1.2]">Governance</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8029">
        <p className="leading-[1.45]">Governance keeps data trustworthy and compliant.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="174:8030">
        <p className="leading-[1.45] mb-0">
          Dealing with sensitive data requires a strong governance process. We introduced several approval workflows to validate data before it enters the catalog and to manage access permissions for different user roles.
          <br aria-hidden />
          <br aria-hidden />
          On the Approval page, I wanted to give users a simple way to understand the full approval picture. I organized all teams into a single expandable table, where each team appears as a collapsible row. This lets users see the overall status at a glance and expand individual rows to dive into details only when they need them.
        </p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">We also added a dedicated dashboard to surface the most important items and give users a quick snapshot of basic stats.</p>
      </div>
      <AlertTablet1 />
    </div>
  );
}

function ContentTablet7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8024">
      <TextTablet5 />
    </div>
  );
}

function ContentTablet6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[736px]" data-name="Content" data-node-id="174:8023">
      <ContentTablet7 />
    </div>
  );
}

function Feature29Tablet() {
  return (
    <section className="bg-[#e2eaff] relative shrink-0 w-full" data-name="Feature 29" data-node-id="174:8022">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-start justify-center px-[32px] py-[80px] relative size-full">
          <ContentTablet6 />
          <div aria-hidden className="aspect-[343/270] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8031">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage5} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature24Tablet() {
  return (
    <section className="bg-[#e2eaff] relative shrink-0 w-full" data-name="Feature 24" data-node-id="174:8032">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[80px] pt-[20px] px-[32px] relative size-full">
          <div aria-hidden className="aspect-[343/199] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8033">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage6} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextTablet6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="174:8038">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:8039">
        <h4 className="block leading-[1.2]">AI Feature: Chat</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8040">
        <p className="leading-[1.45]">LLMs are everywhere.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="174:8041">
        <p className="leading-[1.45] mb-0">A conversational assistant that helps users find specific data and explains workflows. Users can also open the chat from a selected data product to ask product-specific questions.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">After exploring different options, I recommended using a drawer because it allows users to open the chat on any catalog page without losing context.</p>
      </div>
    </div>
  );
}

function ContentTablet9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8035">
      <TextTablet6 />
    </div>
  );
}

function Frame5Tablet() {
  return (
    <div className="bg-[#f7f7f7] content-stretch flex items-center justify-center py-[16px] relative shrink-0 w-full" data-node-id="174:8042">
      <div className="h-[750px] relative shrink-0 w-[333.203px]" data-name="image 10" data-node-id="174:8043">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} />
      </div>
    </div>
  );
}

function Feature14Tablet() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 14" data-node-id="174:8034">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet9 />
          <Frame5Tablet />
        </div>
      </div>
    </section>
  );
}

function Frame19419Tablet2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="223:24759">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="223:24760">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I223:24760;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={80} suffix="%" />
    </div>
  );
}

function ContentTablet11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="223:24757">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-px not-italic relative text-[14px] text-white" data-node-id="223:24758">
        Reduced the time required for data owners to document new datasets by 80%
      </p>
      <Frame19419Tablet2 />
    </div>
  );
}

function AlertTablet2() {
  return (
    <div className="bg-[#3a63ec] max-w-[1000px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="223:24756">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentTablet11 />
      </div>
    </div>
  );
}

function TextTablet7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="174:8048">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-full" data-node-id="174:8049">
        <h4 className="block leading-[1.2]">AI Feature: Data Enrichment</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000bf] text-[18px] w-full" data-node-id="174:8050">
        <p className="leading-[1.45]">Give me suggestions and I will review.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full whitespace-pre-wrap" data-node-id="174:8051">
        <p className="leading-[1.45] mb-0">This feature helps data owners improve dataset quality by suggesting field values and relevant tags.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">We also created a review workflow where users can quickly review all suggestions and accept or reject them in bulk.</p>
      </div>
      <AlertTablet2 />
    </div>
  );
}

function ContentTablet10() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[736px]" data-name="Content" data-node-id="174:8045">
      <TextTablet7 />
    </div>
  );
}

function Frame4Tablet() {
  return (
    <div className="aspect-[736/497] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="174:8052">
      <div aria-hidden className="flex-[1_0_0] min-h-px relative w-full" role="presentation" data-name="Image" data-node-id="174:8053">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function Feature17Tablet() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 17" data-node-id="174:8044">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet10 />
          <Frame4Tablet />
        </div>
      </div>
    </section>
  );
}

function Frame3Tablet() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-node-id="177:172">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="PlayCircle" data-node-id="177:196">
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
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="177:167">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.02em] whitespace-nowrap" data-node-id="176:164">
        <h4 className="block leading-[1.2]">Figma Make Prototype</h4>
      </div>
      <Frame3Tablet />
    </div>
  );
}

function TextTablet8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text" data-node-id="174:8058">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full" data-node-id="174:8059">
        <p className="leading-[1.45]">I built this prototype in Figma Make to test a feature that lets users review AI-generated table field values.</p>
      </div>
    </div>
  );
}

function ContentTablet12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8057">
      <TextTablet8 />
    </div>
  );
}

function Feature33Tablet() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 33" data-node-id="174:8054">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[80px] pt-[60px] px-[32px] relative size-full">
        <Frame19412Tablet />
        <div className="aspect-[736/340] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-name="Image" data-node-id="174:8056"><a className="absolute inset-0 block" href="/prototype-1" aria-label="Open data catalog prototype preview"><SiteVideo src="/portfolio-video/17fda47ed2e9b89668299ba1d0ea27f0fd8b77b8.mp4" poster="/portfolio-media/290-588.webp" label="" crop={[0, 0.12346439063549042, 1, 0.8212560415267944]} /></a></div>
        <ContentTablet12 />
      </div>
    </section>
  );
}

function TextTablet9() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="174:8064">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:8065">
        <h4 className="block leading-[1.2]">AI Feature: Approval</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8066">
        <p className="leading-[1.45]">Looks like I can approve this one!</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content]" data-node-id="174:8067">
        <p className="leading-[1.45] whitespace-pre-wrap">
          AI suggests a decision and points users to the exact areas that deserve attention.
          <br aria-hidden />
          <br aria-hidden />
          Users can also dive deeper to see which specific fields were highlighted by AI and review comments explaining the reasoning behind each suggestion.
        </p>
      </div>
    </div>
  );
}

function ContentTablet13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8061">
      <TextTablet9 />
    </div>
  );
}

function Feature32Tablet() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 32" data-node-id="174:8060">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet13 />
          <div aria-hidden className="aspect-[343/370] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8068">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage8} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TextTablet10() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text" data-node-id="174:8073">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:8074">
        <h4 className="block leading-[1.2]">Visualizing Complexity</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8075">
        <p className="leading-[1.45]">{`I love diagramss. `}</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="174:8076">
        <p className="leading-[1.45] mb-0">{`While solution architects define scenarios and edge cases, I often created diagrams to visualize these complexities. `}</p>
        <p className="leading-[1.45] mb-0">{`This approach helps teams quickly grasp relationships and dependencies without digging through lengthy documentation. `}</p>
        <p className="leading-[1.45]">​</p>
      </div>
    </div>
  );
}

function ContentTablet14() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8070">
      <TextTablet10 />
    </div>
  );
}

function Feature26Tablet() {
  return (
    <section className="bg-white relative shrink-0 w-full" data-name="Feature 26" data-node-id="174:8069">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet14 />
          <div aria-hidden className="aspect-[736/322] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8078">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Frame19419Tablet3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="223:30061">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="223:30062">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I223:30062;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={350} from={100} suffix="%" />
    </div>
  );
}

function ContentTablet16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="223:30059">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-px not-italic relative text-[14px] text-white" data-node-id="223:30060">
        Scaled the Data Catalog user base by 350% over 3 years
      </p>
      <Frame19419Tablet3 />
    </div>
  );
}

function AlertTablet3() {
  return (
    <div className="bg-[#3a63ec] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="223:30058">
      <div className="content-stretch flex items-start px-[16px] py-[12px] relative size-full">
        <ContentTablet16 />
      </div>
    </div>
  );
}

function TextTablet11() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Text" data-node-id="174:8083">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="174:8084">
        <h4 className="block leading-[1.2]">Research</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="174:8085">
        <p className="leading-[1.45]">We needed answers, not assumptions.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="174:8086">
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">Interviews</p>
        <p className="leading-[1.45] mb-0">{`Interviews are one of my favorite research methods. I often organized or joined sessions with internal users to understand their goals early on or to get feedback on initial Figma concepts. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="mb-0">
          <span className="[word-break:break-word] font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] not-italic">{`Competitor analysis `}</span>
          <span className="leading-[1.45]">{` `}</span>
        </p>
        <p className="leading-[1.45] mb-0">{`I systematically analyzed other data catalogs to understand common patterns and best practices. Adopting well-established solutions is essential—especially when the company’s primary focus isn’t on building a data catalog from scratch. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">Surveys</p>
        <p className="leading-[1.45] mb-0">{`We collected dozens of survey responses through the homepage. Thankfully, my colleagues organized the data, so I focused on drawing conclusions and applying them to the designs. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">{`Behavioral data `}</p>
        <p className="leading-[1.45] mb-0">{`Our developers collected extensive usage data and set up a customizable dashboard. Sometimes I asked them to add custom trackers to specific UI elements, which helped capture more detailed interaction patterns. `}</p>
        <p className="leading-[1.45]">{` `}</p>
      </div>
      <AlertTablet3 />
    </div>
  );
}

function ContentTablet15() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="174:8080">
      <TextTablet11 />
    </div>
  );
}

function Feature31Tablet() {
  return (
    <section className="bg-[#f7f7f7] relative shrink-0 w-full" data-name="Feature 31" data-node-id="174:8079">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-center px-[32px] py-[80px] relative size-full">
          <ContentTablet15 />
          <div aria-hidden className="aspect-[343/436] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="174:8087">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage11} />
          </div>
        </div>
      </div>
    </section>
  );
}

function WrapperTablet() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I174:8088;154:985">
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
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I174:8088;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperTablet />
      </div>
    </div>
  );
}

function ButtonTablet() {
  return (
    <a className="absolute bg-black flex items-center cursor-pointer left-[10px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[10px]" href="/" target="_self" data-name="Button" data-node-id="174:8088">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperTablet />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I174:8088;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#ececec] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-174_7976" data-height="12705.8955078125" data-name="Tablet" data-node-id="174:7976" data-width="800">
      <Hero11Tablet />
      <Feature30Tablet />
      <Feature20Tablet />
      <Feature5Tablet />
      <Feature23Tablet />
      <Feature9Tablet />
      <Feature29Tablet />
      <Feature24Tablet />
      <Feature14Tablet />
      <Feature17Tablet />
      <Feature33Tablet />
      <Feature32Tablet />
      <Feature26Tablet />
      <Feature31Tablet />
      <ButtonTablet />
    </div>
  );
}

function WrapperDesktop() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I152:4113;154:985">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="wrapper">
          <path d="M10.1113 1.10487C10.1925 1.04088 10.3122 1.09808 10.3125 1.20253V2.41053C10.3125 2.48708 10.2771 2.56092 10.2178 2.6078L4.59278 6.9994L10.2178 11.39C10.2772 11.4369 10.3125 11.5107 10.3125 11.5873V12.7953C10.3123 12.8998 10.1941 12.9577 10.1113 12.8939L3.06739 7.39198C3.00767 7.34551 2.95907 7.2861 2.92579 7.21815C2.89253 7.15017 2.87507 7.07508 2.875 6.9994C2.875 6.92373 2.8926 6.84865 2.92579 6.78065C2.95909 6.71256 3.00755 6.65238 3.06739 6.60585L10.1113 1.10487Z" fill="white" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapperDesktop() {
  return (
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I152:4113;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperDesktop />
      </div>
    </div>
  );
}

function ButtonDesktop() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[20px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[20px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="152:4113">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperDesktop />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I152:4113;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Hero11Desktop() {
  return <CatalogHero variant="desktop" />;
}

function Frame10Desktop() {
  return (
    <div className="h-[120px] relative shrink-0 w-full" data-node-id="81:144">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center justify-center leading-[0] px-[32px] py-[8px] relative size-full text-black text-center whitespace-nowrap">
          <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[64px] tracking-[0.02em]" data-node-id="81:145">
            <h1 className="block leading-[1.1]">DATA CATALOG</h1>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center not-italic relative shrink-0 text-[0px] tracking-[-0.005em]" data-node-id="81:146">
            <p className="text-[18px]">
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">Discover</span>
              <span className="leading-[1.4]">{`, `}</span>
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">access</span>
              <span className="leading-[1.4]">{`, and `}</span>
              <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic text-[#5379f6]">govern</span>
              <span className="leading-[1.4]">{` your data with ease!`}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3Desktop() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="81:80">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="PlayCircle" data-node-id="81:81">
        <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 24 24" width="24">
          <g id="Union">
            <path clipRule="evenodd" d="M9.62348 5.8949L17.5547 11.6538C17.6095 11.6933 17.6541 11.7452 17.6849 11.8053C17.7156 11.8653 17.7317 11.9319 17.7317 11.9994C17.7317 12.0669 17.7156 12.1334 17.6849 12.1935C17.6541 12.2535 17.6095 12.3054 17.5547 12.3449L9.62348 18.1038C9.34223 18.3074 8.94581 18.1092 8.94581 17.7583V6.24044C8.94543 6.16157 8.96696 6.08414 9.008 6.01679C9.04904 5.94943 9.10797 5.8948 9.17824 5.85897C9.2485 5.82315 9.32733 5.80754 9.40595 5.81388C9.48456 5.82022 9.55987 5.84827 9.62348 5.8949ZM10.6547 8.75562V15.2431L15.1199 11.9994L10.6547 8.75562Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
            <path clipRule="evenodd" d="M0 12C0 5.37321 5.37321 0 12 0C18.6268 0 24 5.37321 24 12C24 18.6268 18.6268 24 12 24C5.37321 24 0 18.6268 0 12ZM2.03571 12C2.03571 17.5018 6.49821 21.9643 12 21.9643C17.5018 21.9643 21.9643 17.5018 21.9643 12C21.9643 6.49821 17.5018 2.03571 12 2.03571C6.49821 2.03571 2.03571 6.49821 2.03571 12Z" fill="black" fillOpacity="0.85" fillRule="evenodd" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TextDesktop() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="81:82">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="81:83">
        <h4 className="block leading-[1.2]">Intro</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="81:84">
        <p className="leading-[1.45]">A data catalog is the vital source of truth.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="81:85">
        <p className="leading-[1.45] mb-0">A data catalog brings all of an organization’s data assets together in one place. For companies like UnitedHealthcare, serving millions of users, having this kind of tool isn’t optional—it’s essential.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45] mb-0">Because the healthcare industry handles highly sensitive data, strong governance was a key focus of our catalog.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">​</p>
      </div>
    </div>
  );
}

function ContentDesktop() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[500px]" data-name="Content" data-node-id="81:79">
      <Frame3Desktop />
      <TextDesktop />
    </div>
  );
}

function Frame9Desktop() {
  return (
    <div className="content-stretch flex gap-[64px] h-[325px] items-center relative shrink-0 w-full" data-node-id="81:78">
      <ContentDesktop />
      <div aria-hidden className="flex-[1_0_0] h-[325px] min-w-px relative" role="presentation" data-name="Image" data-node-id="81:86">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
    </div>
  );
}

function TextDesktop1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="224:195">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center relative shrink-0 text-[#000000bf] text-[18px] w-full" data-node-id="224:196">
        <p className="leading-[1.45]">Complex team structure</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-full whitespace-pre-wrap" data-node-id="224:197">
        <p className="leading-[1.45] mb-0">As a senior UX designer, I handled all design needs in close partnership with four teams, each responsible for different parts of the catalog.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">This required frequent parallel work across multiple features owned by different product owners.</p>
      </div>
    </div>
  );
}

function ContentDesktop1() {
  return (
    <div className="content-stretch flex items-start pl-[32px] relative self-stretch shrink-0 w-[500px]" data-name="Content" data-node-id="224:194">
      <TextDesktop1 />
    </div>
  );
}

function Frame12Desktop() {
  return (
    <div className="content-stretch flex gap-[64px] items-start relative shrink-0 w-full" data-node-id="224:193">
      <ContentDesktop1 />
      <div className="aspect-[2064/652] flex-[1_0_0] min-w-px relative" data-name="image 85" data-node-id="224:235">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage85} />
      </div>
    </div>
  );
}

function Feature30Desktop() {
  return (
    <section className="bg-white content-stretch drop-shadow-[0px_4px_2px_#00000040] flex flex-col gap-[80px] items-start justify-center pb-[140px] pt-[120px] px-[64px] relative shrink-0 w-[1280px]" data-name="Feature 30" data-node-id="81:20">
      <Frame10Desktop />
      <Frame9Desktop />
      <Frame12Desktop />
    </section>
  );
}

function Feature20Desktop() {
  return (
    <section className="bg-[#e2eaff] content-stretch flex items-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 20" data-node-id="35:214">
      <div aria-hidden className="flex-[1_0_0] h-[711px] min-w-px relative shadow-[0px_4px_4px_0px_#00000040]" role="presentation" data-name="Image" data-node-id="35:222">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[117.06%] left-0 max-w-none top-[-0.01%] w-full" src={imgImage1} />
        </div>
      </div>
    </section>
  );
}

function Frame3Desktop1() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="25:1720">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Control" data-node-id="25:1721">
        <div className="absolute inset-[5.37%_5.36%_5.34%_5.36%]" data-name="Vector" data-node-id="I25:1721;806:8561">
          <svg className="absolute block inset-0 size-full" fill="none" height="21.4286" preserveAspectRatio="none" viewBox="0 0 21.4286 21.4286" width="21.4286">
            <path d="M20.5714 0H0.857143C0.383036 0 0 0.383036 0 0.857143V20.5714C0 21.0455 0.383036 21.4286 0.857143 21.4286H20.5714C21.0455 21.4286 21.4286 21.0455 21.4286 20.5714V0.857143C21.4286 0.383036 21.0455 0 20.5714 0ZM19.5 19.5H1.92857V1.92857H19.5V19.5ZM6.10714 15.2946V17.3571C6.10714 17.475 6.20357 17.5714 6.32143 17.5714H7.60714C7.725 17.5714 7.82143 17.475 7.82143 17.3571V15.2946C7.55089 15.383 7.26429 15.4286 6.96429 15.4286C6.66429 15.4286 6.37768 15.3804 6.10714 15.2946ZM7.82143 9.99107V4.07143C7.82143 3.95357 7.725 3.85714 7.60714 3.85714H6.32143C6.20357 3.85714 6.10714 3.95357 6.10714 4.07143V9.99107C6.37768 9.90268 6.66429 9.85714 6.96429 9.85714C7.26429 9.85714 7.55089 9.90536 7.82143 9.99107ZM6.10714 15.2946C6.37768 15.383 6.66429 15.4286 6.96429 15.4286C7.26429 15.4286 7.55089 15.3804 7.82143 15.2946C8.94107 14.933 9.75 13.883 9.75 12.6429C9.75 11.4027 8.94107 10.3527 7.82143 9.99107C7.55089 9.90268 7.26429 9.85714 6.96429 9.85714C6.66429 9.85714 6.37768 9.90536 6.10714 9.99107C4.9875 10.3527 4.17857 11.4027 4.17857 12.6429C4.17857 13.883 4.9875 14.933 6.10714 15.2946ZM6.10982 12.1955C6.11786 12.1795 6.12857 12.1634 6.13661 12.1473V12.1446L6.16875 12.0964C6.17143 12.0911 6.17411 12.0884 6.17679 12.083C6.18482 12.0696 6.19554 12.0589 6.20357 12.0455C6.20625 12.0429 6.20893 12.0375 6.21161 12.0348C6.225 12.0188 6.23571 12.0054 6.24911 11.992L6.25714 11.9839L6.28929 11.9518L6.3 11.9411C6.31339 11.9277 6.32679 11.917 6.34286 11.9036C6.35893 11.8902 6.37232 11.8795 6.38839 11.8688C6.39375 11.8661 6.39643 11.8634 6.40179 11.8607C6.41518 11.8527 6.42589 11.842 6.43929 11.8339C6.44196 11.8313 6.44732 11.8286 6.45 11.8259C6.46607 11.8152 6.48214 11.8071 6.50089 11.7964C6.50357 11.7938 6.50893 11.7938 6.51161 11.7911C6.525 11.783 6.53839 11.7777 6.55447 11.7696L6.57054 11.7616C6.58929 11.7536 6.60536 11.7455 6.62411 11.7402C6.64286 11.7321 6.66161 11.7268 6.68036 11.7214C6.68571 11.7188 6.69107 11.7188 6.69643 11.7161C6.7125 11.7107 6.72589 11.708 6.74197 11.7054C6.74732 11.7054 6.75 11.7027 6.75536 11.7027C6.77411 11.6973 6.79554 11.6946 6.81429 11.692C6.81964 11.692 6.82232 11.692 6.82768 11.6893C6.84375 11.6866 6.85982 11.6866 6.87589 11.6839H6.89196C6.91339 11.6839 6.93214 11.6813 6.95357 11.6813C6.975 11.6813 6.99375 11.6813 7.01518 11.6839H7.03125C7.04732 11.6839 7.06339 11.6866 7.07946 11.6893C7.08482 11.6893 7.0875 11.6893 7.09286 11.692C7.11161 11.6946 7.13304 11.6973 7.15179 11.7027C7.15714 11.7027 7.15982 11.7054 7.16518 11.7054C7.18125 11.708 7.19732 11.7134 7.21072 11.7161C7.21607 11.7188 7.22143 11.7188 7.22679 11.7214C7.24554 11.7268 7.26429 11.7321 7.28304 11.7402C7.30179 11.7455 7.31786 11.7536 7.33661 11.7616L7.35268 11.7696C7.36607 11.775 7.38214 11.783 7.39554 11.7911C7.39821 11.7938 7.40357 11.7938 7.40625 11.7964C7.42232 11.8045 7.44107 11.8152 7.45714 11.8259C7.45982 11.8286 7.46518 11.8313 7.46786 11.8339C7.48125 11.842 7.49464 11.85 7.50536 11.8607C7.51072 11.8634 7.51339 11.8661 7.51875 11.8688C7.53482 11.8795 7.55089 11.8929 7.56429 11.9036C7.57768 11.9143 7.59375 11.9277 7.60714 11.9411L7.61786 11.9518L7.65 11.9839L7.65804 11.992C7.67143 12.0054 7.68482 12.0214 7.69554 12.0348C7.69821 12.0375 7.70089 12.0429 7.70357 12.0455C7.71429 12.0563 7.72232 12.0696 7.73036 12.083C7.73304 12.0884 7.73571 12.0911 7.73839 12.0964L7.77054 12.1446C7.77054 12.1446 7.77054 12.1473 7.77322 12.1473C7.86253 12.2972 7.90972 12.4684 7.90982 12.6429C7.90982 12.8036 7.86964 12.9563 7.8 13.0902C7.79197 13.1063 7.78125 13.1223 7.77322 13.1384C7.77322 13.1384 7.77322 13.1411 7.77054 13.1411L7.73839 13.1893C7.73571 13.1946 7.73304 13.1973 7.73036 13.2027C7.72232 13.2161 7.71161 13.2268 7.70357 13.2402C7.70089 13.2429 7.69821 13.2482 7.69554 13.2509C7.68214 13.267 7.67143 13.2804 7.65804 13.2938L7.65 13.3018L7.61786 13.3339L7.60714 13.3446C7.59375 13.358 7.58036 13.3688 7.56429 13.3821C7.54821 13.3955 7.53482 13.4063 7.51875 13.417C7.51339 13.4196 7.51072 13.4223 7.50536 13.425C7.49197 13.433 7.48125 13.4438 7.46786 13.4518C7.46518 13.4545 7.45982 13.4571 7.45714 13.4598C7.44107 13.4705 7.425 13.4786 7.40625 13.4893C7.40357 13.492 7.39821 13.492 7.39554 13.4946C7.38214 13.5027 7.36875 13.508 7.35268 13.5161L7.33661 13.5241C7.31786 13.5321 7.30179 13.5402 7.28304 13.5455C7.26429 13.5536 7.24554 13.5589 7.22679 13.5643C7.22143 13.567 7.21607 13.567 7.21072 13.5696C7.19464 13.575 7.18125 13.5777 7.16518 13.5804C7.15982 13.5804 7.15714 13.583 7.15179 13.583C7.13304 13.5884 7.11161 13.5911 7.09286 13.5938C7.0875 13.5938 7.08482 13.5938 7.07946 13.5964C7.06339 13.5991 7.04732 13.5991 7.03125 13.6018H7.01518C6.99375 13.6018 6.975 13.6045 6.95357 13.6045C6.93214 13.6045 6.91339 13.6045 6.89196 13.6018H6.87589C6.85982 13.6018 6.84375 13.5991 6.82768 13.5964C6.82232 13.5964 6.81964 13.5964 6.81429 13.5938C6.79554 13.5911 6.77411 13.5884 6.75536 13.583C6.75 13.583 6.74732 13.5804 6.74197 13.5804C6.72589 13.5777 6.70982 13.5723 6.69643 13.5696C6.69107 13.567 6.68571 13.567 6.68036 13.5643C6.66161 13.5589 6.64286 13.5536 6.62411 13.5455C6.60536 13.5402 6.58929 13.5321 6.57054 13.5241L6.55447 13.5161C6.54107 13.5107 6.525 13.5027 6.51161 13.4946C6.50893 13.492 6.50357 13.492 6.50089 13.4893C6.48482 13.4813 6.46607 13.4705 6.45 13.4598C6.44732 13.4571 6.44196 13.4545 6.43929 13.4518C6.42589 13.4438 6.4125 13.4357 6.40179 13.425C6.39643 13.4223 6.39375 13.4196 6.38839 13.417C6.37232 13.4063 6.35625 13.3929 6.34286 13.3821C6.32946 13.3714 6.31339 13.358 6.3 13.3446L6.28929 13.3339L6.25714 13.3018L6.24911 13.2938C6.23571 13.2804 6.22232 13.2643 6.21161 13.2509C6.20893 13.2482 6.20625 13.2429 6.20357 13.2402C6.19286 13.2295 6.18482 13.2161 6.17679 13.2027C6.17411 13.1973 6.17143 13.1946 6.16875 13.1893L6.13661 13.1411V13.1384C6.12589 13.1223 6.11786 13.1063 6.10982 13.0902C6.04018 12.9563 6 12.8036 6 12.6429C6 12.4821 6.04018 12.3295 6.10982 12.1955ZM13.6071 11.4375V17.3571C13.6071 17.475 13.7036 17.5714 13.8214 17.5714H15.1071C15.225 17.5714 15.3214 17.475 15.3214 17.3571V11.4375C15.0509 11.5259 14.7643 11.5714 14.4643 11.5714C14.1643 11.5714 13.8777 11.5232 13.6071 11.4375ZM15.3214 6.13393V4.07143C15.3214 3.95357 15.225 3.85714 15.1071 3.85714H13.8214C13.7036 3.85714 13.6071 3.95357 13.6071 4.07143V6.13393C13.8777 6.04554 14.1643 6 14.4643 6C14.7643 6 15.0509 6.04821 15.3214 6.13393ZM13.6071 11.4375C13.8777 11.5259 14.1643 11.5714 14.4643 11.5714C14.7643 11.5714 15.0509 11.5232 15.3214 11.4375C16.4411 11.0759 17.25 10.0259 17.25 8.78572C17.25 7.54554 16.4411 6.49554 15.3214 6.13393C15.0509 6.04554 14.7643 6 14.4643 6C14.1643 6 13.8777 6.04821 13.6071 6.13393C12.4875 6.49554 11.6786 7.54554 11.6786 8.78572C11.6786 10.0259 12.4875 11.0759 13.6071 11.4375ZM13.6098 8.33839C13.6179 8.32232 13.6286 8.30625 13.6366 8.29018V8.2875L13.6688 8.23929C13.6714 8.23393 13.6741 8.23125 13.6768 8.22589C13.6848 8.2125 13.6955 8.20179 13.7036 8.18839C13.7063 8.18572 13.7089 8.18036 13.7116 8.17768C13.725 8.16161 13.7357 8.14822 13.7491 8.13482L13.7571 8.12679L13.7893 8.09464L13.8 8.08393C13.8134 8.07054 13.8268 8.05982 13.8429 8.04643C13.8589 8.03304 13.8723 8.02232 13.8884 8.01161C13.8938 8.00893 13.8964 8.00625 13.9018 8.00357C13.9152 7.99554 13.9259 7.98482 13.9393 7.97679C13.942 7.97411 13.9473 7.97143 13.95 7.96875C13.9661 7.95804 13.9821 7.95 14.0009 7.93929C14.0036 7.93661 14.0089 7.93661 14.0116 7.93393C14.025 7.92589 14.0384 7.92054 14.0545 7.9125L14.0705 7.90447C14.0893 7.89643 14.1054 7.88839 14.1241 7.88304C14.1429 7.875 14.1616 7.86964 14.1804 7.86429C14.1857 7.86161 14.1911 7.86161 14.1964 7.85893C14.2125 7.85357 14.2259 7.85089 14.242 7.84822C14.2473 7.84822 14.25 7.84554 14.2554 7.84554C14.2741 7.84018 14.2955 7.8375 14.3143 7.83482C14.3196 7.83482 14.3223 7.83482 14.3277 7.83214C14.3438 7.82946 14.3598 7.82947 14.3759 7.82679H14.392C14.4134 7.82679 14.4321 7.82411 14.4536 7.82411C14.475 7.82411 14.4938 7.82411 14.5152 7.82679H14.5313C14.5473 7.82679 14.5634 7.82946 14.5795 7.83214C14.5848 7.83214 14.5875 7.83214 14.5929 7.83482C14.6116 7.8375 14.633 7.84018 14.6518 7.84554C14.6571 7.84554 14.6598 7.84822 14.6652 7.84822C14.6813 7.85089 14.6973 7.85625 14.7107 7.85893C14.7161 7.86161 14.7214 7.86161 14.7268 7.86429C14.7455 7.86964 14.7643 7.875 14.783 7.88304C14.8018 7.88839 14.8179 7.89643 14.8366 7.90447L14.8527 7.9125C14.8661 7.91786 14.8821 7.92589 14.8955 7.93393C14.8982 7.93661 14.9036 7.93661 14.9063 7.93929C14.9223 7.94732 14.9411 7.95804 14.9571 7.96875C14.9598 7.97143 14.9652 7.97411 14.9679 7.97679C14.9813 7.98482 14.9946 7.99286 15.0054 8.00357C15.0107 8.00625 15.0134 8.00893 15.0188 8.01161C15.0348 8.02232 15.0509 8.03572 15.0643 8.04643C15.0777 8.05714 15.0938 8.07054 15.1071 8.08393L15.1179 8.09464L15.15 8.12679L15.158 8.13482C15.1714 8.14822 15.1848 8.16429 15.1955 8.17768C15.1982 8.18036 15.2009 8.18572 15.2036 8.18839C15.2143 8.19911 15.2223 8.2125 15.2304 8.22589C15.233 8.23125 15.2357 8.23393 15.2384 8.23929L15.2705 8.2875V8.29018C15.3598 8.44005 15.407 8.61125 15.4071 8.78572C15.4071 8.94643 15.367 9.09911 15.2973 9.23304C15.2893 9.24911 15.2786 9.26518 15.2705 9.28125V9.28393L15.2384 9.33214C15.2357 9.3375 15.233 9.34018 15.2304 9.34554C15.2223 9.35893 15.2116 9.36964 15.2036 9.38304C15.2009 9.38571 15.1982 9.39107 15.1955 9.39375C15.1821 9.40982 15.1714 9.42321 15.158 9.43661L15.15 9.44464L15.1179 9.47679L15.1071 9.4875C15.0938 9.50089 15.0804 9.51161 15.0643 9.525C15.0482 9.53839 15.0348 9.54911 15.0188 9.55982C15.0134 9.5625 15.0107 9.56518 15.0054 9.56786C14.992 9.57589 14.9813 9.58661 14.9679 9.59464C14.9652 9.59732 14.9598 9.6 14.9571 9.60268C14.9411 9.61339 14.925 9.62143 14.9063 9.63214C14.9036 9.63482 14.8982 9.63482 14.8955 9.6375C14.8821 9.64554 14.8688 9.65089 14.8527 9.65893L14.8366 9.66696C14.8179 9.675 14.8018 9.68304 14.783 9.68839C14.7643 9.69643 14.7455 9.70179 14.7268 9.70714C14.7214 9.70982 14.7161 9.70982 14.7107 9.7125C14.6946 9.71786 14.6813 9.72054 14.6652 9.72322C14.6598 9.72322 14.6571 9.72589 14.6518 9.72589C14.633 9.73125 14.6116 9.73393 14.5929 9.73661C14.5875 9.73661 14.5848 9.73661 14.5795 9.73929C14.5634 9.74197 14.5473 9.74196 14.5313 9.74464H14.5152C14.4938 9.74464 14.475 9.74732 14.4536 9.74732C14.4321 9.74732 14.4134 9.74732 14.392 9.74464H14.3759C14.3598 9.74464 14.3438 9.74197 14.3277 9.73929C14.3223 9.73929 14.3196 9.73929 14.3143 9.73661C14.2955 9.73393 14.2741 9.73125 14.2554 9.72589C14.25 9.72589 14.2473 9.72322 14.242 9.72322C14.2259 9.72054 14.2098 9.71518 14.1964 9.7125C14.1911 9.70982 14.1857 9.70982 14.1804 9.70714C14.1616 9.70179 14.1429 9.69643 14.1241 9.68839C14.1054 9.68304 14.0893 9.675 14.0705 9.66696L14.0545 9.65893C14.0411 9.65357 14.025 9.64554 14.0116 9.6375C14.0089 9.63482 14.0036 9.63482 14.0009 9.63214C13.9848 9.62411 13.9661 9.61339 13.95 9.60268C13.9473 9.6 13.942 9.59732 13.9393 9.59464C13.9259 9.58661 13.9125 9.57857 13.9018 9.56786C13.8964 9.56518 13.8938 9.5625 13.8884 9.55982C13.8723 9.54911 13.8563 9.53572 13.8429 9.525C13.8295 9.51429 13.8134 9.50089 13.8 9.4875L13.7893 9.47679L13.7571 9.44464L13.7491 9.43661C13.7357 9.42321 13.7223 9.40714 13.7116 9.39375C13.7089 9.39107 13.7063 9.38571 13.7036 9.38304C13.6929 9.37232 13.6848 9.35893 13.6768 9.34554C13.6741 9.34018 13.6714 9.3375 13.6688 9.33214L13.6366 9.28393V9.28125C13.6259 9.26518 13.6179 9.24911 13.6098 9.23304C13.5402 9.09911 13.5 8.94643 13.5 8.78572C13.5 8.625 13.5402 8.47232 13.6098 8.33839Z" fill="black" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame19419Desktop() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="222:201">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="221:174">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I221:174;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={200} />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="221:176">
        Hours
      </p>
    </div>
  );
}

function ContentDesktop3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="221:172">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[22px] min-w-px not-italic relative text-[14px] text-white" data-node-id="221:173">
        Saved approximately 200+ hours of development time per quarter.
      </p>
      <Frame19419Desktop />
    </div>
  );
}

function AlertDesktop() {
  return (
    <div className="bg-[#3a63ec] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="221:171">
      <div className="content-stretch flex items-start px-[16px] py-[12px] relative size-full">
        <ContentDesktop3 />
      </div>
    </div>
  );
}

function TextDesktop2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="25:1722">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="25:1723">
        <h4 className="block leading-[1.2]">Design System</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="25:1724">
        <p className="leading-[1.45]">A solid design system is 50% of success.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="25:1725">
        <p className="leading-[1.45] mb-0">{`Initially, I was expected to use our in-house corporate design system (A). But the catalog was already built on a platform using a different design system (B). I realized that using system A would require developers to spend extra time adjusting components and could create inconsistencies, since the catalog is large and changes are made gradually in specific sections. `}</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45] mb-0">{`I recognized this as a significant issue, so I convinced our Director of Design to make an exception and allow me to use design system B. Of course, I customized it to align with our company’s branding. `}</p>
        <p className="leading-[1.45]">​</p>
      </div>
      <AlertDesktop />
    </div>
  );
}

function ContentDesktop2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative self-stretch shrink-0 w-[500px]" data-name="Content" data-node-id="25:1719">
      <Frame3Desktop1 />
      <TextDesktop2 />
    </div>
  );
}

function Feature5Desktop() {
  return (
    <section className="bg-white content-stretch flex gap-[64px] items-start px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 5" data-node-id="9:1170">
      <ContentDesktop2 />
      <div aria-hidden className="flex-[1_0_0] h-[302px] min-w-px relative" role="presentation" data-name="Image" data-node-id="9:1175">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage2} />
      </div>
    </section>
  );
}

function Frame3Desktop2() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="53:207">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Data Product" data-node-id="53:208">
        <div className="absolute inset-[0_4.52%_0_5.56%]" data-name="Vector" data-node-id="I53:208;179871:1144">
          <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 21.583 24" width="21.583">
            <path d="M9.83932 21.6098V12.5469L1.90435 7.95195V16.7951C1.90435 16.8602 1.92063 16.9213 1.9532 16.9783C1.98574 17.0352 2.03457 17.0841 2.09968 17.1248L9.83932 21.6098ZM11.7436 21.6098L19.4833 17.1248C19.5484 17.0841 19.5972 17.0352 19.6298 16.9783C19.6623 16.9213 19.6786 16.8602 19.6786 16.7951V7.95195L11.7436 12.5469V21.6098ZM10.7915 10.9062L18.6312 6.37477L10.9868 1.95317C10.9217 1.91248 10.8566 1.89213 10.7915 1.89213C10.7264 1.89213 10.6613 1.91248 10.5962 1.95317L2.95173 6.37477L10.7915 10.9062ZM1.14752 18.7972C0.786172 18.5888 0.504587 18.3105 0.302765 17.9622C0.100921 17.6138 0 17.2313 0 16.8147V7.18534C0 6.76866 0.100921 6.38616 0.302765 6.03785C0.504587 5.68952 0.786172 5.41118 1.14752 5.20284L9.64396 0.31251C10.0053 0.10417 10.3878 0 10.7915 0C11.1951 0 11.5776 0.10417 11.939 0.31251L20.4354 5.20284C20.7968 5.41118 21.0784 5.68952 21.2802 6.03785C21.482 6.38616 21.583 6.76866 21.583 7.18534V16.8147C21.583 17.2313 21.482 17.6138 21.2802 17.9622C21.0784 18.3105 20.7968 18.5888 20.4354 18.7972L11.939 23.6875C11.5776 23.8958 11.1951 24 10.7915 24C10.3878 24 10.0053 23.8958 9.64396 23.6875L1.14752 18.7972Z" fill="#1C2A4C" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TextDesktop3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0" data-name="Text" data-node-id="53:209">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="53:210">
        <h4 className="block leading-[1.2]">{`Product & Subscription`}</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="53:211">
        <p className="leading-[1.45]">Users prefer experiences that feel familiar.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[414px]" data-node-id="53:212">
        <p className="leading-[1.45] mb-0 whitespace-pre-wrap">To make the experience intuitive, we introduced two concepts users could easily relate to:</p>
        <p className="leading-[1.45] mb-0 whitespace-pre-wrap">​</p>
        <ul className="leading-[1.45] list-disc mb-0">
          <li className="mb-0 ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Data Product</span>
            {` – A ready-to-use collection of data designed for common business and analytics needs.`}
          </li>
          <li className="ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Subscription</span>
            <span>
              {` – A straightforward way to get time-limited access to those products.`}
              <br aria-hidden />
              <br aria-hidden />
            </span>
          </li>
        </ul>
        <p className="leading-[1.45] whitespace-pre-wrap">This approach replaced the overwhelming task of browsing countless datasets with a simple, familiar flow: choose a product and subscribe.</p>
      </div>
    </div>
  );
}

function ContentDesktop4() {
  return (
    <div className="flex flex-row items-center self-stretch" data-node-id="53:206">
      <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[414px]" data-name="Content">
        <Frame3Desktop2 />
        <TextDesktop3 />
      </div>
    </div>
  );
}

function Feature23Desktop() {
  return (
    <section className="bg-[#f7f7f7] content-stretch flex gap-[64px] items-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 23" data-node-id="53:205">
      <ContentDesktop4 />
      <div aria-hidden className="flex-[1_0_0] h-[351px] min-w-px relative" role="presentation" data-name="Image" data-node-id="53:213">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage3} />
      </div>
    </section>
  );
}

function Frame3Desktop3() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="25:1500">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="FileText" data-node-id="25:1501">
        <div className="absolute inset-[0_10.72%_0_10.71%]" data-name="Vector" data-node-id="I25:1501;806:8765">
          <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 18.8571 24" width="18.8571">
            <path d="M18.6054 6.01607L12.8411 0.251786C12.6804 0.0910715 12.4634 0 12.2357 0H0.857143C0.383036 0 0 0.383036 0 0.857143V23.1429C0 23.617 0.383036 24 0.857143 24H18C18.4741 24 18.8571 23.617 18.8571 23.1429V6.62411C18.8571 6.39643 18.7661 6.17679 18.6054 6.01607ZM16.8804 7.01786H11.8393V1.97679L16.8804 7.01786ZM16.9286 22.0714H1.92857V1.92857H10.0179V7.71429C10.0179 8.01265 10.1364 8.2988 10.3474 8.50978C10.5583 8.72076 10.8445 8.83929 11.1429 8.83929H16.9286V22.0714ZM9.21429 14.8393H4.28572C4.16786 14.8393 4.07143 14.9357 4.07143 15.0536V16.3393C4.07143 16.4571 4.16786 16.5536 4.28572 16.5536H9.21429C9.33214 16.5536 9.42857 16.4571 9.42857 16.3393V15.0536C9.42857 14.9357 9.33214 14.8393 9.21429 14.8393ZM4.07143 11.4107V12.6964C4.07143 12.8143 4.16786 12.9107 4.28572 12.9107H14.5714C14.6893 12.9107 14.7857 12.8143 14.7857 12.6964V11.4107C14.7857 11.2929 14.6893 11.1964 14.5714 11.1964H4.28572C4.16786 11.1964 4.07143 11.2929 4.07143 11.4107Z" fill="black" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TextDesktop4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0" data-name="Text" data-node-id="25:1502">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="25:1503">
        <h4 className="block leading-[1.2]">Forms</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="25:1504">
        <p className="leading-[1.45]">Data-heavy forms need more space.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[414px]" data-node-id="25:1505">
        <p className="leading-[1.45]">Handling multiple forms was a major part of this project. To streamline design and development, I crafted a scalable form template that accommodated our complex use cases.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[414px]" data-node-id="25:1506">
        <ul className="leading-[1.45] list-disc">
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Step navigation in left panel</span>
            {` – Placed on the left side to allow plenty of room for multiple steps, unlike a top header with limited horizontal space.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Clear main area</span>
            {` – The main content area occupies the rest of the screen. I intentionally removed extra sections and decorations to maximize space for various inputs and even tables.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Accessible actions</span>
            {` – Exit and Save buttons are always visible in the header for quick access.`}
          </li>
          <li className="mb-[8px] ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Instructions</span>
            {` – A dedicated link provides detailed instructions and related documents for user guidance.`}
          </li>
          <li className="ms-[21px]">
            <span className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold not-italic">Summary page</span>
            {` – Displays all entered information in a table format, making it easy to review before submission.`}
          </li>
        </ul>
      </div>
    </div>
  );
}

function ContentDesktop5() {
  return (
    <div className="flex flex-row items-center self-stretch" data-node-id="25:1499">
      <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[500px]" data-name="Content">
        <Frame3Desktop3 />
        <TextDesktop4 />
      </div>
    </div>
  );
}

function Feature9Desktop() {
  return (
    <section className="bg-white content-stretch flex gap-[64px] items-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 9" data-node-id="17:480">
      <ContentDesktop5 />
      <div aria-hidden className="flex-[1_0_0] h-[456px] min-w-px relative shadow-[0px_4px_4px_0px_#00000040]" role="presentation" data-name="Image" data-node-id="17:486">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
    </section>
  );
}

function Frame3Desktop4() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="72:329">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Audit" data-node-id="72:330">
        <div className="absolute inset-[1.32%_8.03%_1.36%_8.04%]" data-name="Vector" data-node-id="I72:330;806:8405">
          <svg className="absolute block inset-0 size-full" fill="none" height="23.3571" preserveAspectRatio="none" viewBox="0 0 20.1429 23.3571" width="20.1429">
            <path d="M4.28571 4.66071C4.16786 4.66071 4.07143 4.75714 4.07143 4.875V6.16071C4.07143 6.27857 4.16786 6.375 4.28571 6.375H14.5714C14.6893 6.375 14.7857 6.27857 14.7857 6.16071V4.875C14.7857 4.75714 14.6893 4.66071 14.5714 4.66071H4.28571ZM9.21429 8.51786H4.28571C4.16786 8.51786 4.07143 8.61429 4.07143 8.73214V10.0179C4.07143 10.1357 4.16786 10.2321 4.28571 10.2321H9.21429C9.33214 10.2321 9.42857 10.1357 9.42857 10.0179V8.73214C9.42857 8.61429 9.33214 8.51786 9.21429 8.51786ZM7.92857 20.7857H1.92857V1.92857H16.9286V10.5C16.9286 10.6179 17.025 10.7143 17.1429 10.7143H18.6429C18.7607 10.7143 18.8571 10.6179 18.8571 10.5V0.857143C18.8571 0.383036 18.4741 0 18 0H0.857143C0.383036 0 0 0.383036 0 0.857143V21.8571C0 22.3313 0.383036 22.7143 0.857143 22.7143H7.92857C8.04643 22.7143 8.14286 22.6179 8.14286 22.5V21C8.14286 20.8821 8.04643 20.7857 7.92857 20.7857ZM19.7143 18.4286H15.8571V17.4482C17.0973 17.0786 18 15.9321 18 14.5714C18 12.9134 16.658 11.5714 15 11.5714C13.342 11.5714 12 12.9134 12 14.5714C12 15.9295 12.9027 17.0786 14.1429 17.4482V18.4286H10.2857C10.05 18.4286 9.85714 18.6214 9.85714 18.8571V22.9286C9.85714 23.1643 10.05 23.3571 10.2857 23.3571H19.7143C19.95 23.3571 20.1429 23.1643 20.1429 22.9286V18.8571C20.1429 18.6214 19.95 18.4286 19.7143 18.4286ZM13.6607 14.5714C13.6607 13.8321 14.2607 13.2321 15 13.2321C15.7393 13.2321 16.3393 13.8321 16.3393 14.5714C16.3393 15.3107 15.7393 15.9107 15 15.9107C14.2607 15.9107 13.6607 15.3107 13.6607 14.5714ZM18.4821 21.6964H11.5179V20.0893H18.4821V21.6964Z" fill="black" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame19419Desktop1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="222:23839">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="222:23840">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I222:23840;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={48} />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap" data-node-id="222:23842">
        Hours
      </p>
    </div>
  );
}

function ContentDesktop8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="222:23837">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[14px] text-white" data-node-id="222:23838">
        Reduced the approval time from 2+ weeks to under 48 hours
      </p>
      <Frame19419Desktop1 />
    </div>
  );
}

function AlertDesktop1() {
  return (
    <div className="bg-[#3a63ec] max-w-[1000px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="222:23836">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentDesktop8 />
      </div>
    </div>
  );
}

function TextDesktop5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="72:331">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="72:332">
        <h4 className="block leading-[1.2]">Governance</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="72:333">
        <p className="leading-[1.45]">Governance keeps data trustworthy and compliant.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="72:334">
        <p className="leading-[1.45] mb-0">
          Dealing with sensitive data requires a strong governance process. We introduced several approval workflows to validate data before it enters the catalog and to manage access permissions for different user roles.
          <br aria-hidden />
          <br aria-hidden />
          On the Approval page, I wanted to give users a simple way to understand the full approval picture. I organized all teams into a single expandable table, where each team appears as a collapsible row. This lets users see the overall status at a glance and expand individual rows to dive into details only when they need them.
        </p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">We also added a dedicated dashboard to surface the most important items and give users a quick snapshot of basic stats.</p>
      </div>
      <AlertDesktop1 />
    </div>
  );
}

function ContentDesktop7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="72:328">
      <Frame3Desktop4 />
      <TextDesktop5 />
    </div>
  );
}

function ContentDesktop6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[500px]" data-name="Content" data-node-id="72:327">
      <ContentDesktop7 />
    </div>
  );
}

function Feature29Desktop() {
  return (
    <section className="bg-[#e2eaff] content-stretch flex gap-[64px] items-start pb-[64px] pt-[120px] px-[64px] relative shrink-0 w-[1280px]" data-name="Feature 29" data-node-id="72:326">
      <ContentDesktop6 />
      <div aria-hidden className="flex-[1_0_0] h-[475px] min-w-px relative" role="presentation" data-name="Image" data-node-id="72:335">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage5} />
      </div>
    </section>
  );
}

function Feature24Desktop() {
  return (
    <section className="bg-[#e2eaff] content-stretch flex flex-col items-center justify-center pb-[120px] pt-[64px] px-[64px] relative shrink-0 w-[1280px]" data-name="Feature 24" data-node-id="54:294">
      <div aria-hidden className="h-[585px] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-[1000px]" role="presentation" data-name="Image" data-node-id="54:295">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage6} />
      </div>
    </section>
  );
}

function Frame3Desktop5() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="25:1763">
      <div className="relative shrink-0 size-[24px]" data-name="image 9" data-node-id="28:2011">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
      </div>
    </div>
  );
}

function TextDesktop6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0" data-name="Text" data-node-id="25:1765">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="25:1766">
        <h4 className="block leading-[1.2]">AI Feature: Chat</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="72:491">
        <p className="leading-[1.45]">LLMs are everywhere.</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[414px] whitespace-pre-wrap" data-node-id="25:1768">
        <p className="leading-[1.45] mb-0">A conversational assistant that helps users find specific data and explains workflows. Users can also open the chat from a selected data product to ask product-specific questions.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">After exploring different options, I recommended using a drawer because it allows users to open the chat on any catalog page without losing context.</p>
      </div>
    </div>
  );
}

function ContentDesktop9() {
  return (
    <div className="flex flex-row items-center self-stretch" data-node-id="25:1762">
      <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[484px]" data-name="Content">
        <Frame3Desktop5 />
        <TextDesktop6 />
      </div>
    </div>
  );
}

function Frame5Desktop() {
  return (
    <div className="bg-[#e2eaff] content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[16px] relative" data-node-id="63:37">
      <div className="h-[750px] relative shrink-0 w-[333.203px]" data-name="image 10" data-node-id="63:31">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage10} />
      </div>
    </div>
  );
}

function Feature14Desktop() {
  return (
    <section className="bg-white content-stretch flex gap-[64px] items-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 14" data-node-id="25:1761">
      <ContentDesktop9 />
      <Frame5Desktop />
    </section>
  );
}

function Frame3Desktop6() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="28:2100">
      <div className="relative shrink-0 size-[24px]" data-name="image 9" data-node-id="28:2101">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
      </div>
    </div>
  );
}

function Frame19419Desktop2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="223:24750">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="223:24751">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I223:24751;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={80} suffix="%" />
    </div>
  );
}

function ContentDesktop11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="223:24748">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[14px] text-white" data-node-id="223:24749">
        Reduced the time required for data owners to document new datasets by 80%
      </p>
      <Frame19419Desktop2 />
    </div>
  );
}

function AlertDesktop2() {
  return (
    <div className="bg-[#3a63ec] max-w-[1000px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="223:24747">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentDesktop11 />
      </div>
    </div>
  );
}

function TextDesktop7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative" data-name="Text" data-node-id="28:2102">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="28:2103">
        <h4 className="block leading-[1.2]">AI Feature: Data Enrichment</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="28:2104">
        <p className="leading-[1.45]">Give me suggestions and I will review.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="28:2105">
        <p className="leading-[1.45] mb-0">This feature helps data owners improve dataset quality by suggesting field values and relevant tags.</p>
        <p className="leading-[1.45] mb-0">​</p>
        <p className="leading-[1.45]">We also created a review workflow where users can quickly review all suggestions and accept or reject them in bulk.</p>
      </div>
      <AlertDesktop2 />
    </div>
  );
}

function ContentDesktop10() {
  return (
    <div className="flex flex-row items-center self-stretch" data-node-id="28:2099">
      <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[500px]" data-name="Content">
        <Frame3Desktop6 />
        <TextDesktop7 />
      </div>
    </div>
  );
}

function Frame4Desktop() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[604px]" data-node-id="28:2152">
      <div aria-hidden className="h-[295px] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="28:2155">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

function Feature17Desktop() {
  return (
    <section className="bg-[#f7f7f7] content-stretch flex gap-[64px] items-center pb-[60px] pt-[120px] px-[64px] relative shrink-0 w-[1280px]" data-name="Feature 17" data-node-id="28:2098">
      <ContentDesktop10 />
      <Frame4Desktop />
    </section>
  );
}

function Frame3Desktop7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-node-id="177:170">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="PlayCircle" data-node-id="177:191">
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
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="177:168">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.02em] whitespace-nowrap" data-node-id="176:160">
        <h4 className="block leading-[1.2]">Figma Make Prototype</h4>
      </div>
      <Frame3Desktop7 />
    </div>
  );
}

function TextDesktop8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text" data-node-id="115:176">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] whitespace-nowrap" data-node-id="115:179">
        <p className="leading-[1.45]">I built this prototype in Figma Make to test a feature that lets users review AI-generated table field values.</p>
      </div>
    </div>
  );
}

function ContentDesktop12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content" data-node-id="115:173">
      <TextDesktop8 />
    </div>
  );
}

function Feature33Desktop() {
  return (
    <section className="bg-[#f7f7f7] content-stretch flex flex-col gap-[16px] items-start justify-center pb-[120px] pt-[60px] px-[64px] relative shrink-0 w-[1280px]" data-name="Feature 33" data-node-id="115:172">
      <Frame19412Desktop />
      <div className="aspect-[1152/531] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-name="Image" data-node-id="115:181"><a className="absolute inset-0 block" href="/prototype-1" aria-label="Open data catalog prototype preview"><SiteVideo src="/portfolio-video/17fda47ed2e9b89668299ba1d0ea27f0fd8b77b8.mp4" poster="/portfolio-media/290-441.webp" label="" crop={[0, 0.12803497910499573, 1, 0.819444477558136]} /></a></div>
      <ContentDesktop12 />
    </section>
  );
}

function Frame3Desktop8() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="92:21">
      <div className="relative shrink-0 size-[24px]" data-name="image 9" data-node-id="92:22">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
      </div>
    </div>
  );
}

function TextDesktop9() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start leading-[0] not-italic relative shrink-0" data-name="Text" data-node-id="92:23">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="92:24">
        <h4 className="block leading-[1.2]">AI Feature: Approval</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="92:25">
        <p className="leading-[1.45]">Looks like I can approve this one!</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[414px]" data-node-id="92:26">
        <p className="leading-[1.45] whitespace-pre-wrap">
          AI suggests a decision and points users to the exact areas that deserve attention.
          <br aria-hidden />
          <br aria-hidden />
          Users can also dive deeper to see which specific fields were highlighted by AI and review comments explaining the reasoning behind each suggestion.
        </p>
      </div>
    </div>
  );
}

function ContentDesktop13() {
  return (
    <div className="flex flex-row items-center self-stretch" data-node-id="92:20">
      <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[484px]" data-name="Content">
        <Frame3Desktop8 />
        <TextDesktop9 />
      </div>
    </div>
  );
}

function Feature32Desktop() {
  return (
    <section className="bg-[#f7f7f7] content-stretch flex gap-[64px] items-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 32" data-node-id="92:19">
      <ContentDesktop13 />
      <div aria-hidden className="h-[535px] relative shrink-0 w-[478px]" role="presentation" data-name="Image" data-node-id="92:27">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage8} />
      </div>
    </section>
  );
}

function Frame3Desktop9() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="65:41">
      <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="65:110">
        <div className="flex-none rotate-90">
          <div className="overflow-clip relative size-[24px]" data-name="Partition">
            <div className="absolute inset-[8.94%_5.36%]" data-name="Vector" data-node-id="I65:110;806:9049">
              <svg className="absolute block inset-0 size-full" fill="none" height="19.7089" preserveAspectRatio="none" viewBox="0 0 21.4286 19.7089" width="21.4286">
                <path d="M14.1589 7.65536H21.0455C21.2571 7.65536 21.4286 7.48393 21.4286 7.27232V0.383036C21.4286 0.171429 21.2571 0 21.0455 0H14.1589C13.9473 0 13.7759 0.171429 13.7759 0.383036V2.87143H10.1411C10.0366 2.87143 9.95089 2.95714 9.95089 3.06161V8.99464H7.65536V6.40982C7.65536 6.19821 7.48393 6.02679 7.27232 6.02679H0.383036C0.171429 6.02679 0 6.19821 0 6.40982V13.2991C0 13.5107 0.171429 13.6821 0.383036 13.6821H7.26964C7.48125 13.6821 7.65268 13.5107 7.65268 13.2991V10.7143H9.94821V16.6473C9.94821 16.7518 10.0339 16.8375 10.1384 16.8375H13.7732V19.3259C13.7732 19.5375 13.9446 19.7089 14.1563 19.7089H21.0429C21.2545 19.7089 21.4259 19.5375 21.4259 19.3259V12.442C21.4259 12.2304 21.2545 12.0589 21.0429 12.0589H14.1589C13.9473 12.0589 13.7759 12.2304 13.7759 12.442V15.1205H11.6705V4.59375H13.7759V7.27232C13.7759 7.48393 13.9473 7.65536 14.1589 7.65536ZM15.592 1.81875H19.6098V5.83929H15.592V1.81875ZM5.83661 11.8661H1.81875V7.84821H5.83661V11.8661ZM15.592 13.8777H19.6098V17.8982H15.592V13.8777Z" fill="black" fillOpacity="0.85" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextDesktop10() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start leading-[0] min-w-px not-italic relative" data-name="Text" data-node-id="65:43">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="65:44">
        <h4 className="block leading-[1.2]">Visualizing Complexity</h4>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="65:45">
        <p className="leading-[1.45]">{`I love diagrams. `}</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular','Noto_Sans:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[min-content] whitespace-pre-wrap" data-node-id="65:46">
        <p className="leading-[1.45] mb-0">{`While solution architects define scenarios and edge cases, I often created diagrams to visualize these complexities. `}</p>
        <p className="leading-[1.45] mb-0">{`This approach helps teams quickly grasp relationships and dependencies without digging through lengthy documentation. `}</p>
        <p className="leading-[1.45]">​</p>
      </div>
    </div>
  );
}

function ContentDesktop14() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Content" data-node-id="65:40">
      <Frame3Desktop9 />
      <TextDesktop10 />
    </div>
  );
}

function Feature26Desktop() {
  return (
    <section className="bg-white content-stretch flex flex-col gap-[64px] items-start justify-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 26" data-node-id="65:39">
      <ContentDesktop14 />
      <div aria-hidden className="aspect-[1152/505] relative shrink-0 w-full" role="presentation" data-name="Image" data-node-id="65:48">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage9} />
      </div>
    </section>
  );
}

function Frame3Desktop10() {
  return (
    <div className="content-stretch flex items-center py-[8px] relative shrink-0" data-node-id="85:75">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Experiment" data-node-id="85:76">
        <div className="absolute inset-[5.13%_8.56%_5.36%_8.56%]" data-name="Vector" data-node-id="I85:76;806:8669">
          <svg className="absolute block inset-0 size-full" fill="none" height="21.4821" preserveAspectRatio="none" viewBox="0 0 19.8924 21.4821" width="19.8924">
            <path d="M9.94554 9.69643C9.94554 9.98059 10.0584 10.2531 10.2593 10.454C10.4603 10.655 10.7328 10.7679 11.017 10.7679C11.3011 10.7679 11.5736 10.655 11.7746 10.454C11.9755 10.2531 12.0884 9.98059 12.0884 9.69643C12.0884 9.41227 11.9755 9.13975 11.7746 8.93882C11.5736 8.73788 11.3011 8.625 11.017 8.625C10.7328 8.625 10.4603 8.73788 10.2593 8.93882C10.0584 9.13975 9.94554 9.41227 9.94554 9.69643ZM19.7759 19.1491L14.8821 6.48214V1.82143H16.8027V0H3.08839V1.82143H5.00893V6.48214L0.115179 19.1491C0.0401787 19.3473 0 19.5563 0 19.7679C0 20.7134 0.76875 21.4821 1.71429 21.4821H18.1768C18.3884 21.4821 18.5973 21.442 18.7955 21.367C19.6795 21.0268 20.1187 20.033 19.7759 19.1491V19.1491ZM6.83036 6.82232V1.875H13.0607V6.82232L15.4955 13.125C14.9411 12.983 14.3679 12.9107 13.7839 12.9107C12.1446 12.9107 10.5911 13.4866 9.35625 14.5179C8.44489 15.2792 7.29466 15.6955 6.10714 15.6938C5.23125 15.6938 4.39018 15.4714 3.64821 15.0589L6.83036 6.82232V6.82232ZM1.86964 19.6607L2.98661 16.7732C3.94286 17.258 5.00625 17.5179 6.10982 17.5179C7.74911 17.5179 9.30268 16.942 10.5375 15.9107C11.4455 15.1554 12.5813 14.7348 13.7866 14.7348C14.7241 14.7348 15.6187 14.9893 16.4009 15.4607L18.0214 19.6607H1.86964Z" fill="black" fillOpacity="0.85" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame19419Desktop3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="223:30053">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="BarChart" data-node-id="223:30054">
        <div className="absolute inset-[10.72%_7.14%_10.71%_7.14%]" data-name="Vector" data-node-id="I223:30054;806:8112">
          <svg className="absolute block inset-0 size-full" fill="none" height="25.1429" preserveAspectRatio="none" viewBox="0 0 27.4286 25.1429" width="27.4286">
            <path d="M27.1429 22.5714H2.57143V0.285714C2.57143 0.128571 2.44286 0 2.28571 0H0.285714C0.128571 0 0 0.128571 0 0.285714V24.8571C0 25.0143 0.128571 25.1429 0.285714 25.1429H27.1429C27.3 25.1429 27.4286 25.0143 27.4286 24.8571V22.8571C27.4286 22.7 27.3 22.5714 27.1429 22.5714ZM5.71429 19.7143H7.71429C7.87143 19.7143 8 19.5857 8 19.4286V14.2857C8 14.1286 7.87143 14 7.71429 14H5.71429C5.55714 14 5.42857 14.1286 5.42857 14.2857V19.4286C5.42857 19.5857 5.55714 19.7143 5.71429 19.7143ZM11.1429 19.7143H13.1429C13.3 19.7143 13.4286 19.5857 13.4286 19.4286V8C13.4286 7.84286 13.3 7.71429 13.1429 7.71429H11.1429C10.9857 7.71429 10.8571 7.84286 10.8571 8V19.4286C10.8571 19.5857 10.9857 19.7143 11.1429 19.7143ZM16.5714 19.7143H18.5714C18.7286 19.7143 18.8571 19.5857 18.8571 19.4286V10.7857C18.8571 10.6286 18.7286 10.5 18.5714 10.5H16.5714C16.4143 10.5 16.2857 10.6286 16.2857 10.7857V19.4286C16.2857 19.5857 16.4143 19.7143 16.5714 19.7143ZM22 19.7143H24C24.1571 19.7143 24.2857 19.5857 24.2857 19.4286V5.14286C24.2857 4.98571 24.1571 4.85714 24 4.85714H22C21.8429 4.85714 21.7143 4.98571 21.7143 5.14286V19.4286C21.7143 19.5857 21.8429 19.7143 22 19.7143Z" fill="white" id="Vector" />
          </svg>
        </div>
      </div>
      <Metric value={350} from={100} suffix="%" />
    </div>
  );
}

function ContentDesktop16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px relative" data-name="content" data-node-id="223:30051">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[14px] text-white" data-node-id="223:30052">
        Scaled the Data Catalog user base by 350% over 3 years
      </p>
      <Frame19419Desktop3 />
    </div>
  );
}

function AlertDesktop3() {
  return (
    <div className="bg-[#3a63ec] max-w-[414px] relative rounded-[8px] shrink-0 w-full" data-name="Alert" data-node-id="223:30050">
      <div className="content-stretch flex items-start max-w-[inherit] px-[16px] py-[12px] relative size-full">
        <ContentDesktop16 />
      </div>
    </div>
  );
}

function TextDesktop11() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Text" data-node-id="85:77">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-black tracking-[-0.02em] w-[489px]" data-node-id="85:78">
        <h4 className="block leading-[1.2]">Research</h4>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#000000bf] text-[18px] w-[min-content]" data-node-id="85:79">
        <p className="leading-[1.45]">We needed answers, not assumptions.</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#000000bf] text-[14px] tracking-[-0.01em] w-[414px] whitespace-pre-wrap" data-node-id="85:80">
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">Interviews</p>
        <p className="leading-[1.45] mb-0">{`Interviews are one of my favorite research methods. I often organized or joined sessions with internal users to understand their goals early on or to get feedback on initial Figma concepts. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="mb-0">
          <span className="[word-break:break-word] font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] not-italic">{`Competitor analysis `}</span>
          <span className="leading-[1.45]">{` `}</span>
        </p>
        <p className="leading-[1.45] mb-0">{`I systematically analyzed other data catalogs to understand common patterns and best practices. Adopting well-established solutions is essential—especially when the company’s primary focus isn’t on building a data catalog from scratch. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">Surveys</p>
        <p className="leading-[1.45] mb-0">{`We collected dozens of survey responses through the homepage. Thankfully, my colleagues organized the data, so I focused on drawing conclusions and applying them to the designs. `}</p>
        <p className="leading-[1.45] mb-0">{` `}</p>
        <p className="font-['Inter:Bold','Noto_Sans:Bold','Noto_Sans:Regular',sans-serif] font-bold leading-[1.45] mb-0">{`Behavioral data `}</p>
        <p className="leading-[1.45] mb-0">{`Our developers collected extensive usage data and set up a customizable dashboard. Sometimes I asked them to add custom trackers to specific UI elements, which helped capture more detailed interaction patterns. `}</p>
        <p className="leading-[1.45]">{` `}</p>
      </div>
      <AlertDesktop3 />
    </div>
  );
}

function ContentDesktop15() {
  return (
    <div className="flex flex-row items-center self-stretch" data-node-id="85:74">
      <div className="content-stretch flex gap-[8px] h-full items-start relative shrink-0 w-[484px]" data-name="Content">
        <Frame3Desktop10 />
        <TextDesktop11 />
      </div>
    </div>
  );
}

function Feature31Desktop() {
  return (
    <section className="bg-[#f7f7f7] content-stretch flex gap-[64px] items-center px-[64px] py-[120px] relative shrink-0 w-[1280px]" data-name="Feature 31" data-node-id="85:20">
      <ContentDesktop15 />
      <div aria-hidden className="flex-[1_0_0] h-[607px] min-w-px relative" role="presentation" data-name="Image" data-node-id="85:99">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[130.48%] left-[0.31%] max-w-none top-0 w-[99.39%]" src={imgImage11} />
        </div>
      </div>
    </section>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#ececec] content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-3_681" data-height="11181.744140625" data-name="Desktop" data-node-id="3:681" data-width="1280">
      <ButtonDesktop />
      <Hero11Desktop />
      <Feature30Desktop />
      <Feature20Desktop />
      <Feature5Desktop />
      <Feature23Desktop />
      <Feature9Desktop />
      <Feature29Desktop />
      <Feature24Desktop />
      <Feature14Desktop />
      <Feature17Desktop />
      <Feature33Desktop />
      <Feature32Desktop />
      <Feature26Desktop />
      <Feature31Desktop />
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
