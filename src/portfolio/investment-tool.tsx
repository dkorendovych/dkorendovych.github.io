// Adapted from the Figma Sites archive (94:624).
import { SiteVideo } from './interactions';
import { useActiveBreakpoint } from "./breakpoint";
const imgImage46 = "/assets/a1131cdf043ce0202e93d2d3057633ffbaa692fa.png";
const imgIconTool = "/assets/9ce2316d624ebfa30276696891468fb6de0ac19c.png";
const imgIconLightBulb = "/assets/1b1baa1c030ea6ae8aedf1a83ba30d278f0da414.png";
const imgImage47 = "/assets/9a064fd5e3366853e4d45de01d7e8985027b09f5.png";
const imgImage50 = "/assets/3ee308e24e794ca260e490a67bfc229be14de10f.png";
const imgImage51 = "/assets/42500b179ee51e7452498d15e0009f6b3eeae23a.png";
const imgImage52 = "/assets/8bb376a191874c476733f200fddd45a4acfabc65.png";
const imgImage53 = "/assets/d13cdaed2fd49600b764971594844144a4694706.png";
const imgImage55 = "/assets/df1e568413273236e0bfbb7807cc55abd6fa460c.png";
const imgImage54 = "/assets/4acd5dccd2fa6217a11ae68dd080977be67aa517.png";
const imgImage49 = "/assets/7429c5699ccc8b725afd293b2df3e58b5f8d3241.png";
const imgImage48 = "/assets/77046e1af59e4aedd6eda7d9289d6cab33cf640e.png";
const imgImage35 = "/assets/b6d5bcfa720a24003af5988a90407342d2d9d3ab.png";
const imgImage39 = "/assets/b356e8a4b6f8c50dc73389c4c24dd88fba2adeac.png";
const imgImage40 = "/assets/1dd30ad83c848d3bca699f2ae314fea370156926.png";
const imgImage43 = "/assets/9254d453193ce6536508dfce773d6c0f293fe795.png";
const imgImage42 = "/assets/b3beaa855d71631f99fcb62c62fc06ed814d06a2.png";
const imgImage45 = "/assets/72248c559b0ad29332d2258a0f63c3bdc546cf7d.png";
const imgImage36 = "/assets/c2386c92e0eba06f7bd8bbde43275a77edca32e6.png";

function WrapperMobile() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I154:4504;154:985">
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
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I154:4504;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperMobile />
      </div>
    </div>
  );
}

function ButtonMobile() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[10px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[10px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="154:4504">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperMobile />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I154:4504;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Frame19355Mobile() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[375px] px-[20px] py-[10px] relative shrink-0" data-node-id="95:113239">
      <div className="[word-break:break-word] font-['Karla:Bold',sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#7c7c7c] text-[0px] text-center uppercase whitespace-nowrap" data-node-id="95:113240">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold mb-0 text-[18px] whitespace-pre">
          <span className="leading-[1.5] text-[#151515]">Investment Proposal Tool</span>
          <span className="leading-[1.5]">{` `}</span>
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] text-[#151515] text-[18px] whitespace-pre">REDESIGN</p>
      </div>
    </div>
  );
}

function Frame19356Mobile() {
  return (
    <div className="bg-[#c4e8fa] relative shrink-0 w-full" data-node-id="95:113238">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-center justify-center px-[16px] py-[64px] relative size-full">
          <Frame19355Mobile />
          <div className="aspect-[3240/1626] relative shrink-0 w-full" data-name="image 46" data-node-id="95:113241">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage46} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group19362Mobile() {
  return (
    <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="95:113246">
      <p className="[word-break:break-word] col-1 font-['Inter:Regular',sans-serif] font-normal ml-0 mt-[60.14px] not-italic relative row-1 text-[0px] text-black tracking-[-0.03em] w-full" data-node-id="95:113247">
        <span className="leading-[1.5] text-[18px]">{`Investment Proposal Tool is a web tool that allows financial advisor to generate an investment proposal for a client. I had to give the tool a fresh look using the new `}</span>
        <a className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid font-['Inter:Bold',sans-serif] font-bold leading-[1.5] text-[#005596] text-[18px] underline" href="/case-4" target="_self">
          <span className="[text-underline-position:from-font] decoration-from-font decoration-solid underline">
            design system
          </span>
        </a>
        <span className="leading-[1.5] text-[18px]">.</span>
      </p>
      <div className="col-1 h-[50px] ml-0 mt-0 relative row-1 w-[14.58%]" data-name="Icon tool" data-node-id="95:113248">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIconTool} />
      </div>
    </div>
  );
}

function Frame19364Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="95:113249">
      <div className="relative shrink-0 size-[50px]" data-name="Icon light bulb" data-node-id="95:113250">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIconLightBulb} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-black w-[min-content]" data-node-id="95:113251">{`While improving the UI of the tool I found many opportunities to fix UX issues as well. Please take a look at the examples below. `}</p>
    </div>
  );
}

function Frame19365Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0 w-full" data-node-id="95:113245">
      <Group19362Mobile />
      <Frame19364Mobile />
    </div>
  );
}

