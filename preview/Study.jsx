import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  CircleCheck,
  Layers,
  NotebookPen,
  PenLine,
  RotateCcw,
  Route,
  Sparkle,
} from 'lucide-react';
import { Books, Terrain } from './illustrations';
import './study.css';

import course from './course.json';

const topic = (id) => course.find((c) => c.id === id);
const reviewQueue = ['acid', 'isolation-level'].map(topic);
const remaining = (results) => reviewQueue.filter((c) => !results[c.id]);
const completed = (c, results) => c.id === 'transaction' || Boolean(results[c.id]);
const status = (c, results) =>
  completed(c, results) ? '완료' : reviewQueue.includes(c) ? '복습' : '새 개념';
const modes = { recall: '질문 우선', note: '공부 노트', path: '학습 경로' };

export function Comparison() {
  const [chosen, setChosen] = useState('all');
  return (
    <main className="comparison">
      <header className="picker">
        <nav aria-label="시안 선택">
          <button aria-pressed={chosen === 'all'} onClick={() => setChosen('all')}>
            비교
          </button>
          {Object.entries(modes).map(([key, name]) => (
            <button key={key} aria-pressed={chosen === key} onClick={() => setChosen(key)}>
              {name}
            </button>
          ))}
        </nav>
        <small>체험용 · 입력과 평가는 새로고침하면 사라집니다</small>
      </header>
      <div className="screens">
        {Object.entries(modes).map(([key, name], i) => (
          <section key={key} hidden={chosen !== 'all' && key !== chosen}>
            <h2>
              {'ABC'[i]} <span>{name}</span>
            </h2>
            <Study mode={key} />
          </section>
        ))}
      </div>
    </main>
  );
}

function Notebook({ value, onChange }) {
  return (
    <section className="paper">
      <div className="row">
        <PenLine size={17} /> 내 생각 (선택) <small>임시 메모</small>
      </div>
      <textarea
        rows="3"
        aria-label="내 생각"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="계좌 이체 사례로 설명해 보면…"
      />
    </section>
  );
}

function Questions({ open, results }) {
  const pending = remaining(results);
  const [current] = pending;
  return (
    <>
      <h1>
        오늘의 복습 <small>{pending.length}개 남음</small>
      </h1>
      {current && (
        <section className="question">
          <div>데이터베이스</div>
          <h2>{current.name}</h2>
          <p>{current.recall.question}</p>
          <Terrain />
          <button className="primary" onClick={() => open(current, 'answer')}>
            답 확인하기 <ArrowRight />
          </button>
        </section>
      )}
      <h3>다음 공부</h3>
      {course
        .filter((c) => c !== current && c.id !== 'transaction')
        .map((c) => (
          <button className="line" key={c.id} onClick={() => open(c)}>
            <BookOpen />
            {c.name}
            <small>{status(c, results)}</small>
            <ChevronRight />
          </button>
        ))}
    </>
  );
}

function Notes({ open, memo, write }) {
  const acid = topic('acid');
  return (
    <>
      <div className="folio">
        데이터베이스 <span>·</span> 02 / 05
      </div>
      <h1>ACID</h1>
      <p className="lead">{acid.recall.question}</p>
      <Notebook value={memo} onChange={write} />
      <button className="primary" onClick={() => open(acid, 'answer')}>
        핵심과 비교하기 <ArrowRight />
      </button>
      <details>
        <summary>연결된 개념 {acid.relations.length}개</summary>
        {acid.relations.map(({ id, type }) => (
          <button key={id} className="line" onClick={() => open(topic(id))}>
            <span>{type === 'prerequisite' ? '선행' : '관련'}</span>
            {topic(id).name}
            <ChevronRight />
          </button>
        ))}
      </details>
    </>
  );
}

