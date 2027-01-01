import { useEffect, useRef, useState } from "react";

function BackButton() {
  return (
    <a
      className="bg-black flex items-center cursor-pointer fixed left-[10px] top-[10px] min-[1280px]:left-[20px] min-[1280px]:top-[20px] rounded-[360px] shadow-[0px_2px_0px_0px_#0000000a] z-[9999]"
      href="/"
      target="_self"
      data-name="Button"
    >
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[22px] py-[11px] relative size-full">
          <div className="bg-[#ffffff00] relative shrink-0" data-name="Icon-Wrapper">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
              <div className="relative shrink-0 size-[14px]" data-name="wrapper">
                <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
                  <g id="wrapper">
                    <path d="M10.1113 1.10487C10.1925 1.04088 10.3122 1.09808 10.3125 1.20253V2.41053C10.3125 2.48708 10.2771 2.56092 10.2178 2.6078L4.59278 6.9994L10.2178 11.39C10.2772 11.4369 10.3125 11.5107 10.3125 11.5873V12.7953C10.3123 12.8998 10.1941 12.9577 10.1113 12.8939L3.06739 7.39198C3.00767 7.34551 2.95907 7.2861 2.92579 7.21815C2.89253 7.15017 2.87507 7.07508 2.875 6.9994C2.875 6.92373 2.8926 6.84865 2.92579 6.78065C2.95909 6.71256 3.00755 6.65238 3.06739 6.60585L10.1113 1.10487Z" fill="white" id="Union" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[15px] text-center text-white whitespace-nowrap">
            Back
          </p>
        </div>
      </div>
    </a>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-[13px] font-bold uppercase tracking-[0.04em] text-[#005fb8]">
      {children}
    </p>
  );
}

function SolutionBadge() {
  return (
    <span className="inline-block w-fit rounded-[4px] bg-[#9cf5a4] px-[8px] py-[2px] text-[12px] font-semibold leading-[1.3] text-[#0e700e]">
      Solution
    </span>
  );
}

function CubeBullet() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="mt-[2px] shrink-0"
    >
      <polygon points="12,2 21,7 12,12 3,7" fill="#66b2ff" />
      <polygon points="3,7 12,12 12,22 3,17" fill="#1a84e8" />
      <polygon points="21,7 12,12 12,22 21,17" fill="#005fb8" />
    </svg>
  );
}

const variationSlides = [
  {
    src: "/assets/aistudio/ottava_milestones_01_fbac31fc.webp",
    alt: "Variation 1: Simple table view of milestones by stage",
  },
  {
    src: "/assets/aistudio/ottava_milestones_02_2cabe87e.webp",
    alt: "Variation 2: Multi-column grid layout of milestones by stage",
  },
  {
    src: "/assets/aistudio/ottava_milestones_03_9bcc2406.webp",
    alt: "Variation 3: Card-based columns of milestones by stage",
  },
  {
    src: "/assets/aistudio/ottava_milestones_04_bc9c519b.webp",
    alt: "Variation 4: Overview panel with stage progress rings and milestone list",
  },
  {
    src: "/assets/aistudio/ottava_milestones_05_8eef858e.webp",
    alt: "Variation 5: Custom overview featuring robotics illustration and pie chart progress",
  },
];

const slideTranslateClasses = [
  "translate-x-0",
  "-translate-x-full",
  "-translate-x-[200%]",
  "-translate-x-[300%]",
  "-translate-x-[400%]",
];

function DesignVariationsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoStopped, setIsAutoStopped] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = carouselRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isAutoStopped || !isInView) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % variationSlides.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isAutoStopped, isInView]);

  const goPrev = () => {
    setIsAutoStopped(true);
    setActiveIndex((prev) => (prev - 1 + variationSlides.length) % variationSlides.length);
  };

  const goNext = () => {
    setIsAutoStopped(true);
    setActiveIndex((prev) => (prev + 1) % variationSlides.length);
  };

  return (
    <div
      ref={carouselRef}
      className="mt-2 flex flex-col gap-3"
      aria-roledescription="carousel"
      aria-label="Dynamics 365 milestone design variations"
    >
      <div className="flex w-full items-center justify-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous variation"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-[#242424] shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-colors hover:border-black hover:bg-black hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M9 2.5L4.5 7L9 11.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="relative aspect-[1600/1024] min-w-0 flex-1 max-w-[80%] overflow-hidden rounded-[4px] border border-black/10 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <div
            className={`flex h-full w-full transition-transform duration-500 ease-in-out motion-reduce:transition-none ${slideTranslateClasses[activeIndex]}`}
          >
            {variationSlides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                aria-hidden={index !== activeIndex}
                className="block h-full w-full shrink-0 object-contain"
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next variation"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-[#242424] shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-colors hover:border-black hover:bg-black hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M5 2.5L9.5 7L5 11.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Select variation">
        {variationSlides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show variation ${index + 1} of ${variationSlides.length}`}
              onClick={() => {
                setIsAutoStopped(true);
                setActiveIndex(index);
              }}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                isActive ? "w-6 bg-[#005fb8]" : "w-2 bg-black/20 hover:bg-black/40"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

function ColorPaletteSlider() {
  const [position, setPosition] = useState(50);
  const [showTooltip, setShowTooltip] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setShowTooltip(false);
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setShowTooltip(false);
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setShowTooltip(false);
      setPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setShowTooltip(false);
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setShowTooltip(false);
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Compare original J&J red and gray palette with the new accessible color palette"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative mt-2 aspect-[1600/1469] w-full cursor-ew-resize select-none touch-none overflow-hidden rounded-[4px] border border-black/10 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005fb8]"
    >
      {/* Base image: Before (original J&J red and gray brand palette) */}
      <img
        src="/assets/aistudio/dataviz_colors_1_851330e5.webp"
        alt="Dashboard using the original J&J red and gray color palette"
        draggable={false}
        className="pointer-events-none block h-full w-full object-contain"
      />
      {/* Top clipped image: After (balanced accessible palette) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src="/assets/aistudio/dataviz_colors_2_338a20ae.webp"
          alt="Dashboard using the new balanced accessible color palette"
          draggable={false}
          className="block h-full w-full object-contain"
        />
      </div>
      {/* Corner labels */}
      <span
        className={`pointer-events-none absolute left-3 top-3 rounded-[4px] bg-black px-2.5 py-1 text-[12px] font-semibold leading-none text-white transition-opacity ${
          position < 14 ? "opacity-0" : "opacity-100"
        }`}
      >
        After
      </span>
      <span
        className={`pointer-events-none absolute right-3 top-3 rounded-[4px] bg-black px-2.5 py-1 text-[12px] font-semibold leading-none text-white transition-opacity ${
          position > 86 ? "opacity-0" : "opacity-100"
        }`}
      >
        Before
      </span>
      {/* Draggable divider line & handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#005fb8] text-white shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
          {showTooltip && (
            <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-black px-3 py-2 text-[12px] font-medium leading-none text-white shadow-[0_4px_12px_rgba(0,0,0,0.28)]">
              Drag slider to compare
              <span className="absolute left-1/2 top-full -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-black" />
            </div>
          )}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5.5 4L2 8L5.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.5 4L14 8L10.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

const takeaways = [
  {
    title: "Fluent UI vs. Dynamics 365",
    description:
      "Not all Fluent UI components are available or behave the same way in Dynamics 365, requiring adjustments to match the platform's capabilities.",
  },
  {
    title: "Native vs. custom components",
    description:
      "Understanding which components were available natively and which required custom PCF development helped guide design decisions.",
  },
  {
    title: "No single source of truth",
    description:
      "Fluent UI documentation, Power Apps capabilities, and the actual Dynamics interface didn't always align, making it challenging to build a reliable UI kit.",
  },
];

const strategyCards = [
  {
    title: "Learn and reuse existing patterns.",
    description:
      "Designs that follow native Dynamics patterns are generally easier to implement and less likely to run into platform limitations.",
  },
  {
    title: "Validate feasibility early.",
    description:
      "Involve developers from the beginning. Platform constraints can rule out certain ideas, and getting a second opinion can help when developers have different levels of Dynamics experience.",
  },
  {
    title: "Be selective with custom solutions.",
    description:
      "PCF components can extend the platform, but often require significant development effort. Critical features may justify that investment, with support from both engineering and product.",
  },
];

export default function CrmConsolidation() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const demoVideoRef = useRef<HTMLVideoElement>(null);

  const applyPlaybackSpeed = (video: HTMLVideoElement | null, rate: number) => {
    if (!video) return;
    video.defaultPlaybackRate = rate;
    video.playbackRate = rate;
  };

  useEffect(() => {
    applyPlaybackSpeed(heroVideoRef.current, 2);
    applyPlaybackSpeed(demoVideoRef.current, 0.75);
  }, []);

  return (
    <article className="min-h-dvh w-full bg-white font-['Inter',sans-serif] text-[#242424]">
      <BackButton />

      {/* 01. The Project */}
      <section className="w-full bg-white pt-16 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <video
            ref={heroVideoRef}
            src="/assets/aistudio/cubes_no_pulse__2__6d105df0.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => applyPlaybackSpeed(e.currentTarget, 2)}
            onPlay={(e) => applyPlaybackSpeed(e.currentTarget, 2)}
            aria-label="Animated illustration showing legacy CRM systems consolidating into Microsoft Dynamics 365 for J&J MedTech"
            className="mb-8 block aspect-video w-full"
          />
          <div className="flex flex-col gap-3">
            <Eyebrow>01. The Project</Eyebrow>
            <h1 className="text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-black md:text-[38px]">
              Butterfly - Unified CRM Experience
            </h1>
          </div>
          <div className="flex flex-col gap-4 text-[16px] leading-[1.55] text-[#242424]">
            <p>
              Butterfly was a large-scale initiative to consolidate 14 CRM systems into Microsoft Dynamics.
            </p>
            <p>
              I worked as a Senior UX Designer on Capital Sales, the most complex and business-critical workstream. Beyond designing that experience, I also led the design strategy for the broader migration. I pivoted the team toward Microsoft Fluent UI and created a shared UI kit to establish consistent patterns, and give teams a scalable foundation for building across Dynamics.
            </p>
          </div>
          <img
            src="/assets/aistudio/dualto_summary_2d6a4d2d.webp"
            alt="J&J MedTech Capital Selling Pro opportunity screen with AI summary in Microsoft Dynamics 365"
            className="mt-2 block h-auto w-full rounded-[4px] border border-black/10 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
          />
        </div>
      </section>

      {/* 02. The Challenge — Extreme limitations */}
      <section className="w-full bg-white pt-8 pb-20 md:pt-12 md:pb-28">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>02. The Challenge</Eyebrow>
            <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-black md:text-[32px]">
              Extreme limitations
            </h2>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            Microsoft Dynamics is a highly structured platform with limited flexibility for UI customization. Many native components and behaviors are difficult to change without custom development.
          </p>
          <img
            src="/assets/aistudio/desinger_and_dev_604c81ab.webp"
            alt="Designer proposing an idea while developer signals a platform limitation"
            className="block h-auto w-full max-w-[227px]"
          />
          <div className="mt-2 flex flex-col gap-3">
            <SolutionBadge />
            <p className="text-[16px] font-medium leading-[1.55] text-[#1a1a1a]">
              To navigate these constraints, I developed a practical design strategy that I also shared with other designers working on the migration:
            </p>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-[800px] px-6">
          <div className="flex flex-col gap-4">
            {strategyCards.map((item) => (
              <div key={item.title} className="bg-[#e0f4fc] px-6 py-6 md:px-8 md:py-7">
                <div className="flex items-start gap-4 text-[15px] leading-[1.55] text-[#1a1a1a]">
                  <CubeBullet />
                  <div>
                    <strong className="font-bold text-black">{item.title}</strong>
                    <br />
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* An additional layer of complexity */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-black md:text-[32px]">
            An additional layer of complexity
          </h2>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            On top of the platform limitations, the project already had a custom design system that differed in several ways from native Microsoft Fluent UI patterns. With multiple large teams working independently, these differences led to inconsistent design decisions and implementations across the product.
          </p>
          <div className="mt-2 flex flex-col gap-3">
            <SolutionBadge />
            <p className="text-[16px] leading-[1.55] text-[#242424]">
              Since the migration was still in its early stages, I saw an opportunity to make a major strategic change: ditch the custom in-house design system and adopt native Microsoft Fluent UI instead. This eliminated unnecessary complexity, reduced the gap between design and implementation, and gave all teams a common foundation to work from. To make the transition even smoother and speed up designers&apos; workflow, I built a dedicated{" "}
              <a
                href="#ui-kit"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("ui-kit")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[#005fb8] underline underline-offset-2 transition-colors hover:text-[#00458a]"
              >
                Dynamics UI Kit
              </a>{" "}
              in Figma.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-[800px] px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <img
              src="/assets/aistudio/fluent_cover_8568d865.webp"
              alt="Fluent 2 web design system cover"
              className="block h-auto w-full rounded-[4px] border border-black/10 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
            />
            <img
              src="/assets/aistudio/kit_cover_23d96cc2.webp"
              alt="Microsoft Dynamics UI Kit cover"
              className="block h-auto w-full rounded-[4px] border border-black/10 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
            />
          </div>
        </div>
      </section>

      {/* 03. CRM Designs — Capital sales CRM & UX Research */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>03. CRM Designs</Eyebrow>
            <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-black md:text-[32px]">
              Capital sales CRM
            </h2>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            Capital Sales CRM is a Microsoft Dynamics 365-based platform designed to support Johnson &amp; Johnson&apos;s capital equipment sales process. It helps sales teams manage opportunities, track deal progress, coordinate with stakeholders, and navigate complex sales cycles from initial engagement to deal closure.
          </p>
          <div className="mt-2 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold leading-[1.4] text-black">
              UX Research &amp; Evaluation
            </h3>
            <p className="text-[16px] leading-[1.55] text-[#242424]">
              I joined the project after several core workflows were built and ran moderated usability testing with sales reps covering opportunity creation, sales stages, milestones, and stakeholder management. I then delivered UX review documents detailing usability issues and actionable improvements.
            </p>
            <p className="text-[16px] leading-[1.55] text-[#242424]">
              For a more complex project, I mapped key user personas and interviewed reps from each group to understand how they used the legacy CRM, capturing their workflows, needs, and pain points to bring essential functionality into the new design.
            </p>
          </div>
          <div className="mt-2 bg-[#a8bfc8] p-8">
            <img
              src="/assets/aistudio/cpq_research_c9b7cc7b.webp"
              alt="Legacy CRM user personas and workflow research matrix"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Designs & Prototyping */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Designs &amp; Prototyping
          </h3>
          <div className="flex flex-col gap-4 text-[16px] leading-[1.55] text-[#242424]">
            <p>
              Depending on the complexity of the workflow, I used different design and prototyping approaches.
            </p>
            <p>
              For workflows focused primarily on layout and information hierarchy, I created traditional Figma designs and prototypes. This allowed me to quickly explore multiple design variations and compare different solutions.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1216px] px-6">
          <img
            src="/assets/aistudio/butterfly_designs_a_7dbf28fd.webp"
            alt="Traditional Figma designs and prototypes showing Dynamics 365 opportunity summary, stakeholder hierarchy, and activity dashboard"
            className="block h-auto w-full"
          />
        </div>
      </section>

      {/* Design variations */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            In one example, stakeholders wanted a more visually engaging design. Knowing the limitations of Microsoft Dynamics 365, I created several design variations, starting with a simple, practical solution that would be easy to implement and gradually exploring more customized, visually appealing options.
          </p>
          <DesignVariationsCarousel />
        </div>
      </section>

      {/* Power BI Dashboards Directory */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            In another example the development team decided to embed a Dashboards Directory page directly from Power BI into Microsoft Dynamics 365. I collaborated with a Power BI developer to create designs that matched the Dynamics interface while staying within Power BI&apos;s technical limitations. The goal was to make the embedded experience feel like a natural part of the CRM.
          </p>
          <div className="mt-2 bg-[#a8bfc8] p-8">
            <img
              src="/assets/aistudio/dashboards_homepage_9a62ba0a.webp"
              alt="Before and after comparison of the embedded Power BI Dashboards Directory matching Microsoft Dynamics 365"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Figma Make interactive prototypes */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            For workflows involving more complex interactions, I used Figma Make to build functional, interactive prototypes that demonstrated realistic user experiences. These prototypes were also used during monthly demos to showcase proposed solutions and gather stakeholder feedback.
          </p>
          <video
            ref={demoVideoRef}
            src="/assets/aistudio/dualto_demo_cropped_70a14b91.mp4"
            controls
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={(e) => applyPlaybackSpeed(e.currentTarget, 0.75)}
            aria-label="Interactive Figma Make prototype demo of the Dynamics 365 opportunity workflow"
            className="mt-2 block aspect-[2560/1230] w-full rounded-[4px] border border-black/10 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
          />
        </div>
      </section>

      {/* 04. UI Kit */}
      <section id="ui-kit" className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>04. UI Kit</Eyebrow>
            <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-black md:text-[32px]">
              Microsoft Dynamics UI Kit
            </h2>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            To improve design consistency and streamline the design process, I started building a reusable UI kit in Figma specifically for Microsoft Dynamics 365. Based on Microsoft&apos;s Fluent UI design system, the kit includes common interface components and patterns adapted to the capabilities and limitations of Dynamics 365. The goal was to make it easier to create consistent, realistic designs while reducing repetitive work and keeping proposed solutions aligned with what developers could actually implement.
          </p>
        </div>
        <div className="mx-auto mt-8 w-full max-w-[1800px] px-4 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row">
            <div className="md:min-w-0 md:flex-[0.986_1_0%]">
              <img
                src="/assets/aistudio/kit_sample_01_faab1cd8.webp"
                alt="Microsoft Dynamics UI Kit: Ribbon, command bar, and complex menu components"
                className="block h-auto w-full"
              />
            </div>
            <div className="md:min-w-0 md:flex-[0.897_1_0%]">
              <img
                src="/assets/aistudio/kit_sample_02_ecefdd8a.webp"
                alt="Microsoft Dynamics UI Kit: Page header, complex record header with BPF, and business process flow components"
                className="block h-auto w-full"
              />
            </div>
            <div className="md:min-w-0 md:flex-[0.722_1_0%]">
              <img
                src="/assets/aistudio/kit_sample_03_fb842f44.webp"
                alt="Microsoft Dynamics UI Kit: Vertical and horizontal form components"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[800px] px-6">
          <p className="text-[16px] font-medium leading-[1.5] text-[#1a1a1a]">
            Key takeaways:
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-[800px] px-6">
          <div className="flex flex-col gap-4">
            {takeaways.map((item) => (
              <div key={item.title} className="bg-[#e0f4fc] px-6 py-6 md:px-8 md:py-7">
                <div className="flex items-start gap-4 text-[15px] leading-[1.55] text-[#1a1a1a]">
                  <CubeBullet />
                  <div>
                    <strong className="font-bold text-black">{item.title}</strong>
                    <br />
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization Components */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Data Visualization Components
          </h3>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            I also worked on data visualization and chart components for the UI kit, focusing on consistency, readability, and usability across dashboards. This included exploring different chart types, defining visual styles and reusable patterns, and considering Power BI&apos;s capabilities and limitations to ensure the designs were practical to implement.
          </p>
          <div className="mt-2 grid grid-cols-1 gap-6 md:grid-cols-2">
            <img
              src="/assets/aistudio/chart_sample_1_7ce07606.webp"
              alt="Data visualization components: vertical and horizontal bar and stacked bar charts"
              className="block h-auto w-full rounded-[4px]"
            />
            <img
              src="/assets/aistudio/chart_sample_2_01d13444.webp"
              alt="Data visualization components: pie and donut chart variations"
              className="block h-auto w-full rounded-[4px]"
            />
          </div>
        </div>
      </section>

      {/* Color Palette & Accessibility */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Color Palette &amp; Accessibility
          </h3>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            One important design decision was to introduce a more balanced color palette instead of strictly following J&amp;J&apos;s brand guidelines, which rely heavily on bright red and multiple shades of gray. Given the complexity of Microsoft Dynamics 365 and its numerous dashboards and reports, excessive use of red could overwhelm users, while subtle gray variations could create accessibility challenges. I explored alternative colors to improve visual hierarchy, readability, and accessibility while maintaining a connection to the J&amp;J brand.
          </p>
          <ColorPaletteSlider />
        </div>
      </section>

      {/* Dashboard Template */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Dashboard Template
          </h3>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            I created a reusable dashboard template in Figma to give designers a starting point for new dashboards. The template provides a consistent layout and reusable chart components, helping designers work faster while maintaining visual consistency across different dashboard experiences.
          </p>
          <div className="mt-2 grid grid-cols-1 gap-6 md:grid-cols-2">
            <img
              src="/assets/aistudio/dashboard_template_1_b9d35fa9.webp"
              alt="Dashboard template wireframe showing filters, KPIs, trend and comparison charts, and data table structure"
              className="block h-auto w-full rounded-[4px]"
            />
            <img
              src="/assets/aistudio/dashboard_template_2_d4ace8f7.webp"
              alt="Completed dashboard template populated with KPI cards, line, donut, and bar charts, and records table"
              className="block h-auto w-full rounded-[4px]"
            />
          </div>
        </div>
      </section>
    </article>
  );
}