function Frame19356Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:113243">
      <p className="[word-break:break-word] font-['Poppins:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] w-[92.11px]" data-node-id="95:113244">
        Intro
      </p>
      <Frame19365Mobile />
    </div>
  );
}

function SectionMobile() {
  return (
    <div className="bg-[#e4f4fd] relative shrink-0 w-full" data-name="Section" data-node-id="95:113242">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[80px] relative size-full">
          <Frame19356Mobile1 />
        </div>
      </div>
    </div>
  );
}

function Frame19366Mobile() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Light',sans-serif] font-light gap-[24px] items-start leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="95:114298">
      <p className="relative shrink-0 w-full" data-node-id="95:113262">
        For data heavy applilcations full screen design is a better choice. You can show more data in one sceen and avoid forcing the user to swithch between different pages too often. Having more space also gives you the opportunity to use bigger font size, hence increase the legibility.
      </p>
      <p className="relative shrink-0 w-full" data-node-id="95:113263">
        I wanted to make sure the tool will be comfortable to use on most screen sizes used by our target audience. Based on screen resolution stats I knew that most of our users will have 1920 monitors, but 1280 is used often too.
      </p>
    </div>
  );
}

function Frame19230Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-center max-w-[1110px] relative shrink-0 w-full" data-node-id="95:113253">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] min-w-full not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] w-[min-content]" data-node-id="95:113254">
        Full screen design
      </p>
      <Frame19366Mobile />
      <div className="h-[161px] relative shrink-0 w-full" data-name="image 9" data-node-id="95:113264"><SiteVideo src="/portfolio-video/bb7a00011f23e36c99ad01601b36563ab5494f4c.mp4" poster="/portfolio-media/95-113264.webp" label="Investment proposal tool walkthrough" crop={[0, 0.11171060055494308, 1, 0.8344671726226807]} /></div>
      <p className="[word-break:break-word] font-['Inter:Light_Italic',sans-serif] font-light italic leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black w-[min-content]" data-node-id="95:113265">
        I created this real simplified webstite in Webflow to test the responsivness and legibility.
      </p>
    </div>
  );
}

function SectionMobile1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section" data-node-id="95:113252">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19230Mobile />
        </div>
      </div>
    </div>
  );
}

function Frame19367Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-full" data-node-id="95:114308">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:113269">{`In the original tool the user had to use accordion to select the data that can be edited in the table. The accordion and the table were located on different screens. `}</p>
      <div className="aspect-[1454/517] relative shrink-0 w-full" data-name="image 47" data-node-id="95:113271">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage47} />
      </div>
    </div>
  );
}

function Frame19368Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:114311">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full whitespace-pre-wrap" data-node-id="95:113270">{`I have grouped everything into one screen. Instead of accordion I’ve used radio-buttons.  The most used data type is selected by default and respective input is available right away.`}</p>
      <div className="aspect-[1453/865] relative shrink-0 w-full" data-name="image 50" data-node-id="95:114307">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage50} />
      </div>
    </div>
  );
}

function Frame19231Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start justify-center max-w-[1110px] relative shrink-0 w-full" data-node-id="95:113267">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] w-full" data-node-id="95:113268">
        Improved layout
      </p>
      <Frame19367Mobile />
      <Frame19368Mobile />
    </div>
  );
}

function SectionMobile2() {
  return (
    <div className="bg-[#f4f4f4] relative shrink-0 w-full" data-name="Section" data-node-id="95:113266">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19231Mobile />
        </div>
      </div>
    </div>
  );
}

function Frame19369Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:115263">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:113296">
        Primary and secondary action buttons of the old tool are all over the place. The position and the design of those buttons are not consistent.
      </p>
      <div className="aspect-[1067/747] relative shrink-0 w-full" data-name="image 51" data-node-id="95:115220">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
      </div>
    </div>
  );
}

function Frame19370Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:115266">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:113297">
        Main action buttons are located in the right side of the header. The header has fixed positon and is always visible.
      </p>
      <div className="aspect-[1069/638] relative shrink-0 w-full" data-name="image 52" data-node-id="95:115227">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage52} />
      </div>
    </div>
  );
}

function Frame19371Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:115269">
      <Frame19369Mobile />
      <Frame19370Mobile />
    </div>
  );
}

function Frame19235Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:113288">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:113289">
        Proper CTA buttons
      </p>
      <Frame19371Mobile />
    </div>
  );
}

function SectionMobile3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section" data-node-id="95:113287">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19235Mobile />
        </div>
      </div>
    </div>
  );
}

function Frame19372Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116172">
      <div className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full whitespace-pre-wrap" data-node-id="95:113311">
        <p className="leading-[1.5] mb-0">I’ve noticed that at some point user won’t be able to see all rows of the table at once. If now user clicks “Add a generic asset class holding”, nothing is going to chage on the screen, because the new row will apperar at the bottom, below the viewport.</p>
        <p className="leading-[1.5] mb-0">​</p>
        <p className="leading-[1.5] mb-0">To make mettes worse, the button doesn’t have “hover” and “pressed” states. User might think that the button doesn’t work at all.</p>
        <p className="leading-[1.5] mb-0">​</p>
        <p className="leading-[1.5]">I fixed this problem by making new rows always appear at the top of the table and designed proper buttons.</p>
      </div>
      <div className="aspect-[1069/679] relative shrink-0 w-full" data-name="image 53" data-node-id="95:116179">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage53} />
      </div>
    </div>
  );
}

