// Adapted from the Figma Sites archive (192:366).
import { SiteVideo, Carousel } from './interactions';
import { useActiveBreakpoint } from "./breakpoint";
const imgImage81 = "/assets/c09b7a4c7da0bab2fb33ea86140213021fbe5d71.png";
const img623A7Fe26C427078Fa42B06APr11 = "/assets/9aa6c92dd8ac7054840003efa1c9a14ccf16c14b.png";
const img623A7F350A61185D69A8F462Pr21 = "/assets/ef57c94e4fd0451292e6c63d8f1fe86bb3179241.png";
const img623A7F355333Aa08E3450715Pr31 = "/assets/c2204aca257902ea30c4dd6d28f3ac41fa127acb.png";
const img623A7F357E0Acf08622C1D9CPr41 = "/assets/38adf0d0f72627e0df592a4ee6e1d60b20547366.png";
const imgRectangle3390 = "/assets/6b99df382007361d336102b762fd2c75f5ed17d8.png";
const imgImage86 = "/assets/7bbeecb10048d963289e37bbb6862ed571e68b72.png";
const imgRectangle3391 = "/assets/2761942ef1616a988e6510beff02a58e6d6eda65.png";
const imgRectangle3392 = "/assets/7e352bc79d8854083fd6ea7052d435eb516ac721.png";

function WrapperMobile() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I211:12420;154:985">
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
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I211:12420;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperMobile />
      </div>
    </div>
  );
}

function ButtonMobile() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[10px] rounded-[360px] top-[10px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="211:12420">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperMobile />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I211:12420;152:4098">
            Back
          </p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a]" />
    </a>
  );
}

function Frame19417Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="206:234">
      <div className="h-[62px] relative shrink-0 w-[260px]" data-name="image 81" data-node-id="206:233">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage81} />
      </div>
    </div>
  );
}

function SectionMobile() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-name="Section" data-node-id="192:495">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center pb-[24px] px-[16px] relative size-full">
          <Frame19417Mobile />
        </div>
      </div>
    </div>
  );
}

function Frame19418Mobile() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-node-id="206:317">
      <div className="aspect-[924/1040] flex-[1_0_0] min-w-px relative" data-name="623a7fe26c427078fa42b06a_PR 1 1" data-node-id="206:318">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7Fe26C427078Fa42B06APr11} />
      </div>
      <div className="aspect-[1160/2722] flex-[1_0_0] min-w-px relative" data-name="623a7f350a61185d69a8f462_PR 2 1" data-node-id="206:319">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7F350A61185D69A8F462Pr21} />
      </div>
      <div className="aspect-[844/1790] flex-[1_0_0] min-w-px relative" data-name="623a7f355333aa08e3450715_PR 3 1" data-node-id="206:320">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7F355333Aa08E3450715Pr31} />
      </div>
      <div className="aspect-[1545/1559] flex-[1_0_0] min-w-px relative" data-name="623a7f357e0acf08622c1d9c_PR 4 1" data-node-id="206:321">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7F357E0Acf08622C1D9CPr41} />
      </div>
    </div>
  );
}

function SectionMobile1() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="205:2846">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center pt-[24px] px-[16px] relative size-full">
          <Frame19418Mobile />
        </div>
      </div>
    </div>
  );
}

function Group19361Mobile() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[60px] place-items-start relative row-1" data-node-id="206:251">
      <ol className="[word-break:break-word] block col-1 font-['Inter:Regular',sans-serif] font-normal list-decimal mt-0 not-italic relative row-1 text-[18px] text-black w-[343px]" data-node-id="206:252">
        <li className="mb-0 ms-[27px]">
          <span className="leading-[1.5]">I had to create a design library of all components in Figma that will be used for designing company’s interal tools.</span>
        </li>
        <li className="mb-0 ms-[27px]">
          <span className="leading-[1.5]">I had to use the existing style guide and try to avoid creating new styles.</span>
        </li>
        <li className="ms-[27px]">
          <span className="leading-[1.5]">The desing system is targeted at web tools, which will also have mobile versions.</span>
        </li>
      </ol>
    </div>
  );
}

function Group19360Mobile() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="206:249">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center ml-0 mt-0 not-italic relative row-1 text-[30px] text-black tracking-[-0.035em] uppercase whitespace-nowrap" data-node-id="206:250">
        <p className="leading-none">Requirements</p>
      </div>
      <Group19361Mobile />
    </div>
  );
}

