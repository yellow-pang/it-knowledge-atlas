"use client";

import { useEffect, useState } from "react";

export const signInAgain = "새 탭에서 로그인한 뒤 다시 시도해 주세요.";

// 바뀐 선택에 이전 응답이 섞이지 않도록 요청 키와 결과를 함께 보관한다.
export function useResource<T>(url: string | null, body?: string) {
  const [attempt, retry] = useState(0);
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>();
  const key = JSON.stringify([url, body, attempt]);

  useEffect(() => {
    if (!url) return;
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
        if (!signal.aborted) setResult({ key, data });
      } catch {
        if (!signal.aborted) setResult({ key, error: "연결을 확인해 주세요." });
      }
    }
    const timer = setTimeout(() => void load(url), body ? 180 : 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [url, body, key]);

  const current = result?.key === key ? result : undefined;
  return { data: current?.data, error: current?.error, retry: () => retry(n => n + 1) };
}