function Frame19237Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:113302">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:113310">
        Adding rows
      </p>
      <Frame19372Mobile />
    </div>
  );
}

function SectionMobile4() {
  return (
    <div className="bg-[#f4f4f4] relative shrink-0 w-full" data-name="Section" data-node-id="95:113301">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19237Mobile />
        </div>
      </div>
    </div>
  );
}

function Frame19369Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:116194">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116195">
        To remove a row in the old table you had to mark the row by selecting the checkbox first, and then click the delete button.
      </p>
      <div className="aspect-[1069/639] relative shrink-0 w-full" data-name="image 55" data-node-id="95:116260">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage55} />
      </div>
    </div>
  );
}

function Frame19370Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:116197">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116198">
        The imporoved table shows a trash icon-button on hover and allows you to delete a row in one click.
      </p>
      <div className="aspect-[1063/639] relative shrink-0 w-full" data-name="image 54" data-node-id="95:116253">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage54} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116262">
        You can use checkbox method too. Respective checkbox will be shown on hover as well.
      </p>
    </div>
  );
}

function Frame19371Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116193">
      <Frame19369Mobile1 />
      <Frame19370Mobile1 />
    </div>
  );
}

function Frame19235Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116191">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:116192">
        Removing rows
      </p>
      <Frame19371Mobile1 />
    </div>
  );
}

function SectionMobile5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section" data-node-id="95:116190">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19235Mobile1 />
        </div>
      </div>
    </div>
  );
}

function Frame19369Mobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:116279">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116280">
        Even though the tool is used primarily on desktops, we decided to design a mobile version too. The hardest part was to fit a page with the table in a narrow mobile screen.
      </p>
      <div className="aspect-[1031/634] relative shrink-0 w-full" data-name="image 49" data-node-id="95:116336">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage49} />
      </div>
    </div>
  );
}

function Frame19370Mobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:116282">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116283">
        I created two sections: top section with all imputs (1), and bottom section with a simplified table (2). I kept the most used field “amount” available, but to edit other fields of that row you have to select it and go to a new screen (3)
      </p>
      <div className="aspect-[912/988] relative shrink-0 w-full" data-name="image 48" data-node-id="95:116341">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage48} />
      </div>
    </div>
  );
}

function Frame19371Mobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116278">
      <Frame19369Mobile2 />
      <Frame19370Mobile2 />
    </div>
  );
}

function Frame19235Mobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116276">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:116277">
        Mobile version
      </p>
      <Frame19371Mobile2 />
    </div>
  );
}

function SectionMobile6() {
  return (
    <div className="bg-[#e4f4fd] relative shrink-0 w-full" data-name="Section" data-node-id="95:116275">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19235Mobile2 />
        </div>
      </div>
    </div>
  );
}

function SectionMobile7() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-full" data-name="Section" data-node-id="97:121997">
      <div className="h-[626px] max-h-[11555.0361328125px] max-w-[11110px] relative shrink-0 w-full" data-name="image 53" data-node-id="97:122002"><a className="absolute inset-0 block" href="/prototype-2" aria-label="Open mobile investment proposal tool"><SiteVideo src="/portfolio-video/dc2daaa995d4ecbeaf97d0d998c39111825ef7a0.mp4" poster="/portfolio-media/97-122002.webp" label="" crop={[0.35492607951164246, 0.0736948698759079, 0.2901478707790375, 0.861072838306427]} /></a></div>
    </div>
  );
}

function Frame19374Mobile() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center max-w-[670px] relative shrink-0 w-full" data-node-id="95:116345">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:113346">
        When creating the final design file I try to avoid creating to many frames. Lot’s of frames slow down the tool as well as make it hard for devs and other stake holders to navigate the file.
      </p>
    </div>
  );
}

function Frame19373Mobile() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-node-id="95:116342">
      <div className="flex-[1_0_0] h-[260px] min-w-px relative" data-name="image 35" data-node-id="95:113342">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage35} />
      </div>
    </div>
  );
}

function Frame19237Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:113339">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[32px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:113341">
        Design handover
      </p>
      <Frame19374Mobile />
      <Frame19373Mobile />
    </div>
  );
}

function SectionMobile8() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Section" data-node-id="95:113338">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19237Mobile1 />
        </div>
      </div>
    </div>
  );
}

function Frame19375Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116440">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116441">
        My first method to avoid unnecessary frames is to create variants of a complex component and create interactions within that component.
      </p>
      <div className="h-[226px] relative shrink-0 w-full" data-name="image 39" data-node-id="95:116442">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage39} />
      </div>
    </div>
  );
}

function Frame19376Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116451">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116452">{`Using this component (see below) I can show 7 diffrent cases on the same frame: when each tab is selected and when some specific inputs have been provided. `}</p>
      <div className="h-[234px] relative shrink-0 w-full" data-name="image 40" data-node-id="95:116453">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage40} />
      </div>
    </div>
  );
}