function Frame19415Mobile() {
  return (
    <div className="bg-black h-[60px] relative shrink-0 w-full" data-node-id="206:254">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.035em] uppercase whitespace-nowrap" data-node-id="206:255">
            <p className="leading-none">Structure</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413Mobile() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="206:256">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="206:257">
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">All related components are placed in a separate frame. This allows convinient browsing of the library which is shared with all designers.</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">On the picture you can see list of assets in the left sidebar. Designer has selected “Drop-down” which containes following components:</p>
          <ul className="list-disc">
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Drop-down</span>
            </li>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">{`Drop-down with label `}</span>
            </li>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Drop-down item</span>
            </li>
            <li className="ms-[24px]">
              <span className="leading-[1.5]">Drop-dwon list</span>
            </li>
          </ul>
        </div>
        <div className="aspect-[311/194] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-full" data-node-id="206:258">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[96.85%] left-[-0.53%] max-w-none top-[1.32%] w-[100.53%]" src={imgRectangle3390} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19414Mobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="206:253">
      <Frame19415Mobile />
      <Frame19413Mobile />
    </div>
  );
}

function SectionMobile2() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="206:248">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[64px] items-center px-[16px] py-[64px] relative size-full">
          <Group19360Mobile />
          <Frame19414Mobile />
        </div>
      </div>
    </div>
  );
}

function Frame19415Mobile1() {
  return (
    <div className="bg-black h-[60px] relative shrink-0 w-full" data-node-id="193:3408">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.035em] uppercase whitespace-nowrap" data-node-id="193:3409">
            <p className="leading-none">Variants of a component</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413Mobile1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="193:3410">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="193:3411">
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">I have grouped all different versions of the same component using Figma’s variants feature.</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">On this example the component “Button” has 4 different properties with different values:</p>
          <ol className="list-decimal mb-0">
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">State</span>
            </li>
            <ol className="list-[lower-alpha] mb-0">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Rest</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Hover</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Pressed</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Disabled</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Focused</span>
              </li>
            </ol>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Style</span>
            </li>
            <ol className="list-[lower-alpha] mb-0">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Primary</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Secondary</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Dark background</span>
              </li>
            </ol>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Size</span>
            </li>
            <ol className="list-[lower-alpha] mb-0">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Medium</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Large</span>
              </li>
            </ol>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Icon</span>
            </li>
            <ol className="list-[lower-alpha]">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">On</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Off</span>
              </li>
            </ol>
          </ol>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] whitespace-pre-wrap">By selecting different combianations of these properties designer can choose one of 60 variants of the same button.</p>
        </div>
        <div className="aspect-[1058/1216] relative shrink-0 w-full" data-name="image 86" data-node-id="227:152">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage86} />
        </div>
      </div>
    </div>
  );
}

function Frame19414Mobile1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[343px]" data-node-id="193:3407">
      <Frame19415Mobile1 />
      <Frame19413Mobile1 />
    </div>
  );
}

function SectionMobile3() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="193:3406">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19414Mobile1 />
        </div>
      </div>
    </div>
  );
}

function Frame19415Mobile2() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="193:3456">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[20px] text-white tracking-[-0.035em] uppercase" data-node-id="193:3457">
            <p className="leading-[1.2]">Interactions within a component</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413Mobile2() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="193:3458">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-black w-full whitespace-pre-wrap" data-node-id="193:3459">
          <p className="leading-[1.5] mb-0">{`I have also created some interactions within many components. `}</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">{`I used this technique to simulate hover states, checking checkboxes, clicking toggle buttons etc.  `}</p>
        </div>
        <div className="aspect-[311/178] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-node-id="194:3495"><SiteVideo src="/portfolio-video/d82b4e9e621cc74f626dac0ccc90017c3d421bef.mp4" poster="/portfolio-media/194-3495.webp" label="Design system component demonstration" /></div>
      </div>
    </div>
  );
}

function Frame19414Mobile2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[343px]" data-node-id="193:3455">
      <Frame19415Mobile2 />
      <Frame19413Mobile2 />
    </div>
  );
}

function SectionMobile4() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="193:3454">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19414Mobile2 />
        </div>
      </div>
    </div>
  );
}

