// 배포된 원고를 요청 처리 전에 색인한다. 개인 학습 기록은 요청 시점에 조회한다.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NODE_ENV === "production") {
    const { getCatalog } = await import("./lib/catalog");
    getCatalog();
  }
}
