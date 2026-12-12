import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getConcepts, type Concept } from "@/lib/concepts";
import { getExamData, getVerifiedExamConnections, type ExamData } from "@/lib/exams";
import { seoulDate } from "@/lib/review";
import { getStudyStates, needsRelearning, ratingLabels, type StudyState } from "@/lib/study-state";
import { StudyDataUnavailable, StudyScreen } from "../study-screen";

export const dynamic = "force-dynamic";
export const metadata = { title: "정보관리기술사 출제기준 · IT Knowledge Atlas" };

const trackId = "information-management";
type Syllabus = ExamData["syllabi"][number];
type Area = ExamData["areas"][number];
type AreaConnection = ReturnType<typeof getVerifiedExamConnections>["areas"][number] & { concept: Concept };

function applicationStatus(syllabus: Syllabus, today: string) {
  if (today < syllabus.start) return "적용 전";
  if (today > syllabus.end) return "적용 종료";
  return "적용 중";
}

function ExamSource({ source, review }: { source: Syllabus["source"]; review?: string }) {
  return (
    <div className="study-source">
      <a className="study-link" href={source.url}>{source.title} ↗</a>
      <p>{source.scope}</p>
      <p className="study-muted">원자료 확인 <time dateTime={source.checked}>{source.checked}</time></p>
      {review && <p className="study-muted">{review}</p>}
    </div>
  );
}

function learningStatus(id: string, states: Map<string, StudyState> | undefined) {
  if (!states) return "학습 상태 확인 불가";
  const state = states.get(id);
  if (!state) return "미학습";
  if (needsRelearning(state.latest_rating)) return `최근 평가 · ${ratingLabels[state.latest_rating]}`;
  return "학습 시작";
}

function ExamArea({ area, areas, linksByArea, states }: {
  area: Area;
  areas: Area[];
  linksByArea: Map<string, AreaConnection[]>;
  states: Map<string, StudyState> | undefined;
}) {
  const children = areas.filter(child => child.parentId === area.id);
  const links = linksByArea.get(area.id) ?? [];

  return (
    <section id={area.id} className="study-exam-area">
      <h3>{area.name}</h3>
      <details className="study-details">
        <summary>영역 출처와 검토 기록</summary>
        <ExamSource source={area.source} review={area.review} />
      </details>
      {links.length ? (
        <ul className="study-list">
          {links.map(({ concept, relation }) => (
            <li key={concept.id}>
              <div className="study-list-line">
                <Link className="study-link" href={`/concepts/${concept.id}`}>{concept.name}</Link>
                <span className="study-status">{learningStatus(concept.id, states)}</span>
              </div>
              <p>{relation.reason}</p>
              {relation.review && <p className="study-muted">{relation.review}</p>}
            </li>
          ))}
        </ul>
      ) : <p className="study-muted">이 영역의 직접 개념 연결은 미확인입니다.</p>}
      {children.length > 0 && (
        <div className="study-exam-children">
          {children.map(child => <ExamArea key={child.id} area={child} areas={areas} linksByArea={linksByArea} states={states} />)}
        </div>
      )}
    </section>
  );
}

export default async function ExamPage({ searchParams }: { searchParams: Promise<{ version?: string | string[] }> }) {
  await requireAuth();
  const { version } = await searchParams;
  const concepts = getConcepts();
  const exams = getExamData(concepts);
  const track = exams.tracks.find(item => item.id === trackId);
  const today = seoulDate(new Date());
  const versions = exams.syllabi.filter(item => item.trackId === trackId && item.verification === "verified")
    .sort((a, b) => b.start.localeCompare(a.start));
  const active = versions.find(item => item.id === version)
    ?? versions.find(item => applicationStatus(item, today) === "적용 중")
    ?? versions.find(item => item.start <= today)
    ?? versions.at(-1);

  return (
    <StudyScreen title={`${track?.name ?? "정보관리기술사"} 출제기준`} description="저장소에서 출처를 대조한 영역과 개념 연결입니다. 그 밖의 범위는 미확인입니다.">
      {active ? <ExamScope active={active} versions={versions} exams={exams} concepts={concepts} today={today} /> : (
        <p className="study-panel">확인된 출제기준 버전이 없습니다.</p>
      )}
    </StudyScreen>
  );
}

async function ExamScope({ active, versions, exams, concepts, today }: {
  active: Syllabus;
  versions: Syllabus[];
  exams: ExamData;
  concepts: Concept[];
  today: string;
}) {
  const states = await getStudyStates().then(rows => new Map(rows.map(state => [state.concept_id, state]))).catch(() => undefined);
  const areas = exams.areas.filter(area => area.syllabusId === active.id && area.verification === "verified");
  const areaIds = new Set(areas.map(area => area.id));
  const linksByArea = new Map<string, AreaConnection[]>();
  const linked = new Set<string>();

  for (const concept of concepts) {
    for (const connection of getVerifiedExamConnections(exams, concept.id).areas) {
      if (connection.syllabus.id !== active.id) continue;
      const links = linksByArea.get(connection.area.id) ?? [];
      links.push({ ...connection, concept });
      linksByArea.set(connection.area.id, links);
      linked.add(concept.id);
    }
  }
  const notStarted = states && [...linked].filter(id => !states.has(id)).length;
  const difficult = states && [...linked].filter(id => needsRelearning(states.get(id)?.latest_rating ?? null)).length;

  return (
    <>
      <nav className="study-version-nav" aria-label="출제기준 버전">
        {versions.map(version => (
          <Link
            className="study-choice"
            key={version.id}
            href={`/exam?version=${version.id}`}
            aria-current={version.id === active.id ? "page" : undefined}
          >
            {version.start.slice(0, 4)} ~ {version.end.slice(0, 4)}
            <span>{applicationStatus(version, today)}</span>
          </Link>
        ))}
      </nav>
      <section className="study-panel" aria-labelledby="exam-version-title">
        <h2 id="exam-version-title">적용 기간</h2>
        <p><time dateTime={active.start}>{active.start}</time> ~ <time dateTime={active.end}>{active.end}</time> · {applicationStatus(active, today)}</p>
        <ExamSource source={active.source} review={active.review} />
      </section>
      {!states && <StudyDataUnavailable message="확인된 출제기준과 개념 연결은 아래에서 볼 수 있습니다." />}
      <section className="study-panel" aria-labelledby="exam-areas-title">
        <h2 id="exam-areas-title">출제기준 영역과 학습 현황</h2>
        <p>
          확인된 연결 <strong>{linked.size}개</strong>
          {states && <> · 미학습 <strong>{notStarted}개</strong> · 최근 ‘다시’·‘어려움’ <strong>{difficult}개</strong></>}
        </p>
        {areas.length ? areas.filter(area => !area.parentId || !areaIds.has(area.parentId)).map(area => (
          <ExamArea key={area.id} area={area} areas={areas} linksByArea={linksByArea} states={states} />
        )) : <p className="study-muted">이 버전에서 확인된 영역은 아직 없습니다.</p>}
      </section>
    </>
  );
}