function Frame19415Mobile3() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="194:4382">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[20px] text-white tracking-[-0.035em] uppercase" data-node-id="194:4383">
            <p className="leading-[1.2]">Responsive components</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413Mobile3() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="194:4384">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[18px] text-black w-full" data-node-id="194:4385">
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">Whenever possible, I created responsive components, so designers can easily modify the component based on their needs.</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">In this example the component is responsive in two ways:</p>
          <ul className="list-disc">
            <li className="mb-0 ms-[27px]">
              <span className="leading-[1.5]">You can change the widths of the component and the text is going to wrap inside.</span>
            </li>
            <li className="ms-[27px]">
              <span className="leading-[1.5]">You can change the length of the text inside and the widths of the component is going to stay, but the height will icrease.</span>
            </li>
          </ul>
        </div>
        <div className="aspect-[311/178] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-node-id="194:4386"><SiteVideo src="/portfolio-video/f5992fc0f6dd940fcf2b3ee27d363169c9c8efd3.mp4" poster="/portfolio-media/194-4386.webp" label="Design system component demonstration" /></div>
      </div>
    </div>
  );
}

function Frame19414Mobile3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[343px]" data-node-id="194:4381">
      <Frame19415Mobile3 />
      <Frame19413Mobile3 />
    </div>
  );
}

function SectionMobile5() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="194:4380">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19414Mobile3 />
        </div>
      </div>
    </div>
  );
}

function Frame19415Mobile4() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="194:5297">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[20px] text-white tracking-[-0.035em] uppercase" data-node-id="194:5298">
            <p className="leading-[1.2]">Icons</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413Mobile4() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="194:5299">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[18px] text-black w-full" data-node-id="194:5300">{`Some components have icons. I have connected a separate Figma library of icons to those components. Now designers can easily replace an icon within a component. The icon will also inherit the parent component’s style. `}</p>
        <div className="aspect-[311/178] relative shadow-[0px_4px_4px_0px_#00000040] shrink-0 w-full" data-node-id="194:5301"><SiteVideo src="/portfolio-video/e2eb3b3f9ef78ae06c1f7d181a93769f60825fee.mp4" poster="/portfolio-media/194-5301.webp" label="Design system component demonstration" /></div>
      </div>
    </div>
  );
}

function Frame19414Mobile4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[343px]" data-node-id="194:5296">
      <Frame19415Mobile4 />
      <Frame19413Mobile4 />
    </div>
  );
}

function SectionMobile6() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="194:5295">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19414Mobile4 />
        </div>
      </div>
    </div>
  );
}

function Frame19415Mobile5() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="194:6212">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[20px] text-white tracking-[-0.035em] uppercase" data-node-id="194:6213">
            <p className="leading-[1.2]">Accessibility</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413Mobile5() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="194:6214">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[18px] text-black w-full whitespace-pre-wrap" data-node-id="194:6215">
          <p className="leading-[1.5] mb-0">I made sure all components meet the contrast requirements. You can see on the screenshot that some variants of the radio buttons are highlighted in red, because they don’t have enough contrast. In this case this is acceptable, because those variants are “Disabled state”.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">For most components I have also created a “Focused state”, which indicates when a user has highlighted an element using a keyboard or voice (black border around the radio button.)</p>
        </div>
        <div className="aspect-[311/604] relative shrink-0 w-full" data-node-id="194:6258">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[107.78%] left-[-11.12%] max-w-none top-[-3.45%] w-[123.18%]" src={imgRectangle3391} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19414Mobile5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[343px]" data-node-id="194:6211">
      <Frame19415Mobile5 />
      <Frame19413Mobile5 />
    </div>
  );
}

function SectionMobile7() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="194:6210">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19414Mobile5 />
        </div>
      </div>
    </div>
  );
}

function Frame19415Mobile6() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="211:17732">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[20px] text-white tracking-[-0.035em] uppercase" data-node-id="211:17733">
            <p className="leading-[1.2]">complex components</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group19355Mobile() {
  return (
    <div className="grid-rows-[max-content] inline-grid place-items-start relative shrink-0 w-full" data-node-id="211:17776">
      <div className="bg-white col-1 h-[535.802px] ml-0 mt-0 relative rounded-[4px] row-1 shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] w-full" data-node-id="211:17777" />
      <div className="col-1 h-[535.802px] ml-0 mt-0 relative row-1 w-full" data-node-id="211:17778">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle3392} />
      </div>
    </div>
  );
}