function Frame19371Mobile3() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116371">
      <Frame19375Mobile />
      <Frame19376Mobile />
    </div>
  );
}

function Frame19235Mobile3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116369">
      <Frame19371Mobile3 />
    </div>
  );
}

function SectionMobile9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section" data-node-id="95:116368">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19235Mobile3 />
        </div>
      </div>
    </div>
  );
}

function Frame19375Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116466">
      <div className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[0] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full whitespace-pre-wrap" data-node-id="95:116467">
        <p className="leading-[1.5] mb-0">{`My second method is to create a document. This document will contain design specifications as well as insturctions about the behaviour of the tool. `}</p>
        <p className="leading-[1.5]">​</p>
      </div>
      <div className="h-[412px] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-full" data-name="image 43" data-node-id="95:116519">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage43} />
      </div>
    </div>
  );
}

function Frame19376Mobile1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116469">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116470">
        A complex tool will allow multiple combinations of inputs which would require countless design frames to showcase. In that case I will include only the most used scenarios in the prototype. The rest I will describe in details in the document.
      </p>
      <div className="h-[450px] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-full" data-name="image 42" data-node-id="95:116524">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage42} />
      </div>
    </div>
  );
}

function Frame19371Mobile4() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116465">
      <Frame19375Mobile1 />
      <Frame19376Mobile1 />
    </div>
  );
}

function Frame19235Mobile4() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116464">
      <Frame19371Mobile4 />
    </div>
  );
}

function SectionMobile10() {
  return (
    <div className="bg-[#f4f4f4] relative shrink-0 w-full" data-name="Section" data-node-id="95:116463">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[16px] py-[64px] relative size-full">
          <Frame19235Mobile4 />
        </div>
      </div>
    </div>
  );
}

function Frame19375Mobile2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="95:116537">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.03em] w-full" data-node-id="95:116538">
        I also like to create all sorts of charts which help to explain the complex behaviour.
      </p>
      <div className="h-[158px] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-full" data-name="image 45" data-node-id="95:116590">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage45} />
      </div>
    </div>
  );
}

function Frame19371Mobile5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="95:116536">
      <Frame19375Mobile2 />
    </div>
  );
}

function Frame19235Mobile5() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116535">
      <Frame19371Mobile5 />
    </div>
  );
}

function SectionMobile11() {
  return (
    <div className="bg-[#f4f4f4] relative shrink-0 w-full" data-name="Section" data-node-id="95:116534">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center pb-[64px] px-[16px] relative size-full">
          <Frame19235Mobile5 />
        </div>
      </div>
    </div>
  );
}

function Frame19232Mobile() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="95:113237">
      <Frame19356Mobile />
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
      <SectionMobile10 />
      <SectionMobile11 />
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-95_113236" data-height="10210.85546875" data-name="Mobile" data-node-id="95:113236" data-width="375">
      <ButtonMobile />
      <Frame19232Mobile />
    </div>
  );
}

function WrapperCaseDesignSystem() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="wrapper" data-node-id="I154:4503;154:985">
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
    <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper" data-node-id="I154:4503;154:984">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <WrapperCaseDesignSystem />
      </div>
    </div>
  );
}

function ButtonCaseDesignSystem() {
  return (
    <a className="bg-black flex items-center cursor-pointer fixed left-[20px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] top-[20px] z-[9999]" href="/" target="_self" data-name="Button" data-node-id="154:4503">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <IconWrapperCaseDesignSystem />
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap" data-node-id="I154:4503;152:4098">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Frame19355CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col items-center px-[20px] py-[10px] relative shrink-0" data-node-id="95:111410">
      <p className="[word-break:break-word] font-['Karla:Bold',sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#7c7c7c] text-[0px] text-center uppercase whitespace-nowrap" data-node-id="95:111411">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] text-[#151515] text-[30px]">Investment Proposal Tool</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] text-[30px]">{` `}</span>
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] text-[#151515] text-[30px]">REDESIGN</span>
      </p>
    </div>
  );
}

function Frame19356CaseDesignSystem() {
  return (
    <div className="bg-[#c4e8fa] content-stretch flex flex-col gap-[40px] h-[900px] items-center justify-center relative shrink-0 w-full" data-node-id="95:111409">
      <Frame19355CaseDesignSystem />
      <div className="h-[542px] relative shrink-0 w-[1080px]" data-name="image 46" data-node-id="95:111412">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage46} />
      </div>
    </div>
  );
}

function Group19362CaseDesignSystem() {
  return (
    <div className="flex-[1_0_0] grid-rows-[max-content] inline-grid leading-[0] min-w-px place-items-start relative" data-node-id="94:644">
      <p className="[word-break:break-word] col-1 font-['Inter:Regular',sans-serif] font-normal ml-0 mt-[60px] not-italic relative row-1 text-[18px] text-black tracking-[-0.03em] w-full" data-node-id="94:645">
        <span className="leading-[1.5]">{`Investment Proposal Tool is a web tool that allows financial advisor to generate an investment proposal for a client. I had to give the tool a fresh look using the new `}</span>
        <a className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid font-['Inter:Bold',sans-serif] font-bold leading-[1.5] text-[#005596] underline" href="/case-4" target="_self">
          <span className="[text-underline-position:from-font] decoration-from-font decoration-solid underline">
            design system
          </span>
        </a>
        <span className="leading-[1.5]">.</span>
      </p>
      <div className="col-1 h-[50px] ml-0 mt-0 relative row-1 w-[10.11%]" data-name="Icon tool" data-node-id="94:646">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIconTool} />
      </div>
    </div>
  );
}

