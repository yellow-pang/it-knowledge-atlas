type Point = { x: number; y: number };
type Edge = { from: string; to: string };

// 44px 조작 영역이 겹치면 가까운 점끼리 밀어낸다. 첫 점은 고정된 중심이다.
function separate(points: Point[], width: number, height: number) {
  for (let pass = 0; pass < 24; pass++) {
    let moved = false;
    for (let i = 1; i < points.length; i++) {
      const a = points[i];
      for (let j = 0; j < i; j++) {
        const b = points[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const gap = Math.max(Math.abs(dx), Math.abs(dy));
        if (gap >= 45 || gap === 0) continue;
        const push = (46 - gap) / (2 * gap);
        a.x += dx * push;
        a.y += dy * push;
        if (j > 0) {
          b.x -= dx * push;
          b.y -= dy * push;
        }
        moved = true;
      }
    }
    if (!moved) break;
    for (const point of points) {
      point.x = Math.max(22, Math.min(width - 22, point.x));
      point.y = Math.max(22, Math.min(height - 22, point.y));
    }
  }
}

// 소수의 이웃은 제목 공간을 남겨 둘레에, 밀집한 경우에는 안쪽까지 고르게 배치한다.
function positions(count: number, width: number, height: number) {
  const cx = width / 2;
  const cy = height / 2;
  const dense = count > Math.max(8, Math.floor(width / 60));
  const rx = Math.max(0, cx - (dense ? 26 : 54));
  const start = count % 4 === 0 ? -Math.PI / count : count <= 2 ? -Math.PI / 4 : -Math.PI / 2;
  // 밀집한 그래프는 황금각으로 나선 위에 놓아 중심에서 나가는 선의 겹침을 줄인다.
  const step = dense ? Math.PI * (3 - Math.sqrt(5)) : 2 * Math.PI / count;

  return Array.from({ length: count }, (_, i) => {
    const angle = start + step * i;
    const radius = dense ? Math.sqrt((i + 2) / (count + 1)) : 1;
    const ry = Math.max(0, cy - (Math.sin(angle) < 0 || dense ? 26 : 52));
    // 좁은 화면에서는 양옆을 더 넓게 써서 상하단의 한글 제목을 분리한다.
    const cos = Math.cos(angle);
    const x = width < height ? Math.sign(cos) * Math.abs(cos) ** 0.6 : cos;
    return {
      x: cx + radius * rx * x,
      y: cy + radius * ry * Math.sin(angle),
    };
  });
}

export function layoutGraph(center: string, ids: string[], edges: Edge[], width: number, height: number) {
  const origin = { x: width / 2, y: height / 2 };
  const result = new Map<string, Point>([[center, origin]]);
  if (!ids.length) return result;
  const points = positions(ids.length, width, height);
  if (width >= 44 && height >= 44) separate([origin, ...points], width, height);
  ids.forEach((id, i) => result.set(id, points[i]));

  // 중심과의 거리 합은 자리를 바꿔도 같다. 이웃 사이의 선만 짧아지도록 자리를 교환한다.
  const adjacent = new Map(ids.map(id => [id, [] as string[]]));
  for (const { from, to } of edges) {
    if (!adjacent.has(from) || !adjacent.has(to)) continue;
    adjacent.get(from)!.push(to);
    adjacent.get(to)!.push(from);
  }

  function distance(id: string, position: Point, other: string) {
    let length = 0;
    for (const neighbor of adjacent.get(id)!) {
      if (neighbor === other) continue;
      const { x, y } = result.get(neighbor)!;
      length += Math.hypot(position.x - x, position.y - y);
    }
    return length;
  }

  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = ids[i], b = ids[j];
        const pa = result.get(a)!, pb = result.get(b)!;
        const before = distance(a, pa, b) + distance(b, pb, a);
        const after = distance(a, pb, b) + distance(b, pa, a);
        if (after + 1 < before) result.set(a, pb).set(b, pa);
      }
    }
  }
  return result;
}
