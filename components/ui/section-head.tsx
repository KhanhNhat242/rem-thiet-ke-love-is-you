import type { ReactNode } from "react";
import { vn } from "@/lib/text";

type Props = { title: string; action?: ReactNode };

export function SectionHead({ title, action }: Props) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-11">
      <h2 className="title">{vn(title)}</h2>
      {action}
    </div>
  );
}