function Frame19364CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px relative" data-node-id="94:647">
      <div className="relative shrink-0 size-[50px]" data-name="Icon light bulb" data-node-id="94:649">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIconLightBulb} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[18px] text-black w-[min-content]" data-node-id="94:648">{`While improving the UI of the tool I found many opportunities to fix UX issues as well. Please take a look at the examples below. `}</p>
    </div>
  );
}

function Frame19365CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[64px] items-center relative shrink-0 w-full" data-node-id="94:107434">
      <Group19362CaseDesignSystem />
      <Frame19364CaseDesignSystem />
    </div>
  );
}

function Frame19356CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="94:642">
      <p className="[word-break:break-word] font-['Poppins:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] w-[92.11px]" data-node-id="94:643">
        Intro
      </p>
      <Frame19365CaseDesignSystem />
    </div>
  );
}

function SectionCaseDesignSystem() {
  return (
    <div className="bg-[#e4f4fd] content-stretch flex flex-col items-center overflow-clip py-[80px] relative shrink-0 w-full" data-name="Section" data-node-id="94:641">
      <Frame19356CaseDesignSystem1 />
    </div>
  );
}

function Frame19366CaseDesignSystem() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Light',sans-serif] font-light gap-[64px] items-start leading-[1.5] not-italic relative shrink-0 text-[18px] text-black w-[1110px]" data-node-id="95:114299">
      <p className="flex-[1_0_0] min-w-px relative" data-node-id="94:660">
        For data heavy applilcations full screen design is a better choice. You can show more data in one sceen and avoid forcing the user to swithch between different pages too often. Having more space also gives you the opportunity to use bigger font size, hence increase the legibility.
      </p>
      <p className="flex-[1_0_0] min-w-px relative" data-node-id="94:661">
        I wanted to make sure the tool will be comfortable to use on most screen sizes used by our target audience. Based on screen resolution stats I knew that most of our users will have 1920 monitors, but 1280 is used often too.
      </p>
    </div>
  );
}

function Frame19262CaseDesignSystem() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular',sans-serif] font-normal items-start justify-between not-italic relative shrink-0 tracking-[-0.03em] w-[1110px] whitespace-nowrap" data-node-id="94:653">
      <div className="h-[67px] relative shrink-0 w-[103px]" data-name="Component 2" data-node-id="94:654">
        <p className="absolute inset-[40.3%_-7.77%_0_0] leading-none text-[#005596] text-[40px]" data-node-id="I94:654;658:4891">
          20.8%
        </p>
        <p className="absolute inset-[0_10.68%_59.7%_0] leading-[1.5] text-[18px] text-black" data-node-id="I94:654;658:4892">
          1920x1080
        </p>
      </div>
      <div className="h-[67px] relative shrink-0 w-[103px]" data-name="Component 3" data-node-id="94:655">
        <p className="absolute inset-[40.3%_-1.94%_0_0] leading-none text-[#005596] text-[40px]" data-node-id="I94:655;658:4891">
          15.6%
        </p>
        <p className="absolute inset-[0_19.42%_59.7%_0] leading-[1.5] text-[18px] text-black" data-node-id="I94:655;658:4892">
          1366x768
        </p>
      </div>
      <div className="h-[67px] relative shrink-0 w-[103px]" data-name="Component 4" data-node-id="94:656">
        <p className="absolute inset-[40.3%_-7.77%_0_0] leading-none text-[#005596] text-[40px]" data-node-id="I94:656;658:4891">
          8.52%
        </p>
        <p className="absolute inset-[0_18.45%_59.7%_0] leading-[1.5] text-[18px] text-black" data-node-id="I94:656;658:4892">
          1536x864
        </p>
      </div>
      <div className="h-[67px] relative shrink-0 w-[103px]" data-name="Component 5" data-node-id="94:657">
        <p className="absolute inset-[40.3%_-8.74%_0_0] leading-none text-[#005596] text-[40px]" data-node-id="I94:657;658:4891">
          8.32%
        </p>
        <p className="absolute inset-[0_17.48%_59.7%_0] leading-[1.5] text-[18px] text-black" data-node-id="I94:657;658:4892">
          1440x900
        </p>
      </div>
      <div className="h-[67px] relative shrink-0 w-[103px]" data-name="Component 6" data-node-id="94:658">
        <p className="absolute inset-[40.3%_-9.71%_0_0] leading-none text-[#005596] text-[40px]" data-node-id="I94:658;658:4891">
          4.95%
        </p>
        <p className="absolute inset-[0_19.42%_59.7%_0] leading-[1.5] text-[18px] text-black" data-node-id="I94:658;658:4892">
          1280x720
        </p>
      </div>
      <div className="h-[67px] relative shrink-0 w-[103px]" data-name="Component 7" data-node-id="94:659">
        <p className="absolute inset-[40.3%_-7.77%_0_0] leading-none text-[#005596] text-[40px]" data-node-id="I94:659;658:4891">
          3.67%
        </p>
        <p className="absolute inset-[0_18.45%_59.7%_0] leading-[1.5] text-[18px] text-black" data-node-id="I94:659;658:4892">
          1600x900
        </p>
      </div>
    </div>
  );
}