function Frame19413Mobile6() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="211:17734">
      <div className="content-stretch flex flex-col gap-[24px] items-start leading-[0] p-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal not-italic relative shrink-0 text-[18px] text-black w-full whitespace-pre-wrap" data-node-id="211:17735">
          <p className="leading-[1.5] mb-0">I have created few complex componets for our design system.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5] mb-0">On this example you can see a data table component. Besided the data table itselft, there is a separate component for row states and a separate cell component.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5] mb-0">{`Using such components can save significant amount of time for the desingers and increase the productivity. `}</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">Modifying complex components might be not always straighforward. That’s why whenever necessary I would add coments or detailed instructions. In some cases I would even record an instructinal video like this one.</p>
        </div>
        <Group19355Mobile />
      </div>
    </div>
  );
}

function Frame19414Mobile6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[343px]" data-node-id="211:17731">
      <Frame19415Mobile6 />
      <Frame19413Mobile6 />
    </div>
  );
}

function SectionMobile8() {
  return (
    <div className="bg-[#ebebeb] relative shrink-0 w-full" data-name="Section" data-node-id="211:17730">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19414Mobile6 />
        </div>
      </div>
    </div>
  );
}

function SectionMobile9() {
  return (
    <div className="bg-[#ebebeb] h-[700px] relative shrink-0 w-full" data-name="Section" data-node-id="211:27141">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Carousel />
        </div>
      </div>
    </div>
  );
}

function Frame19232Mobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="192:480">
      <SectionMobile />
      <SectionMobile1 />
      <SectionMobile2 />
      <SectionMobile3 />
      <SectionMobile4 />
      <SectionMobile5 />
      <SectionMobile6 />
      <SectionMobile7 />
      <SectionMobile8 />
      <SectionMobile9 />
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-192_479" data-height="7944.38330078125" data-name="Mobile" data-node-id="192:479" data-width="375">
      <ButtonMobile />
      <Frame19232Mobile />
    </div>
  );
}

function WrapperCaseDesignSystem() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I211:12419;154:985">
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
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I211:12419;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperCaseDesignSystem />
      </div>
    </div>
  );
}

function ButtonCaseDesignSystem() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[20px] rounded-[360px] top-[20px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="211:12419">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperCaseDesignSystem />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I211:12419;152:4098">
            Back
          </p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a]" />
    </a>
  );
}

function Frame19417CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1100px]" data-node-id="206:235">
      <div className="h-[109px] relative shrink-0 w-[458px]" data-name="image 81" data-node-id="206:230">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[116.51%] left-0 max-w-none top-0 w-full" src={imgImage81} />
        </div>
      </div>
    </div>
  );
}

function SectionCaseDesignSystem() {
  return (
    <div className="bg-black content-stretch flex flex-col items-center overflow-clip pb-[40px] relative shrink-0 w-full" data-name="Section" data-node-id="192:383">
      <Frame19417CaseDesignSystem />
    </div>
  );
}

function Frame19418CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-[1100px]" data-node-id="206:309">
      <div className="aspect-[924/1040] flex-[1_0_0] min-w-px relative" data-name="623a7fe26c427078fa42b06a_PR 1 1" data-node-id="206:310">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7Fe26C427078Fa42B06APr11} />
      </div>
      <div className="aspect-[1160/2722] flex-[1_0_0] min-w-px relative" data-name="623a7f350a61185d69a8f462_PR 2 1" data-node-id="206:311">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7F350A61185D69A8F462Pr21} />
      </div>
      <div className="aspect-[844/1790] flex-[1_0_0] min-w-px relative" data-name="623a7f355333aa08e3450715_PR 3 1" data-node-id="206:312">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7F355333Aa08E3450715Pr31} />
      </div>
      <div className="aspect-[1545/1559] flex-[1_0_0] min-w-px relative" data-name="623a7f357e0acf08622c1d9c_PR 4 1" data-node-id="206:313">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img623A7F357E0Acf08622C1D9CPr41} />
      </div>
    </div>
  );
}

function SectionCaseDesignSystem1() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[60px] relative shrink-0 w-full" data-name="Section" data-node-id="205:2835">
      <Frame19418CaseDesignSystem />
    </div>
  );
}

