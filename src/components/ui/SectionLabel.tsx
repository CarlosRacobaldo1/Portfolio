import type { ReactNode } from "react";
export function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="eyebrow mb-6.25 text-[#dce5d5] max-[761px]:text-[9px] max-[761px]:tracking-[1.6px]">
      <span className="mr-1.5 text-[#7e8a76]">{number} /</span>
      {children}
    </div>
  );
}
