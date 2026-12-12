type NotionSection = { title: string; body: string; line: number; firstBodyLine: number; lastBodyLine: number };
type Material = { kind: string; line: number; text: string };

function metadataValue(line: string, keys: RegExp) {
  const property = line.match(/^\s*(?:[-*]\s+)?([^:：]+)[:：]\s*(.+)\s*$/);
  return property && keys.test(property[1].replace(/\*/g, "").trim()) ? property[2].trim() : undefined;
}

function linkKind(destination: string, image: boolean) {
  if (destination.startsWith("#")) return "문서 안 위치";
  if (/^(?:https?:)?\/\//i.test(destination)) {
    if (image) return "외부 그림";
    try {
      const url = new URL(destination.startsWith("//") ? `https:${destination}` : destination);
      if (/(?:^|\.)notion\.(?:so|site|com)$/i.test(url.hostname)) return "Notion 링크";
    } catch {
      return "기타 링크";
    }
    return "외부 링크";
  }
  if (/^[a-z][a-z\d+.-]*:/i.test(destination)) return image ? "기타 그림" : "기타 링크";
  if (image) return "로컬 그림";
  const path = destination.split(/[?#]/, 1)[0];
  if (/\.md$/i.test(path)) return "로컬 문서 링크";
  if (/\.csv$/i.test(path)) return "CSV 첨부";
  return "로컬 파일 참조";
}

function lineMaterials(line: string, lineNumber: number) {
  const materials: Material[] = [];
  const markdownLink = /(?<![!\\])(!?)\[(?:[^\][\\]|\\.)*\]\((?:<([^<>\r\n]+)>|((?:[^\s()\\]|\\.|\([^()\s]*\))+))(?:[ \t]+(?:"[^"]*"|'[^']*'|\([^()]*\)))?[ \t]*\)/g;
  const remaining = line.replace(markdownLink, (_, image, angled, plain) => {
    const destination = (angled ?? plain).replace(/\\([\\()])/g, "$1");
    materials.push({ kind: linkKind(destination, !!image), line: lineNumber, text: destination });
    return " ";
  }).replace(/<img\b[^>]*>/gi, tag => {
    const source = tag.match(/\ssrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const destination = source?.[1] ?? source?.[2] ?? source?.[3];
    materials.push({ kind: destination ? linkKind(destination, true) : "HTML 그림", line: lineNumber, text: destination ?? tag });
    return " ";
  });
  for (const match of remaining.matchAll(/https?:\/\/[^\s<>"'()\[\]]+/gi)) {
    const destination = match[0].replace(/[.,;!?]+$/, "");
    materials.push({ kind: linkKind(destination, false), line: lineNumber, text: destination });
  }
  return materials;
}

export function inspectNotionMarkdown(name: string, text: string) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  const lineStarts = [0, ...Array.from(text.matchAll(/\r\n|\n|\r/g), match => match.index + match[0].length)];
  const headings: { title: string; depth: number; offset: number }[] = [];
  const materials: Material[] = [];
  const metadata: { source?: string; created?: string; updated?: string } = {};
  let openFence: string | undefined;
  for (const [offset, line] of lines.entries()) {
    const fence = line.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/);
    if (fence) {
      if (!openFence && (fence[1][0] === "~" || !fence[2].includes("`"))) openFence = fence[1];
      else if (openFence && openFence[0] === fence[1][0] && fence[1].length >= openFence.length && !fence[2].trim()) openFence = undefined;
      continue;
    }
    if (openFence) continue;
    const heading = line.match(/^ {0,3}(#{1,6})[ \t]+(.+)$/);
    const title = heading?.[2].replace(/\s+#+\s*$/, "").trim();
    if (heading && title) headings.push({ title, depth: heading[1].length, offset });

    metadata.source ??= metadataValue(line, /^(?:url|source(?: url)?|출처(?: url)?|원본(?: url)?)$/i);
    metadata.created ??= metadataValue(line, /^(?:created(?: at| time| date)?|date created|작성(?:일| 시각| 시간)|생성(?:일| 시각| 시간)?)$/i);
    metadata.updated ??= metadataValue(line, /^(?:(?:last )?(?:edited|modified|updated)(?: at| time| date)?|수정(?:일| 시각| 시간)|마지막(?: 편집| 수정)(?: 시각| 시간)?)$/i);

    const prose = line.replace(/(?<!\x60)(\x60+)(?!\x60).*?(?<!\x60)\1(?!\x60)/g, " ");
    const lineNumber = offset + 1;
    const tableDivider = prose.includes("|") && /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/.test(prose);
    const header = lines[offset - 1];
    if (tableDivider && header?.includes("|")) {
      materials.push({ kind: "Markdown 표", line: lineNumber - 1, text: header });
    } else if (/<table(?:\s|>)/i.test(prose)) {
      materials.push({ kind: "HTML 표", line: lineNumber, text: line });
    }
    materials.push(...lineMaterials(prose, lineNumber));
  }
  const firstText = lines.findIndex(line => line.trim() !== "");
  const pageHeading = headings.find(heading => heading.offset === firstText && heading.depth === 1);
  const title = pageHeading?.title ?? name.replace(/(?: [a-f0-9]{32})?\.md$/i, "");
  const splitDepth = headings.some(heading => heading.depth === 1 && heading !== pageHeading) ? 1 : 2;
  const boundaries = headings.filter(heading => heading !== pageHeading && heading.depth === splitDepth);
  const sections: NotionSection[] = boundaries.map(({ title, offset }, index) => {
    const end = boundaries[index + 1]?.offset ?? lines.length;
    return {
      title,
      line: offset + 1,
      firstBodyLine: offset + 2,
      lastBodyLine: end,
      body: text.slice(lineStarts[offset + 1] ?? text.length, lineStarts[end] ?? text.length),
    };
  }).filter(section => section.body.trim());
  const whole: NotionSection = {
    title: title.trim() || "가져온 노트", body: text, line: 1, firstBodyLine: 1, lastBodyLine: lines.length,
  };
  materials.sort((a, b) => a.line - b.line);
  return { sections: [whole, ...sections], materials, metadata };
}
