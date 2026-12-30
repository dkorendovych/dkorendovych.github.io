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

function PlaceholderBox({ className = "aspect-[16/10] w-full", label }: { className?: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`bg-[#ababab] ${className}`}
    />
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
  return (
    <article className="min-h-dvh w-full bg-white font-['Inter',sans-serif] text-[#242424]">
      <BackButton />

      {/* 01. The Project */}
      <section className="w-full bg-white pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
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
              I worked as a Senior UX Designer on Capital Sales, the most complex and business-critical workstream. Beyond designing that experience, I also led the design strategy for the broader migration. I pivoted the team toward Microsoft Fluent UI and created a shared UI kit to establish consistent patterns, align the experience with J&amp;J branding, and give teams a scalable foundation for building across Dynamics.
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
        <div className="mx-auto mt-6 max-w-[1216px] px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {strategyCards.map((item) => (
              <div key={item.title} className="bg-[#e0f4fc] px-6 py-6 md:px-8 md:py-7">
                <ul className="list-disc pl-4 text-[15px] leading-[1.55] text-[#1a1a1a]">
                  <li>
                    <strong className="font-bold text-black">{item.title}</strong>
                    <br />
                    {item.description}
                  </li>
                </ul>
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
              Since the migration was still in its early stages, I saw an opportunity to make a major strategic change: ditch the custom in-house design system and adopt native Microsoft Fluent UI instead. This eliminated unnecessary complexity, reduced the gap between design and implementation, and gave all teams a common foundation to work from. To make the transition even smoother and speed up designers&apos; workflow, I built a dedicated Dynamics UI kit in Figma.
            </p>
          </div>
          <PlaceholderBox className="mt-2 aspect-[800/290] w-full" label="Custom design system to Fluent UI transition image placeholder" />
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
              When I joined the project, several core workflows had already been developed. I conducted moderated usability testing sessions with sales representatives to evaluate the existing experience, identify usability challenges, and gather feedback. The sessions focused on opportunity creation, sales stages, milestones, and stakeholder management. Based on the findings, I created UX review documents highlighting usability issues and recommending improvements to make the experience more intuitive and efficient.
            </p>
          </div>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="UX research and usability evaluation image placeholder" />
        </div>
      </section>

      {/* Legacy CRM Research */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            For a more complex project, I needed to understand how users worked with the existing legacy CRM. I identified key user personas and conducted interviews with representatives from each group to understand their workflows, needs, and pain points. These insights helped me incorporate essential functionality from the legacy system into the new design.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Legacy CRM user personas and interviews image placeholder" />
        </div>
      </section>

      {/* Designs & Prototyping */}
      <section className="w-full bg-white py-16 md:py-24">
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
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Traditional Figma designs and prototypes image placeholder" />
        </div>
      </section>

      {/* Design variations */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            In one example, stakeholders wanted a more visually engaging design. Knowing the limitations of Microsoft Dynamics 365, I created several design variations, starting with a simple, practical solution that would be easy to implement and gradually exploring more customized, visually appealing options.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Dynamics 365 design variations image placeholder" />
        </div>
      </section>

      {/* Power BI Dashboards Directory */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            In another example the development team decided to embed a Dashboards Directory page directly from Power BI into Microsoft Dynamics 365. I collaborated with a Power BI developer to create designs that matched the Dynamics interface while staying within Power BI&apos;s technical limitations. The goal was to make the embedded experience feel like a natural part of the CRM.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Embedded Power BI Dashboards Directory image placeholder" />
        </div>
      </section>

      {/* Figma Make interactive prototypes */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            For workflows involving more complex interactions, I used Figma Make to build functional, interactive prototypes that demonstrated realistic user experiences. These prototypes were also used during monthly demos to showcase proposed solutions and gather stakeholder feedback.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Figma Make interactive prototype image placeholder" />
        </div>
      </section>

      {/* 04. UI Kit */}
      <section className="w-full bg-white py-16 md:py-24">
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
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Microsoft Dynamics UI Kit image placeholder" />
          <p className="mt-4 text-[16px] font-medium leading-[1.5] text-[#1a1a1a]">
            Key takeaways:
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-[1216px] px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {takeaways.map((item) => (
              <div key={item.title} className="bg-[#e0f4fc] px-6 py-6 md:px-8 md:py-7">
                <ul className="list-disc pl-4 text-[15px] leading-[1.55] text-[#1a1a1a]">
                  <li>
                    <strong className="font-bold text-black">{item.title}</strong>
                    <br />
                    {item.description}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization Components */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Data Visualization Components
          </h3>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            I also worked on data visualization and chart components for the UI kit, focusing on consistency, readability, and usability across dashboards. This included exploring different chart types, defining visual styles and reusable patterns, and considering Power BI&apos;s capabilities and limitations to ensure the designs were practical to implement.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Data visualization components image placeholder" />
        </div>
      </section>

      {/* Color Palette & Accessibility */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Color Palette &amp; Accessibility
          </h3>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            One important design decision was to introduce a more balanced color palette instead of strictly following J&amp;J&apos;s brand guidelines, which rely heavily on bright red and multiple shades of gray. Given the complexity of Microsoft Dynamics 365 and its numerous dashboards and reports, excessive use of red could overwhelm users, while subtle gray variations could create accessibility challenges. I explored alternative colors to improve visual hierarchy, readability, and accessibility while maintaining a connection to the J&amp;J brand.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Color palette and accessibility image placeholder" />
        </div>
      </section>

      {/* Dashboard Template */}
      <section className="w-full bg-[#f0f0f0] py-16 md:py-24">
        <div className="mx-auto flex max-w-[800px] flex-col gap-6 px-6">
          <h3 className="text-[16px] font-bold leading-[1.4] text-black">
            Dashboard Template
          </h3>
          <p className="text-[16px] leading-[1.55] text-[#242424]">
            I created a reusable dashboard template in Figma to give designers a starting point for new dashboards. The template provides a consistent layout and reusable chart components, helping designers work faster while maintaining visual consistency across different dashboard experiences.
          </p>
          <PlaceholderBox className="mt-2 aspect-[800/490] w-full" label="Reusable dashboard template image placeholder" />
        </div>
      </section>
    </article>
  );
}
