import { AllProjectsLink, BreakdownFigure } from "@/features/projects/shared";

import { FACTS } from "../../constants/overview";

export function AstralHeader() {
  return (
    <header className="flex w-full flex-col gap-10">
      <AllProjectsLink section="work" className="w-fit py-2 text-gray-400 hover:text-gray-200" />

      <div className="flex flex-col gap-3">
        <h1 className="text-lilac w-fit text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.035em]">
          Astral Payroll
        </h1>
        <p className="max-w-xl text-[18px] text-body">
          Payroll for companies in the Philippines, made so the person running it always knows what to do next.
        </p>
      </div>

      <BreakdownFigure
        src="/images/projects/astral/landing.webp"
        alt="Astral landing page with the headline Philippine payroll, right to the centavo"
        caption="The landing page. On the site, dragging the salary changes the payslip."
        width={2160}
        height={1215}
        isPriority
      />

      <dl className="grid w-full grid-cols-2 gap-y-5 border-y border-gray-900 py-5 sm:grid-cols-4">
        {FACTS.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-[14px] text-gray-400">{label}</dt>
            <dd className="text-[16px] font-medium text-gray-200">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
