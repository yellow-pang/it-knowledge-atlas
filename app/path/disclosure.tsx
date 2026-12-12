import { useState, type ReactNode } from "react";

export function Disclosure({ title, active = false, children, className }: {
  title: string; active?: boolean; children: ReactNode; className?: string;
}) {
  // 처음 펼칠 때만 내용을 만들고 접은 뒤에도 비교 선택과 조회 결과를 유지한다.
  const [open, setOpen] = useState<boolean | undefined>(active ? true : undefined);
  return (
    <details className={className} open={open ?? false} onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>{title}</summary>
      {open !== undefined && children}
    </details>
  );
}