function Frame19230CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="94:651">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] min-w-full not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] w-[min-content]" data-node-id="94:652">
        Full screen design
      </p>
      <Frame19366CaseDesignSystem />
      <Frame19262CaseDesignSystem />
      <div className="h-[529px] relative shrink-0 w-full" data-name="image 9" data-node-id="94:662"><SiteVideo src="/portfolio-video/bb7a00011f23e36c99ad01601b36563ab5494f4c.mp4" poster="/portfolio-media/94-662.webp" label="Investment proposal tool walkthrough" crop={[0, 0.10680660605430603, 1.0000003576278687, 0.8472476601600647]} /></div>
      <p className="[word-break:break-word] font-['Inter:Light_Italic',sans-serif] font-light italic leading-[1.5] relative shrink-0 text-[18px] text-black w-[740.334px]" data-node-id="94:663">
        I created this real simplified webstite in Webflow to test the responsivness and legibility.
      </p>
    </div>
  );
}

function SectionCaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="94:650">
      <Frame19230CaseDesignSystem />
    </div>
  );
}

function Frame19367CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[64px] items-start relative shrink-0 w-[1110px]" data-node-id="95:114309">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[320.678px]" data-node-id="94:667">{`In the original tool the user had to use accordion to select the data that can be edited in the table. The accordion and the table were located on different screens. `}</p>
      <div className="aspect-[1454/517] flex-[1_0_0] min-w-px relative" data-name="image 47" data-node-id="95:108953">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage47} />
      </div>
    </div>
  );
}

function Frame19368CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[64px] items-start relative shrink-0 w-[1110px]" data-node-id="95:114312">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[306.821px] whitespace-pre-wrap" data-node-id="94:668">{`I have grouped everything into one screen. Instead of accordion I’ve used radio-buttons.  The most used data type is selected by default and respective input is available right away.`}</p>
      <div className="aspect-[1453/865] flex-[1_0_0] min-w-px relative" data-name="image 50" data-node-id="95:114303">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage50} />
      </div>
    </div>
  );
}

function Frame19231CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="94:665">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] min-w-full not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] w-[min-content]" data-node-id="94:666">
        Improved layout
      </p>
      <Frame19367CaseDesignSystem />
      <Frame19368CaseDesignSystem />
    </div>
  );
}

function SectionCaseDesignSystem2() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="94:664">
      <Frame19231CaseDesignSystem />
    </div>
  );
}

function Frame19369CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="95:115264">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light h-[81px] leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[513.295px]" data-node-id="94:719">
        Primary and secondary action buttons of the old tool are all over the place. The position and the design of those buttons are not consistent.
      </p>
      <div className="h-[366.149px] relative shrink-0 w-[523px]" data-name="image 51" data-node-id="95:115216">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
      </div>
    </div>
  );
}

function Frame19370CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-node-id="95:115267">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light h-[54px] leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[513.295px]" data-node-id="94:720">
        Main action buttons are located in the right side of the header. The header has fixed positon and is always visible.
      </p>
      <div className="h-[312.137px] relative shrink-0 w-[523px]" data-name="image 52" data-node-id="95:115223">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage52} />
      </div>
    </div>
  );
}

function Frame19371CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:115270">
      <Frame19369CaseDesignSystem />
      <Frame19370CaseDesignSystem />
    </div>
  );
}

function Frame19235CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="94:711">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] whitespace-nowrap" data-node-id="94:712">
        Proper CTA buttons
      </p>
      <Frame19371CaseDesignSystem />
    </div>
  );
}

function SectionCaseDesignSystem3() {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="94:710">
      <Frame19235CaseDesignSystem />
    </div>
  );
}

function Frame19372CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[64px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116173">
      <div className="[word-break:break-word] flex-[1_0_0] font-['Inter:Light',sans-serif] font-light leading-[0] min-w-px not-italic relative text-[18px] text-black tracking-[-0.03em] whitespace-pre-wrap" data-node-id="94:734">
        <p className="leading-[1.5] mb-0">I’ve noticed that at some point user won’t be able to see all rows of the table at once. If now user clicks “Add a generic asset class holding”, nothing is going to chage on the screen, because the new row will apperar at the bottom, below the viewport.</p>
        <p className="leading-[1.5] mb-0">​</p>
        <p className="leading-[1.5] mb-0">To make mettes worse, the button doesn’t have “hover” and “pressed” states. User might think that the button doesn’t work at all.</p>
        <p className="leading-[1.5] mb-0">​</p>
        <p className="leading-[1.5]">I fixed this problem by making new rows always appear at the top of the table and designed proper buttons.</p>
      </div>
      <div className="aspect-[1069/679] flex-[1_0_0] min-w-px relative" data-name="image 53" data-node-id="95:116176">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage53} />
      </div>
    </div>
  );
}