function Group19361CaseDesignSystem() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[60px] place-items-start relative row-1" data-node-id="206:240">
      <ol className="[word-break:break-word] block col-1 font-['Inter:Regular',sans-serif] font-normal list-decimal mt-0 not-italic relative row-1 text-[18px] text-black w-[1100px]" data-node-id="206:241">
        <li className="mb-0 ms-[27px]">
          <span className="leading-[1.5]">I had to create a design library of all components in Figma that will be used for designing company’s interal tools.</span>
        </li>
        <li className="mb-0 ms-[27px]">
          <span className="leading-[1.5]">I had to use the existing style guide and try to avoid creating new styles.</span>
        </li>
        <li className="ms-[27px]">
          <span className="leading-[1.5]">The desing system is targeted at web tools, which will also have mobile versions.</span>
        </li>
      </ol>
    </div>
  );
}

function Group19360CaseDesignSystem() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="206:238">
      <div className="[word-break:break-word] col-1 flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center ml-0 mt-0 not-italic relative row-1 text-[30px] text-black tracking-[-0.035em] uppercase whitespace-nowrap" data-node-id="206:239">
        <p className="leading-none">Requirements</p>
      </div>
      <Group19361CaseDesignSystem />
    </div>
  );
}

function Frame19415CaseDesignSystem() {
  return (
    <div className="bg-black h-[60px] relative shrink-0 w-full" data-node-id="206:243">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.035em] uppercase whitespace-nowrap" data-node-id="206:244">
            <p className="leading-none">Structure</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="206:245">
      <div className="content-stretch flex gap-[30px] items-start p-[30px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-black w-[400px]" data-node-id="206:246">
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">All related components are placed in a separate frame. This allows convinient browsing of the library which is shared with all designers.</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">On the picture you can see list of assets in the left sidebar. Designer has selected “Drop-down” which containes following components:</p>
          <ul className="list-disc mb-0">
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Drop-down</span>
            </li>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">{`Drop-down with label `}</span>
            </li>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Drop-down item</span>
            </li>
            <li className="ms-[24px]">
              <span className="leading-[1.5]">Drop-dwon list</span>
            </li>
          </ul>
          <p className="leading-[1.5] whitespace-pre-wrap">​</p>
        </div>
        <div className="aspect-[620/387.3719177246094] flex-[1_0_0] min-w-px relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021]" data-node-id="206:247">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[96.85%] left-[-0.53%] max-w-none top-[1.32%] w-[100.53%]" src={imgRectangle3390} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="206:242">
      <Frame19415CaseDesignSystem />
      <Frame19413CaseDesignSystem />
    </div>
  );
}

function SectionCaseDesignSystem2() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col gap-[120px] items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="206:237">
      <Group19360CaseDesignSystem />
      <Frame19414CaseDesignSystem />
    </div>
  );
}

function Frame19415CaseDesignSystem1() {
  return (
    <div className="bg-black h-[60px] relative shrink-0 w-full" data-node-id="193:3401">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.035em] uppercase whitespace-nowrap" data-node-id="193:3402">
            <p className="leading-none">Variants of a component</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="193:3403">
      <div className="content-stretch flex gap-[30px] items-start p-[30px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-black w-[400px]" data-node-id="193:3404">
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">I have grouped all different versions of the same component using Figma’s variants feature.</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">On this example the component “Button” has 4 different properties with different values:</p>
          <ol className="list-decimal mb-0">
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">State</span>
            </li>
            <ol className="list-[lower-alpha] mb-0">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Rest</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Hover</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Pressed</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Disabled</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Focused</span>
              </li>
            </ol>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Style</span>
            </li>
            <ol className="list-[lower-alpha] mb-0">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Primary</span>
              </li>
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Secondary</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Dark background</span>
              </li>
            </ol>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Size</span>
            </li>
            <ol className="list-[lower-alpha] mb-0">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">Medium</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Large</span>
              </li>
            </ol>
            <li className="mb-0 ms-[24px]">
              <span className="leading-[1.5]">Icon</span>
            </li>
            <ol className="list-[lower-alpha]">
              <li className="mb-0 ms-[48px]">
                <span className="leading-[1.5]">On</span>
              </li>
              <li className="ms-[48px]">
                <span className="leading-[1.5]">Off</span>
              </li>
            </ol>
          </ol>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] whitespace-pre-wrap">By selecting different combianations of these properties designer can choose one of 60 variants of the same button.</p>
        </div>
        <div className="aspect-[1058/1216] flex-[1_0_0] min-w-px relative" data-name="image 86" data-node-id="227:148">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage86} />
        </div>
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="193:3400">
      <Frame19415CaseDesignSystem1 />
      <Frame19413CaseDesignSystem1 />
    </div>
  );
}

