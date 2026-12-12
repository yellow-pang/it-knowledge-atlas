"use client";

import Link from "next/link";
import { useState } from "react";
import { pageSize } from "@/lib/pagination";
import type { listItem } from "@/lib/today";
import { useResource } from "./use-resource";

type Page = { items: ReturnType<typeof listItem>[]; total: number };

export function ConceptList({ items, practice }: Pick<Page, "items"> & { practice?: boolean }) {
  return (
    <ul className="concept-list">
      {items.map(({ id, name, label }) => (
        <li key={id}>
          <Link prefetch={false} href={practice ? `/practice?concept=${id}` : `/concepts/${id}`}>
            <span>{name}</span>
            <small>{label}</small>
            <span aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Pagination({ offset, total, change }: { offset: number; total: number; change: (n: number) => void }) {
  if (!offset && total <= pageSize) return null;
  return (
    <div className="inline-actions">
      <button disabled={!offset} onClick={() => change(Math.max(0, offset - pageSize))}>← 이전</button>
      <span>{Math.floor(offset / pageSize) + 1} / {Math.max(1, Math.ceil(total / pageSize))}</span>
      <button disabled={offset + pageSize >= total} onClick={() => change(offset + pageSize)}>다음 →</button>
    </div>
  );
}

export function CatalogList({ list, summary, first }: {
  list: "all" | "fresh" | "due"; summary?: string; first?: Page;
}) {
  const [open, setOpen] = useState(!summary);
  const [offset, setOffset] = useState(0);
  const initial = !offset && first;
  const result = useResource<{ items: Page["items"]; total?: number }>(open && !initial ? `/api/catalog?list=${list}&offset=${offset}` : null);
  const page = initial || result.data;
  const content = page ? (
    <>
      <Pagination offset={offset} total={first?.total ?? page.total ?? 0} change={setOffset} />
      {page.items.length ? <ConceptList items={page.items} practice={list === "due"} /> : <p>표시할 개념이 없습니다.</p>}
    </>
  ) : <p role="status">{result.error
    ? <>{result.error}
      <span className="inline-actions">
        {offset > 0 && <button onClick={() => setOffset(offset - pageSize)}>← 이전 쪽</button>}
        <button onClick={result.retry}>다시 시도</button>
      </span>
    </>
    : "목록을 불러오는 중입니다."}</p>;
  return summary ? (
    <details onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>{summary}</summary>
      {open && content}
    </details>
  ) : content;
}
