import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Concept } from "./concepts.ts";
import { prerequisiteIds } from "./study-path.ts";

export type Topic = { id: string; question: string; conceptIds: string[] };

function isTopic(value: unknown): value is Topic {
  if (!value || typeof value !== "object") return false;
  const topic = value as Partial<Topic>;
  return typeof topic.id === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(topic.id)
    && typeof topic.question === "string" && topic.question.trim().length > 0
    && Array.isArray(topic.conceptIds) && topic.conceptIds.length > 0
    && topic.conceptIds.every(id => typeof id === "string");
}

// 한 분야에서 단계 번호는 한 번만 부여한다. 다른 분야와의 연결은 원래 관계에 남는다.
export function parseTopics(domain: string, input: unknown, concepts: Concept[]): Topic[] {
  const byId = new Map(concepts.filter(c => c.domains.includes(domain)).map(c => [c.id, c]));
  if (!Array.isArray(input) || !input.every(isTopic)) {
    throw new Error(`${domain}: 묶음 ID, 질문과 개념 목록을 확인하세요.`);
  }
  const ids = new Set<string>();
  const assigned = new Set<string>();
  for (const topic of input) {
    if (ids.has(topic.id)) throw new Error(`${domain}: 묶음 ID 중복 ${topic.id}`);
    ids.add(topic.id);
    for (const id of topic.conceptIds) {
      if (!byId.has(id)) throw new Error(`${domain}/${topic.id}: 이 분야에 없는 개념 ${id}`);
      if (assigned.has(id)) throw new Error(`${domain}/${topic.id}: 개념 중복 ${id}`);
      assigned.add(id);
    }
  }
  return input;
}

// 편집 순서는 검사할 때만 제약한다. 읽을 때는 선행 순환이 있어도 정상 단계를 유지한다.
export function checkTopicOrder(groups: Map<string, Topic[]>, concepts: Concept[]) {
  const byId = new Map(concepts.map(c => [c.id, c]));
  for (const [domain, topics] of groups) {
    const earlier = new Set<string>();
    for (const topic of topics) {
      for (const id of topic.conceptIds) {
        for (const before of prerequisiteIds(byId.get(id)!)) {
          if (byId.get(before)?.domains.includes(domain) && !earlier.has(before)) {
            throw new Error(`${domain}/${topic.id}: ${id} 앞에 선행 개념 ${before} 배치 필요`);
          }
        }
        earlier.add(id);
      }
    }
  }
}

export function getTopics(concepts: Concept[]) {
  const dir = join(process.cwd(), "content", "topics");
  const groups = new Map<string, Topic[]>();
  for (const file of readdirSync(dir).filter(name => name.endsWith(".json")).sort()) {
    const domain = file.slice(0, -5);
    const raw = readFileSync(join(dir, file), "utf8");
    groups.set(domain, parseTopics(domain, JSON.parse(raw), concepts));
  }
  return groups;
}
