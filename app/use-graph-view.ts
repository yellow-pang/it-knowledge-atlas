"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";

type Point = { x: number; y: number };
const initial = { zoom: 1, x: 0, y: 0 };
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function localPoint(element: HTMLElement, event: { clientX: number; clientY: number }) {
  const rect = element.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

export function useGraphView(width: number, height: number) {
  const [view, setView] = useState(initial);
  const pointers = useRef(new Map<number, Point>());
  const moved = useRef(false);

  // 휠은 커서 아래, 두 손가락은 중점 아래의 개념을 유지하며 확대한다.
  const transform = useCallback((factor: number, from: Point, to = from) => {
    setView(previous => {
      const zoom = clamp(previous.zoom * factor, .65, 3);
      const ratio = zoom / previous.zoom;
      const x = clamp(to.x + (previous.x - from.x) * ratio, width * (.25 - zoom), width * .75);
      const y = clamp(to.y + (previous.y - from.y) * ratio, height * (.25 - zoom), height * .75);
      return x === previous.x && y === previous.y && zoom === previous.zoom ? previous : { x, y, zoom };
    });
  }, [width, height]);

  const changeZoom = (factor: number) => transform(factor, { x: width / 2, y: height / 2 });
  const reset = () => setView(initial);

  function reveal(px: number, py: number) {
    const x = px * view.zoom + view.x;
    const y = py * view.zoom + view.y;
    if (x < 48 || x > width - 48 || y < 24 || y > height - 48) {
      transform(1, { x, y }, { x: width / 2, y: height / 2 });
    }
  }

  const ref = useCallback((element: HTMLDivElement | null) => {
    if (!element) return;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || !event.deltaY) return;
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 0 ? 1 : 32);
      transform(Math.exp(-delta * .002), localPoint(event.currentTarget as HTMLElement, event));
    }
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [transform]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const active = pointers.current;
    if (event.button !== 0 || active.size >= 2) return;
    moved.current = active.size > 0;
    active.set(event.pointerId, localPoint(event.currentTarget, event));
    // 버튼에서 시작한 탭은 버튼이 계속 받아야 한다.
    const owner = (event.target as Element).closest("button") ?? event.currentTarget;
    owner.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const active = pointers.current;
    const from = active.get(event.pointerId);
    if (!from) return;
    const to = localPoint(event.currentTarget, event);
    if (!moved.current && distance(from, to) < 5) return;
    moved.current = true;
    active.set(event.pointerId, to);
    const other = [...active.values()].find(point => point !== to);
    if (other) {
      const factor = distance(to, other) / Math.max(1, distance(from, other));
      transform(factor, midpoint(from, other), midpoint(to, other));
    } else transform(1, from, to);
  }

  function endPointer(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (moved.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const step = event.shiftKey ? 100 : 40;
    switch (event.key) {
      case "+": case "=": changeZoom(1.25); break;
      case "-": changeZoom(1 / 1.25); break;
      case "0": reset(); break;
      case "ArrowLeft": transform(1, initial, { x: -step, y: 0 }); break;
      case "ArrowRight": transform(1, initial, { x: step, y: 0 }); break;
      case "ArrowUp": transform(1, initial, { x: 0, y: -step }); break;
      case "ArrowDown": transform(1, initial, { x: 0, y: step }); break;
      default: return;
    }
    event.preventDefault();
  }

  return {
    ...view, changeZoom, reset, reveal,
    handlers: {
      ref, onPointerDown, onPointerMove, onPointerUp: endPointer, onPointerCancel: endPointer,
      onLostPointerCapture: endPointer, onClickCapture, onKeyDown,
    },
  };
}
