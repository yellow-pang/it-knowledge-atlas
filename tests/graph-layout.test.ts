import assert from "node:assert/strict";
import { test } from "node:test";
import { layoutGraph } from "../lib/graph-layout.ts";

test("작은 화면에서 중심을 고정하고 이웃 27개의 터치 영역을 분리한다", () => {
  const ids = Array.from({ length: 27 }, (_, i) => String(i));
  const edges = ids.map(to => ({ from: "root", to }));
  const points = layoutGraph("root", ids, edges, 270, 340);
  assert.deepEqual(points.get("root"), { x: 135, y: 170 });
  assert.equal(points.size, ids.length + 1);
  for (const [id, point] of points) {
    assert.ok(point.x >= 22 && point.x <= 248 && point.y >= 22 && point.y <= 318);
    for (const [other, next] of points) {
      if (id >= other) continue;
      assert.ok(Math.abs(point.x - next.x) >= 44 || Math.abs(point.y - next.y) >= 44);
    }
  }
});

test("서로 연결된 두 이웃을 가깝게 놓고 같은 지도를 다시 열어도 자리를 유지한다", () => {
  const ids = ["a", "b", "c", "d", "e", "f"];
  const edges = [{ from: "a", to: "d" }];
  const graph = layoutGraph("root", ids, edges, 800, 400);
  const a = graph.get("a")!;
  const distance = (id: string) => Math.hypot(a.x - graph.get(id)!.x, a.y - graph.get(id)!.y);
  assert.ok(distance("d") < Math.max(...ids.map(distance)) / 2);
  assert.deepEqual(graph, layoutGraph("root", ids, edges, 800, 400));
});
