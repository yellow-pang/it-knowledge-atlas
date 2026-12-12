"use client";

import { useEffect, useState } from "react";

export const signInAgain = "새 탭에서 로그인한 뒤 다시 시도해 주세요.";

// 바뀐 선택에 이전 응답이 섞이지 않도록 요청 키와 결과를 함께 보관한다.
export function useResource<T>(url: string | null, body?: string, cacheSize = 0) {
  const [attempt, retry] = useState(0);
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>();
  // 지도처럼 같은 자료를 오가는 경우에만 이 컴포넌트 안에서 성공한 GET을 재사용한다.
  const [cache, setCache] = useState<Map<string, T>>();
  const cached = url && !body ? cache?.get(url) : undefined;
  const key = JSON.stringify([url, body, attempt]);

  useEffect(() => {
    if (!url || cached !== undefined) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function load(target: string) {
      try {
        const response = await fetch(target, {
          signal, cache: "no-store",
          ...(body && { method: "POST", headers: { "Content-Type": "application/json" }, body }),
        });
        if (!response.ok) {
          if (!signal.aborted) setResult({ key, error: response.status === 401 ? signInAgain : "자료를 불러오지 못했습니다." });
          return;
        }
        const data: T = await response.json();
        if (signal.aborted) return;
        if (cacheSize && !body) {
          setCache(previous => {
            const next = new Map(previous).set(target, data);
            if (next.size > cacheSize) next.delete(next.keys().next().value!);
            return next;
          });
        } else setResult({ key, data });
      } catch {
        if (!signal.aborted) setResult({ key, error: "연결을 확인해 주세요." });
      }
    }
    const timer = setTimeout(() => void load(url), body ? 180 : 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [url, body, key, cached, cacheSize]);

  const current = result?.key === key ? result : undefined;
  return { data: cached ?? current?.data, error: current?.error, retry: () => retry(n => n + 1) };
}