function SectionCaseDesignSystem3() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="193:3399">
      <Frame19414CaseDesignSystem1 />
    </div>
  );
}

function Frame19415CaseDesignSystem2() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="193:3449">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] py-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[24px] text-white tracking-[-0.035em] uppercase" data-node-id="193:3450">
            <p className="leading-[1.2]">Interactions within a component</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem2() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="193:3451">
      <div className="content-stretch flex gap-[30px] items-start p-[30px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[16px] text-black w-[400px] whitespace-pre-wrap" data-node-id="193:3452">
          <p className="leading-[1.5] mb-0">{`I have also created some interactions within many components. `}</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">{`I used this technique to simulate hover states, checking checkboxes, clicking toggle buttons etc.  `}</p>
        </div>
        <div className="aspect-[620/350] flex-[1_0_0] min-w-px relative shadow-[0px_4px_4px_0px_#00000040]" data-node-id="194:3494"><SiteVideo src="/portfolio-video/d82b4e9e621cc74f626dac0ccc90017c3d421bef.mp4" poster="/portfolio-media/194-3494.webp" label="Design system component demonstration" /></div>
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="193:3448">
      <Frame19415CaseDesignSystem2 />
      <Frame19413CaseDesignSystem2 />
    </div>
  );
}

function SectionCaseDesignSystem4() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="193:3447">
      <Frame19414CaseDesignSystem2 />
    </div>
  );
}

function Frame19415CaseDesignSystem3() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="194:4375">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] py-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[24px] text-white tracking-[-0.035em] uppercase" data-node-id="194:4376">
            <p className="leading-[1.2]">Responsive components</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem3() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="194:4377">
      <div className="content-stretch flex gap-[30px] items-start p-[30px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[18px] text-black w-[400px]" data-node-id="194:4378">
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">Whenever possible, I created responsive components, so designers can easily modify the component based on their needs.</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[1.5] mb-0 whitespace-pre-wrap">In this example the component is responsive in two ways:</p>
          <ul className="list-disc">
            <li className="mb-0 ms-[27px]">
              <span className="leading-[1.5]">You can change the widths of the component and the text is going to wrap inside.</span>
            </li>
            <li className="ms-[27px]">
              <span className="leading-[1.5]">You can change the length of the text inside and the widths of the component is going to stay, but the height will icrease.</span>
            </li>
          </ul>
        </div>
        <div className="aspect-[620/350] flex-[1_0_0] min-w-px relative shadow-[0px_4px_4px_0px_#00000040]" data-node-id="194:4379"><SiteVideo src="/portfolio-video/f5992fc0f6dd940fcf2b3ee27d363169c9c8efd3.mp4" poster="/portfolio-media/194-4379.webp" label="Design system component demonstration" /></div>
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="194:4374">
      <Frame19415CaseDesignSystem3 />
      <Frame19413CaseDesignSystem3 />
    </div>
  );
}

function SectionCaseDesignSystem5() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="194:4373">
      <Frame19414CaseDesignSystem3 />
    </div>
  );
}

function Frame19415CaseDesignSystem4() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="194:5290">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] py-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[24px] text-white tracking-[-0.035em] uppercase" data-node-id="194:5291">
            <p className="leading-[1.2]">Icons</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem4() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="194:5292">
      <div className="content-stretch flex gap-[30px] items-start p-[30px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[18px] text-black w-[400px]" data-node-id="194:5293">{`Some components have icons. I have connected a separate Figma library of icons to those components. Now designers can easily replace an icon within a component. The icon will also inherit the parent component’s style. `}</p>
        <div className="aspect-[620/350] flex-[1_0_0] min-w-px relative shadow-[0px_4px_4px_0px_#00000040]" data-node-id="194:5294"><SiteVideo src="/portfolio-video/e2eb3b3f9ef78ae06c1f7d181a93769f60825fee.mp4" poster="/portfolio-media/194-5294.webp" label="Design system component demonstration" /></div>
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="194:5289">
      <Frame19415CaseDesignSystem4 />
      <Frame19413CaseDesignSystem4 />
    </div>
  );
}

function SectionCaseDesignSystem6() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="194:5288">
      <Frame19414CaseDesignSystem4 />
    </div>
  );
}

