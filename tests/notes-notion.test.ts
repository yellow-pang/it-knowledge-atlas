import assert from "node:assert/strict";
import test from "node:test";
import { inspectNotionMarkdown } from "../lib/notes-notion.ts";

test("Notion 내보내기에서 원문 행과 참조 종류를 대조한다", () => {
  const text = [
    "# 학습 자료",
    "출처: https://example.test/spec",
    "## 구조",
    "| 이름 |",
    "| --- |",
    "| 예시 |",
    "![그림](assets/layout%20v2.png)",
    '[첨부](<assets/설명서 (초안).pdf> "설명") [CSV](assets/list.csv) [문서](../outline.md#review)',
    "[위치](#다음) [Notion](https://demo.notion.site/page) [외부](https://example.test/guide)",
    "## 다음",
    '<img src="assets/후속.png">',
    "```md",
    "## 코드 속 제목",
    "[코드 속 링크](fake.md)",
    "```",
    '코드 예제 `![예제](fake.png)`와 [실제 링크](assets/예시(1).zip "파일")',
  ].join("\n");
  const { sections, materials, metadata } = inspectNotionMarkdown("example.md", text);
  assert.equal(metadata.source, "https://example.test/spec");
  assert.deepEqual(sections.map(({ title, firstBodyLine, lastBodyLine }) => [title, firstBodyLine, lastBodyLine]), [
    ["학습 자료", 1, 16], ["구조", 4, 9], ["다음", 11, 16],
  ]);
  assert.deepEqual(materials.map(({ kind, line, text }) => [kind, line, text]), [
    ["외부 링크", 2, "https://example.test/spec"],
    ["Markdown 표", 4, "| 이름 |"],
    ["로컬 그림", 7, "assets/layout%20v2.png"],
    ["로컬 파일 참조", 8, "assets/설명서 (초안).pdf"],
    ["CSV 첨부", 8, "assets/list.csv"],
    ["로컬 문서 링크", 8, "../outline.md#review"],
    ["문서 안 위치", 9, "#다음"],
    ["Notion 링크", 9, "https://demo.notion.site/page"],
    ["외부 링크", 9, "https://example.test/guide"],
    ["로컬 그림", 11, "assets/후속.png"],
    ["로컬 파일 참조", 16, "assets/예시(1).zip"],
  ]);
});

test("원문 전체와 선택 본문의 BOM, 줄바꿈 및 코드 들여쓰기를 보존한다", () => {
  const firstBody = "\r\n    indented code  \r\n\r\n";
  const secondBody = "설명  \r";
  const text = `\uFEFF# 자료\r\n## 첫 구간\r\n${firstBody}## 다음\r${secondBody}`;
  const { sections } = inspectNotionMarkdown("example.md", text);
  assert.deepEqual(sections.map(section => section.body), [text, firstBody, secondBody]);
});
