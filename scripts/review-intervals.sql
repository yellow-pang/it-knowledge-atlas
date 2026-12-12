-- 읽기 전용. 직전 평가가 정한 일정과 다음 평가의 서울 날짜를 비교한다.
-- 개인별 시각·개념·답안은 출력하지 않는다. 아직 다음 평가가 없으면 분모에서 제외한다.
BEGIN READ ONLY;
WITH transitions AS (
  SELECT rule_version, rating, next_review_date,
    lead((reviewed_at AT TIME ZONE 'Asia/Seoul')::date) OVER review_order AS returned_on,
    lead(rating) OVER review_order AS following_rating
  FROM review_event
  WINDOW review_order AS (PARTITION BY concept_id ORDER BY reviewed_at, id)
)
SELECT rule_version, rating,
       count(*) AS evaluations,
       count(returned_on) AS observed_returns,
       count(*) FILTER (WHERE returned_on < next_review_date) AS early,
       count(*) FILTER (WHERE returned_on = next_review_date) AS on_schedule,
       count(*) FILTER (WHERE returned_on > next_review_date) AS late,
       count(*) FILTER (WHERE following_rating = 'again') AS again_at_return
FROM transitions
GROUP BY rule_version, rating
ORDER BY rule_version, rating;
COMMIT;