function Frame19415CaseDesignSystem5() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="194:6205">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] py-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[24px] text-white tracking-[-0.035em] uppercase" data-node-id="194:6206">
            <p className="leading-[1.2]">Accessibility</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem5() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="194:6207">
      <div className="content-stretch flex gap-[30px] items-start p-[30px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[18px] text-black w-[400px] whitespace-pre-wrap" data-node-id="194:6208">
          <p className="leading-[1.5] mb-0">I made sure all components meet the contrast requirements. You can see on the screenshot that some variants of the radio buttons are highlighted in red, because they don’t have enough contrast. In this case this is acceptable, because those variants are “Disabled state”.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">For most components I have also created a “Focused state”, which indicates when a user has highlighted an element using a keyboard or voice (black border around the radio button.)</p>
        </div>
        <div className="h-[668px] relative shrink-0 w-[635px]" data-node-id="194:6255">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgRectangle3391} />
        </div>
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="194:6204">
      <Frame19415CaseDesignSystem5 />
      <Frame19413CaseDesignSystem5 />
    </div>
  );
}

function SectionCaseDesignSystem7() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="194:6203">
      <Frame19414CaseDesignSystem5 />
    </div>
  );
}

function Frame19415CaseDesignSystem6() {
  return (
    <div className="bg-black relative shrink-0 w-full" data-node-id="211:17725">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[30px] py-[16px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px not-italic relative text-[30px] text-white tracking-[-0.035em] uppercase" data-node-id="211:17726">
            <p className="leading-[1.2]">complex components</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group19355CaseDesignSystem() {
  return (
    <div className="flex-[1_0_0] grid-rows-[max-content] inline-grid min-w-px place-items-start relative" data-node-id="211:17769">
      <div className="bg-white col-1 h-[1068.157px] ml-0 mt-0 relative rounded-[4px] row-1 shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] w-full" data-node-id="211:17770" />
      <div className="col-1 h-[1068.157px] ml-0 mt-0 relative row-1 w-full" data-node-id="211:17771">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle3392} />
      </div>
    </div>
  );
}

function Frame19413CaseDesignSystem6() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-node-id="211:17727">
      <div className="content-stretch flex gap-[30px] items-start leading-[0] p-[30px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal not-italic relative shrink-0 text-[18px] text-black w-[400px] whitespace-pre-wrap" data-node-id="211:17728">
          <p className="leading-[1.5] mb-0">I have created few complex componets for our design system.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5] mb-0">On this example you can see a data table component. Besided the data table itselft, there is a separate component for row states and a separate cell component.</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5] mb-0">{`Using such components can save significant amount of time for the desingers and increase the productivity. `}</p>
          <p className="leading-[1.5] mb-0">​</p>
          <p className="leading-[1.5]">Modifying complex components might be not always straighforward. That’s why whenever necessary I would add coments or detailed instructions. In some cases I would even record an instructinal video like this one.</p>
        </div>
        <Group19355CaseDesignSystem />
      </div>
    </div>
  );
}

function Frame19414CaseDesignSystem6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[1110px]" data-node-id="211:17724">
      <Frame19415CaseDesignSystem6 />
      <Frame19413CaseDesignSystem6 />
    </div>
  );
}

function SectionCaseDesignSystem8() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="211:17723">
      <Frame19414CaseDesignSystem6 />
    </div>
  );
}

function SectionCaseDesignSystem9() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex flex-col min-h-[700px] justify-center py-4 items-center overflow-clip relative shrink-0 w-full" data-name="Section" data-node-id="211:27139">
      <Carousel />
    </div>
  );
}

function Frame19232CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="192:368">
      <SectionCaseDesignSystem />
      <SectionCaseDesignSystem1 />
      <SectionCaseDesignSystem2 />
      <SectionCaseDesignSystem3 />
      <SectionCaseDesignSystem4 />
      <SectionCaseDesignSystem5 />
      <SectionCaseDesignSystem6 />
      <SectionCaseDesignSystem7 />
      <SectionCaseDesignSystem8 />
      <SectionCaseDesignSystem9 />
    </div>
  );
}

function CaseDesignSystemCaseDesignSystem() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-192_367" data-height="8237.103515625" data-name="Case Design System" data-node-id="192:367" data-width="1280">
      <ButtonCaseDesignSystem />
      <Frame19232CaseDesignSystem />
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