type NotionSection = { title: string; body: string; line: number };
type Material = { kind: "표" | "그림" | "링크"; line: number; text: string };

function metadataValue(line: string, keys: RegExp) {
  const property = line.match(/^\s*(?:[-*]\s+)?([^:：]+)[:：]\s*(.+)\s*$/);
  return property && keys.test(property[1].replace(/\*/g, "").trim()) ? property[2] : undefined;
}

function isNotionLink(destination: string) {
  if (/^(?:#|[.]{1,2}\/)/.test(destination) || !/^https?:\/\//i.test(destination)) return true;
  try {
    return /(?:^|\.)notion\.(?:so|site|com)$/i.test(new URL(destination).hostname);
  } catch {
    return false;
  }
}

export function inspectNotionMarkdown(name: string, text: string) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  const headings: { title: string; depth: number; offset: number }[] = [];
  const materials: Material[] = [];
  const metadata: { source?: string; created?: string; updated?: string } = {};
  let openFence: string | undefined;
  for (const [offset, line] of lines.entries()) {
    const fence = line.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/);
    if (fence) {
      if (!openFence) openFence = fence[1];
      else if (openFence[0] === fence[1][0] && fence[1].length >= openFence.length && !fence[2].trim()) openFence = undefined;
      continue;
    }
    if (openFence) continue;
    const heading = line.match(/^ {0,3}(#{1,6})[ \t]+(.+)$/);
    const title = heading?.[2].replace(/\s+#+\s*$/, "").trim();
    if (heading && title) headings.push({ title, depth: heading[1].length, offset });

    metadata.source ??= metadataValue(line, /^(?:url|source(?: url)?|출처(?: url)?|원본(?: url)?)$/i);
    metadata.created ??= metadataValue(line, /^(?:created(?: at| time| date)?|date created|작성(?:일| 시각| 시간)|생성(?:일| 시각| 시간)?)$/i);
    metadata.updated ??= metadataValue(line, /^(?:(?:last )?(?:edited|modified|updated)(?: at| time| date)?|수정(?:일| 시각| 시간)|마지막(?: 편집| 수정)(?: 시각| 시간)?)$/i);

    const lineNumber = offset + 1;
    if (/^\s*\|?\s*:?-{3,}:?\s*\|(?:\s*:?-{3,}:?\s*\|?)+\s*$/.test(line) ||
        /<table(?:\s|>)/i.test(line)) {
      const header = offset > 0 && lines[offset - 1].includes("|") ? lines[offset - 1] : line;
      materials.push({ kind: "표", line: lineNumber, text: header });
    }
    if (/!\[[^\]]*\]|<img(?:\s|>)/i.test(line)) materials.push({ kind: "그림", line: lineNumber, text: line });
    for (const link of line.matchAll(/(?<!!)\[[^\]]+\]\(<?([^)>]+)>?\)/g)) {
      const destination = link[1].trim();
      const kind = /\.csv(?:[?#]|$)/i.test(destination) ? "표" : "링크";
      const label = kind === "표" ? "CSV 첨부" : isNotionLink(destination) ? "Notion 또는 상대 링크" : "외부 링크";
      materials.push({ kind, line: lineNumber, text: `${label} · ${link[0]}` });
    }
  }
  const firstText = lines.findIndex(line => line.trim() !== "");
  const pageHeading = headings.find(heading => heading.offset === firstText && heading.depth === 1);
  const title = pageHeading?.title ?? name.replace(/(?: [a-f0-9]{32})?\.md$/i, "");
  const splitDepth = headings.some(heading => heading.depth === 1 && heading !== pageHeading) ? 1 : 2;
  const boundaries = headings.filter(heading => heading !== pageHeading && heading.depth === splitDepth);
  const sections = boundaries.map(({ title, offset }, index) => ({
    title,
    line: offset + 1,
    body: lines.slice(offset + 1, boundaries[index + 1]?.offset).join("\n").trim(),
  })).filter(section => section.body);
  const whole: NotionSection = { title: title.trim() || "가져온 노트", body: text, line: 1 };
  return { sections: [whole, ...sections], materials, metadata };
}
