import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  PencilLine,
  Search,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { AtlasMark, AtlasPlate } from './AtlasPlate';
import course from './course.json';
import { nextReviewDate } from '../lib/review.ts';
import './atlas.css';
import { artwork } from './DirectionArt';
import './directions.css';
import { Armillary, StarChart } from './StarChart';
import './celestial.css';
import { IndexDialog, Connections } from './ConceptBrowser';

const reviews = ['acid', 'isolation-level'];
const number = (value) => String(value).padStart(2, '0');
const isDone = (item, results) => item.id === 'transaction' || Boolean(results[item.id]);

function Chapter({ count, edition, position }) {
  const Illustration = artwork[edition];
  return (
    <header className="at-chapter">
      <div>
        <div className="at-subject">데이터베이스</div>
        <h1>
          트랜잭션과 <wbr />
          동시성 제어
        </h1>
        <div className="at-progress">
          <progress value={count} max={course.length} aria-label="학습 진행도" />
          <strong>
            {count} / {course.length}
          </strong>{' '}
          개념 완료
        </div>
      </div>
      {edition === 'book' && (
        <div className="folio-number" aria-hidden="true">
          <i>제</i>
          {number(position)}
          <i>절</i>
        </div>
      )}
      {edition === 'classic' && <AtlasPlate />}
      {edition === 'celestial' && <StarChart position={position} />}
      {Illustration && (
        <div className="chapter-art">
          <Illustration />
        </div>
      )}
    </header>
  );
}

