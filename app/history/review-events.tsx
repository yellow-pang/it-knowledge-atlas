import Link from "next/link";
import type { Concept } from "@/lib/concepts";
import { seoulDate } from "@/lib/review";
import type { ReviewEvent } from "@/lib/study-history";
import { ratingLabels } from "@/lib/study-state";

const seoulTime = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export function ReviewEvents({ events, concepts, showDate }: {
  events: ReviewEvent[];
  concepts: Map<string, Concept>;
  showDate?: boolean;
}) {
  return (
    <ul className="study-list">
      {events.map(event => {
        const concept = concepts.get(event.concept_id);
        return (
          <li key={event.id}>
            <div className="study-list-line">
              {concept ? <Link prefetch={false} className="study-link" href={`/concepts/${concept.id}`}>{concept.name}</Link> : <strong>원본 없음 · {event.concept_id}</strong>}
              <span className="study-status">{ratingLabels[event.rating]}</span>
            </div>
            <p className="study-muted">
              <time dateTime={event.reviewed_at.toISOString()}>
                {showDate && `${seoulDate(event.reviewed_at)} `}{seoulTime.format(event.reviewed_at)}
              </time>
              {" · 평가 당시 다음 복습일 "}<time dateTime={event.next_review_date}>{event.next_review_date}</time>
            </p>
          </li>
        );
      })}
    </ul>
  );
}