function Frame19237CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start justify-end max-w-[1110px] relative shrink-0 w-full" data-node-id="94:725">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] whitespace-nowrap" data-node-id="94:733">
        Adding rows
      </p>
      <Frame19372CaseDesignSystem />
    </div>
  );
}

function SectionCaseDesignSystem4() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="94:724">
      <Frame19237CaseDesignSystem />
    </div>
  );
}

function Frame19369CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="95:116184">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light h-[81px] leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[513.295px]" data-node-id="95:116185">
        To remove a row in the old table you had to mark the row by selecting the checkbox first, and then click the delete button.
      </p>
      <div className="aspect-[1069/639] relative shrink-0 w-full" data-name="image 55" data-node-id="95:116256">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage55} />
      </div>
    </div>
  );
}

function Frame19370CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-node-id="95:116187">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light h-[54px] leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[513.295px]" data-node-id="95:116188">
        The imporoved table shows a trash icon-button on hover and allows you to delete a row in one click.
      </p>
      <div className="aspect-[1063/639] relative shrink-0 w-full" data-name="image 54" data-node-id="95:116249">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage54} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light h-[54px] leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[513.295px]" data-node-id="95:116261">
        You can use checkbox method too. Respective checkbox will be shown on hover as well.
      </p>
    </div>
  );
}

function Frame19371CaseDesignSystem1() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116183">
      <Frame19369CaseDesignSystem1 />
      <Frame19370CaseDesignSystem1 />
    </div>
  );
}

function Frame19235CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116181">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:116182">
        Removing rows
      </p>
      <Frame19371CaseDesignSystem1 />
    </div>
  );
}

function SectionCaseDesignSystem5() {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="95:116180">
      <Frame19235CaseDesignSystem1 />
    </div>
  );
}

function Frame19369CaseDesignSystem2() {
  return (
    <div className="content-stretch flex flex-col gap-[58px] items-start relative shrink-0" data-node-id="95:116269">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light h-[81px] leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[513.295px]" data-node-id="95:116270">
        Even though the tool is used primarily on desktops, we decided to design a mobile version too. The hardest part was to fit a page with the table in a narrow mobile screen.
      </p>
      <div className="aspect-[1031/634] relative shrink-0 w-full" data-name="image 49" data-node-id="95:116332">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage49} />
      </div>
    </div>
  );
}

function Frame19370CaseDesignSystem2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="95:116272">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-full" data-node-id="95:116273">
        I created two sections: top section with all imputs (1), and bottom section with a simplified table (2). I kept the most used field “amount” available, but to edit other fields of that row you have to select it and go to a new screen (3)
      </p>
      <div className="aspect-[912/988] relative shrink-0 w-full" data-name="image 48" data-node-id="95:116337">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage48} />
      </div>
    </div>
  );
}

function Frame19371CaseDesignSystem2() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116268">
      <Frame19369CaseDesignSystem2 />
      <Frame19370CaseDesignSystem2 />
    </div>
  );
}

function Frame19235CaseDesignSystem2() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116266">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] whitespace-nowrap" data-node-id="95:116267">
        Mobile version
      </p>
      <Frame19371CaseDesignSystem2 />
    </div>
  );
}

function SectionCaseDesignSystem6() {
  return (
    <div className="bg-[#e4f4fd] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="95:116265">
      <Frame19235CaseDesignSystem2 />
    </div>
  );
}

function SectionCaseDesignSystem7() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="97:121991">
      <div className="aspect-[1280/744] max-h-[6457.6875px] max-w-[11110px] relative shrink-0 w-full" data-name="image 53" data-node-id="97:121996"><a className="absolute inset-0 block" href="/prototype-2" aria-label="Open mobile investment proposal tool"><SiteVideo src="/portfolio-video/dc2daaa995d4ecbeaf97d0d998c39111825ef7a0.mp4" poster="/portfolio-media/97-121996.webp" label="" crop={[0.05720730498433113, 0.04071424901485443, 0.885585367679596, 0.9151049256324768]} /></a></div>
    </div>
  );
}

function Frame19374CaseDesignSystem() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[670px] relative shrink-0 w-full" data-node-id="95:116346">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[670px]" data-node-id="94:812">
        When creating the final design file I try to avoid creating to many frames. Lot’s of frames slow down the tool as well as make it hard for devs and other stake holders to navigate the file.
      </p>
    </div>
  );
}

function Frame19373CaseDesignSystem() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full" data-node-id="95:116343">
      <div className="flex-[1_0_0] h-[591px] min-w-px relative" data-name="image 35" data-node-id="94:808">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[0.45%] max-w-none top-0 w-[88.05%]" src={imgImage35} />
        </div>
      </div>
      <div className="h-[591px] relative shrink-0 w-[310.84px]" data-name="image 36" data-node-id="94:806">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage36} />
      </div>
    </div>
  );
}