function RouteList({ current, open, results, marked, edition }) {
  return (
    <nav className="at-path" aria-label="학습 경로">
      <div className="at-heading">
        <h2>학습 경로</h2>
        <small>{edition === 'book' ? '읽을 개념 선택' : '추천 순서'}</small>
      </div>
      <ol>
        {course.map((item, index) => {
          const selected = item === current;
          const done = isDone(item, results);
          const status = done ? '완료' : reviews.includes(item.id) ? '복습' : '새 개념';
          return (
            <li key={item.id}>
              <button onClick={() => open(item)} aria-current={selected ? 'step' : undefined}>
                <span className="at-stop">
                  {done ? <Check size={15} strokeWidth={2.6} /> : number(index + 1)}
                </span>
                <span className="at-label">
                  {item.name}
                  {marked[item.id] && <Bookmark aria-label="책갈피" size={13} fill="currentColor" />}
                </span>
                <small>
                  {index === 0 ? '선행 · ' : ''}
                  {status}
                </small>
                <ChevronRight size={16} />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Reading({ item, start, expanded }) {
  return (
    <>
      <p className="at-prompt">{item.definition}</p>
      <p className="at-text">{item.summary}</p>
      <details open={expanded}>
        <summary>원리와 사례</summary>
        {item.body.split(/\n\s*\n/).map((text) => (
          <p className="at-text" key={text}>
            {text}
          </p>
        ))}
      </details>
      <button className="at-cta" onClick={start}>
        가리고 떠올리기 <ArrowRight />
      </button>
    </>
  );
}

function Response({ item, note, write, read, reveal }) {
  return (
    <>
      <p className="at-prompt">{item.recall.question}</p>
      <label className="at-note">
        <span>
          <PencilLine size={16} /> 내 답 적기 <small>선택</small>
        </span>
        <textarea
          rows={2}
          value={note}
          placeholder="떠오르는 핵심어부터 적어 보세요."
          onChange={(e) => write(e.target.value)}
        />
      </label>
      <div className="at-actions">
        <button className="at-secondary" onClick={read}>
          <BookOpen size={17} /> 원리 다시 읽기
        </button>
        <button className="at-cta" onClick={reveal}>
          답 확인하기 <ArrowRight />
        </button>
      </div>
    </>
  );
}

function Answer({ item, note, rate }) {
  return (
    <>
      <p className="at-recap">{item.recall.question}</p>
      {note.trim() && (
        <>
          <h3>내 답</h3>
          <blockquote>{note}</blockquote>
        </>
      )}
      <h3>핵심 내용</h3>
      {item.recall.answer.split('; ').map((line) => (
        <p className="at-key" key={line}>
          {line}
        </p>
      ))}
      <h3>얼마나 기억났나요?</h3>
      <div className="at-ratings">
        {[
          ['again', '다시', 1],
          ['hard', '어려움', 3],
          ['remembered', '기억남', 7],
        ].map(([rating, label, days]) => (
          <button key={days} onClick={() => rate(rating)}>
            {label}
            <small>{days}일 뒤</small>
          </button>
        ))}
      </div>
    </>
  );
}

export function Atlas({ edition = 'classic', overview }) {
  const [current, select] = useState(course.find((item) => item.id === reviews[0]));
  const [stage, setStage] = useState('question');
  // 전체 보기에서 경로·문제를 다시 선택하면 각 시안의 개별 이동만 해제한다.
  const [localView, setLocalView] = useState(null);
  const focused = localView && localView.overview === overview ? localView.focused : overview?.view === 'practice';
  function focus(focused) {
    setLocalView({ overview, focused });
  }
  const [notes, setNotes] = useState({});
  const [previousNotes, setPreviousNotes] = useState({});
  const [reference, setReference] = useState(null);
  const [marked, setMarked] = useState({});
  const [results, setResults] = useState({});
  const [section, setSection] = useState('개념 검색');
  const dialog = useRef(null);
  const page = useRef(null);
  const path = useRef(null);
  const id = current.id;
  const count = course.filter((item) => isDone(item, results)).length;
  const next = course.find((item) => !isDone(item, results));
  const note = notes[id] || '';
  function showIndex(title) {
    setSection(title);
    requestAnimationFrame(() => dialog.current.showModal());
  }
  function open(item, step) {
    if (item !== current || step) {
      setReference(null);
      select(item);
      setStage(step ?? (reviews.includes(item.id) ? 'question' : 'read'));
    }
    focus(true);
    requestAnimationFrame(() => {
      if (page.current && !page.current.contains(document.activeElement)) page.current.focus();
    });
  }
  function explore(item, expanded = false) {
    const origin = reference?.origin ?? { item: current, stage };
    if (item === origin.item && !expanded) {
      open(item, origin.stage);
      return;
    }
    open(item, 'read');
    setReference({ origin, expanded });
  }
  function retry() {
    if (note.trim()) setPreviousNotes({ ...previousNotes, [id]: note });
    setNotes({ ...notes, [id]: '' });
    setStage('question');
  }
  function returnToPath() {
    focus(false);
    requestAnimationFrame(() => path.current.querySelector('[aria-current]').focus());
  }
  function rate(rating) {
    const day = nextReviewDate(new Date(), rating);
    const [, month, date] = day.split('-').map(Number);
    setResults({ ...results, [id]: month + '월 ' + date + '일' });
    setStage('done');
  }
  const target = stage === 'done' && next ? next : current;
  function continueLabel() {
    if (stage === 'answer') return '답 비교 계속하기';
    if (stage === 'done' && !next) return '결과 보기';
    if (stage === 'read') return '읽기';
    if (stage === 'question' && !reviews.includes(id)) return '떠올리기';
    return reviews.includes(target.id) ? '복습하기' : '읽기';
  }
  return (
    <div className="at-viewport">
      <div className={'atlas' + (focused ? ' is-focused' : '')} data-edition={edition} lang="ko">
        <header className="at-nav">
          <div className="at-wrap">
            <button className="at-brand" aria-label="Atlas 학습 경로" onClick={returnToPath}>
              {edition === 'celestial' ? <Armillary /> : <AtlasMark />}
              Atlas
            </button>
            <button onClick={() => showIndex('내 노트')}>내 노트</button>
            <button onClick={() => showIndex('책갈피')}>책갈피</button>
            <button aria-label="개념 검색" onClick={() => showIndex('개념 검색')}>
              <Search size={20} />
            </button>
          </div>
        </header>
        <main className="at-wrap">
          <Chapter count={count} edition={edition} position={course.indexOf(current) + 1} />
          <div className="at-spread">
            <div ref={path} className="at-index">
              <RouteList edition={edition} current={current} results={results} marked={marked} open={open} />
              <button className="at-cta at-continue" onClick={() => open(target)}>
                {target.name} {continueLabel()} <ArrowRight />
              </button>
            </div>
            <article className="at-page" ref={page} tabIndex={-1} aria-label={current.name}>
              <button className="at-back" onClick={returnToPath}>
                <ArrowLeft size={17} /> 학습 경로
              </button>
              {reference && (
                <button
                  className="at-secondary"
                  onClick={() => open(reference.origin.item, reference.origin.stage)}
                >
                  <ArrowLeft size={16} /> {reference.origin.item.name} 학습으로 돌아가기
                </button>
              )}
              <div className="at-eyeline">
                <span>{number(course.indexOf(current) + 1)}</span>{' '}
                {
                  {
                    read: '개념 읽기',
                    question: '스스로 설명하기',
                    answer: '답 비교하기',
                    done: '학습 완료',
                  }[stage]
                }
                <button
                  aria-label="책갈피 표시"
                  aria-pressed={Boolean(marked[id])}
                  onClick={() => setMarked({ ...marked, [id]: !marked[id] })}
                >
                  <Bookmark size={22} fill={marked[id] ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h2>{current.name}</h2>
              {stage === 'read' && (
                <Reading
                  key={id}
                  expanded={reference?.expanded}
                  item={current}
                  start={() => setStage('question')}
                />
              )}
              {stage === 'question' && (
                <Response
                  item={current}
                  note={note}
                  write={(text) => setNotes({ ...notes, [id]: text })}
                  read={() => setStage('read')}
                  reveal={() => setStage('answer')}
                />
              )}
              {stage === 'answer' && <Answer item={current} note={note} rate={rate} />}
              {stage === 'done' && (
                <section aria-live="polite">
                  <p className="at-prompt">
                    다음 복습은 <strong>{results[id]}</strong>입니다.
                  </p>
                  {!next && <p>다섯 개 개념을 모두 공부했어요.</p>}
                  <div className="at-actions">
                    <button className="at-secondary" onClick={retry}>
                      <RotateCcw size={16} /> 다시 보기
                    </button>
                    {next && (
                      <button className="at-cta" onClick={() => open(next)}>
                        {next.name} <ArrowRight />
                      </button>
                    )}
                  </div>
                </section>
              )}
              {edition === 'celestial' && (stage === 'read' || stage === 'answer') && (
                <Connections key={'connections-' + id} current={current} open={explore} />
              )}
              {(stage === 'read' || stage === 'answer') && (
                <details>
                  <summary>출처 · AI 작성 보조 · 독립 검토 전</summary>
                  {current.sources.map((source) => (
                    <p key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.title} ↗
                      </a>
                    </p>
                  ))}
                </details>
              )}
            </article>
          </div>
          <footer>미리보기 · 노트와 진도는 새로고침하면 초기화됩니다.</footer>
        </main>
        <IndexDialog
          searchBody={edition === 'celestial'}
          section={section}
          dialog={dialog}
          notes={notes}
          previousNotes={previousNotes}
          explore={explore}
          marked={marked}
          open={open}
        />
      </div>
    </div>
  );
}