function LearningPath({ open, results }) {
  const [current] = remaining(results);
  const count = course.filter((c) => completed(c, results)).length;
  return (
    <>
      <header className="course">
        <div>데이터베이스</div>
        <h1>
          트랜잭션과
          <br />
          동시성 제어
        </h1>
        <Books />
        <div className="meter">
          {course.map((c) => (
            <i key={c.id} className={completed(c, results) ? 'filled' : ''} />
          ))}
        </div>
        <small>
          완료 {count} / {course.length}
        </small>
      </header>
      <h3>선행 개념과 추천 순서</h3>
      <ol>
        {course.map((c, i) => {
          const done = completed(c, results);
          return (
            <li key={c.id}>
              <button className={'line ' + (c === current ? 'active' : '')} onClick={() => open(c)}>
                <b>{done ? <Check /> : i + 1}</b>
                {c.name}
                <small>{i === 0 ? '선행 · 완료' : status(c, results)}</small>
                <ChevronRight />
              </button>
            </li>
          );
        })}
      </ol>
      {current && (
        <button className="primary" onClick={() => open(current)}>
          {current.name} 복습하기 <ArrowRight />
        </button>
      )}
    </>
  );
}

function Card({ concept, stage, open, rate, memo, back }) {
  const reading = stage === 'read';
  return (
    <section className="reading">
      <button className="back" onClick={back}>
        <ArrowLeft /> 오늘의 공부
      </button>
      <h1>{concept.name}</h1>
      <p className="lead">{reading ? concept.definition : concept.recall.question}</p>
      {reading && (
        <>
          <h3>30초 요약</h3>
          <p>{concept.summary}</p>
          <details>
            <summary>원리와 사례</summary>
            {concept.body.split(/\n\s*\n/).map((text) => (
              <p key={text}>{text}</p>
            ))}
          </details>
          <button className="primary" onClick={() => open(concept, 'question')}>
            떠올려 보기 <ArrowRight />
          </button>
        </>
      )}
      {stage === 'question' && (
        <>
          <button className="primary" onClick={() => open(concept, 'answer')}>
            답 확인하기 <ArrowRight />
          </button>
          <button className="back" onClick={() => open(concept, 'read')}>
            원리 다시 읽기
          </button>
        </>
      )}
      {stage === 'answer' && (
        <>
          {memo && (
            <blockquote>
              내 생각
              <br />
              {memo}
            </blockquote>
          )}
          <h3>핵심 내용</h3>
          <p>{concept.recall.answer}</p>
          <h3>얼마나 기억했나요?</h3>
          <div className="ratings">
            {['다시 · 1일', '어려움 · 3일', '기억남 · 7일'].map((label) => (
              <button key={label} onClick={() => rate(label)}>
                {label}
              </button>
            ))}
          </div>
        </>
      )}
      {stage !== 'question' && (
        <details>
          <summary>출처 · AI 작성 보조 · 독립 검토 전</summary>
          {concept.sources.map((source) => (
            <p key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title} ↗
              </a>
            </p>
          ))}
        </details>
      )}
    </section>
  );
}

const homes = { recall: Questions, note: Notes, path: LearningPath };

export function Study({ mode }) {
  const [memo, write] = useState('');
  const [card, setCard] = useState(null);
  const [results, setResults] = useState({});
  const Home = homes[mode];
  const finished = remaining(results).length === 0;
  function open(concept, stage = reviewQueue.includes(concept) ? 'question' : 'read') {
    setCard({ concept, stage });
  }
  function rate(label) {
    const updated = { ...results, [card.concept.id]: label };
    setResults(updated);
    const [next] = remaining(updated);
    if (next) open(next);
  }
  function reset() {
    setCard(null);
    write('');
    setResults({});
  }
  const Icon = { recall: Layers, note: NotebookPen, path: Route }[mode];
  return (
    <article className={'study ' + mode} lang="ko">
      <header className="brand">
        <Icon />
        Atlas <small>12월 12일 토요일</small>
      </header>
      {finished ? (
        <section className="finished">
          <CircleCheck size={42} />
          <h1>복습을 마쳤어요</h1>
          {Object.entries(results).map(([id, label]) => (
            <p key={id}>
              {topic(id).name} <strong>{label}</strong>
            </p>
          ))}
          <button className="primary" onClick={reset}>
            다시 체험하기 <RotateCcw />
          </button>
        </section>
      ) : card ? (
        <Card
          {...card}
          back={() => setCard(null)}
          open={open}
          rate={rate}
          memo={card.concept.id === 'acid' ? memo : ''}
        />
      ) : (
        <Home open={open} memo={memo} write={write} results={results} />
      )}
      <footer>
        <Sparkle size={13} /> 시안 · 실제 학습 기록에 반영되지 않아요
      </footer>
    </article>
  );
}
