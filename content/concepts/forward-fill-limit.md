---
{
  "id": "forward-fill-limit",
  "name": "직전 값으로 빈칸 채우기",
  "aliases": [
    "Forward Fill",
    "ffill"
  ],
  "tags": [
    "pandas",
    "결측 대체"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "앞으로 채우기는 마지막으로 확인된 값을 그 뒤에 이어지는 빈칸으로 복사하는 결측 처리 방법입니다.",
  "summary": "상태가 바뀔 때만 기록하는 장치에서는 직전 상태가 유지된다고 볼 수 있습니다. 새 측정이 자주 필요한 수치에서는 같은 가정이 맞는지 따져야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pandas-isna"
    },
    {
      "type": "related",
      "id": "sql-lag"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.ffill.html",
      "title": "pandas · DataFrame.ffill",
      "scope": "ffill의 앞선 유효값 전파와 연속 결측 구간에서의 limit",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 시간마다 측정하는 표의 첫 두 칸이 비어 있고 세 번째에 처음 4가 나왔습니다. ffill을 하면 앞의 두 칸도 4가 될까요?",
    "answer": "첫 두 칸 앞에 확인된 값이 없으므로 그대로 남습니다. 미래의 값을 거꾸로 채워도 된다는 추가 가정 없이는 그 시점의 값을 알 수 없습니다."
  }
}
---

회의실 전광판은 예약 상태가 바뀔 때만 신호를 보냅니다. 매분 상태를 표시하는 표에 사용 중, 결측, 결측, 결측, 비어 있음이 차례로 들어 있습니다.

pandas의 ffill에 limit=2를 주면 사용 중 다음의 두 칸에는 그 상태를 복사하고 세 번째 결측은 남겨 둡니다. 다음에 비어 있음이 실제로 관측되면 이후 빈칸은 새 상태를 기준으로 채웁니다.

연속한 두 칸이라는 한도는 시간 길이와 다릅니다. 기록 간격이 일정하지 않다면 한 칸이 몇 시간에 해당할 수도 있어 마지막 관측 시각까지 비교해야 합니다.

회의실이 여러 개라면 방별로 나누고 시각순으로 정렬합니다. 다른 방의 마지막 상태가 다음 방의 첫 빈칸으로 넘어가면 관측하지 않은 예약이 생깁니다.