function Frame19237CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="94:805">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#151515] text-[40px] tracking-[-0.03em] whitespace-nowrap" data-node-id="94:807">
        Design handover
      </p>
      <Frame19374CaseDesignSystem />
      <Frame19373CaseDesignSystem />
    </div>
  );
}

function SectionCaseDesignSystem8() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="94:804">
      <Frame19237CaseDesignSystem1 />
    </div>
  );
}

function Frame19375CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start min-w-px relative" data-node-id="95:116432">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] min-w-full not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[min-content]" data-node-id="95:116433">
        My first method to avoid unnecessary frames is to create variants of a complex component and create interactions within that component.
      </p>
      <div className="h-[329.955px] relative shrink-0 w-[501.355px]" data-name="image 39" data-node-id="95:116434">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage39} />
      </div>
    </div>
  );
}

function Frame19376CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start min-w-px relative" data-node-id="95:116443">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] min-w-full not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[min-content]" data-node-id="95:116444">{`Using this component (see below) I can show 7 diffrent cases on the same frame: when each tab is selected and when some specific inputs have been provided. `}</p>
      <div className="h-[325.83px] relative shrink-0 w-[501.355px]" data-name="image 40" data-node-id="95:116445">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage40} />
      </div>
    </div>
  );
}

function Frame19371CaseDesignSystem3() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116360">
      <Frame19375CaseDesignSystem />
      <Frame19376CaseDesignSystem />
    </div>
  );
}

function Frame19235CaseDesignSystem3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116358">
      <Frame19371CaseDesignSystem3 />
    </div>
  );
}

function SectionCaseDesignSystem9() {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip pb-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="95:116357">
      <Frame19235CaseDesignSystem3 />
    </div>
  );
}

function Frame19375CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start min-w-px relative" data-node-id="95:116457">
      <div className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[0] min-w-full not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[min-content] whitespace-pre-wrap" data-node-id="95:116458">
        <p className="leading-[1.5] mb-0">{`My second method is to create a document. This document will contain design specifications as well as insturctions about the behaviour of the tool. `}</p>
        <p className="leading-[1.5]">​</p>
      </div>
      <div className="h-[600px] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-[500px]" data-name="image 43" data-node-id="95:116515">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage43} />
      </div>
    </div>
  );
}

function Frame19376CaseDesignSystem1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start min-w-px relative" data-node-id="95:116460">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] min-w-full not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[min-content]" data-node-id="95:116461">
        A complex tool will allow multiple combinations of inputs which would require countless design frames to showcase. In that case I will include only the most used scenarios in the prototype. The rest I will describe in details in the document.
      </p>
      <div className="h-[600px] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-[473.298px]" data-name="image 42" data-node-id="95:116520">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[103.54%] left-0 max-w-none top-[0.25%] w-full" src={imgImage42} />
        </div>
      </div>
    </div>
  );
}

function Frame19371CaseDesignSystem4() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full" data-node-id="95:116456">
      <Frame19375CaseDesignSystem1 />
      <Frame19376CaseDesignSystem1 />
    </div>
  );
}

function Frame19235CaseDesignSystem4() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116455">
      <Frame19371CaseDesignSystem4 />
    </div>
  );
}

function SectionCaseDesignSystem10() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-col items-center overflow-clip py-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="95:116454">
      <Frame19235CaseDesignSystem4 />
    </div>
  );
}

function Frame19375CaseDesignSystem2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start min-w-px relative" data-node-id="95:116528">
      <p className="[word-break:break-word] font-['Inter:Light',sans-serif] font-light leading-[1.5] min-w-full not-italic relative shrink-0 text-[18px] text-black tracking-[-0.03em] w-[min-content]" data-node-id="95:116529">
        I also like to create all sorts of charts which help to explain the complex behavior.
      </p>
      <div className="h-[515px] relative shadow-[0px_0.6px_1.8px_0px_#0000001a,0px_3.2px_7.2px_0px_#00000021] shrink-0 w-[1063px]" data-name="image 45" data-node-id="95:116586">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage45} />
      </div>
    </div>
  );
}

function Frame19371CaseDesignSystem5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="95:116527">
      <Frame19375CaseDesignSystem2 />
    </div>
  );
}

function Frame19235CaseDesignSystem5() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1110px] relative shrink-0 w-full" data-node-id="95:116526">
      <Frame19371CaseDesignSystem5 />
    </div>
  );
}

function SectionCaseDesignSystem11() {
  return (
    <div className="bg-[#f4f4f4] content-stretch flex flex-col items-center overflow-clip pb-[120px] relative shrink-0 w-full" data-name="Section" data-node-id="95:116525">
      <Frame19235CaseDesignSystem5 />
    </div>
  );
}

function Frame19232CaseDesignSystem() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="94:628">
      <Frame19356CaseDesignSystem />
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
      <SectionCaseDesignSystem10 />
      <SectionCaseDesignSystem11 />
    </div>
  );
}

function CaseDesignSystemCaseDesignSystem() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-breakpoint="true" data-breakpoint-id="node-94_627" data-height="11280.904296875" data-name="Case Design System" data-node-id="94:627" data-width="1280">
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