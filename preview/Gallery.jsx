import React, { useState, useRef } from 'react';
import { Maximize2, Columns2, LayoutGrid, ArrowLeft } from 'lucide-react';
import { Atlas } from './Atlas';
import './gallery.css';

export const options = [
  ['book', '문예지', '활자와 여백으로 읽는 목차'],
  ['swiss', '그래픽 포스터', '굵은 숫자와 선명한 색면'],
  ['night', '밤하늘', '어두운 바탕을 잇는 별자리'],
  ['mountain', '산행 지도', '산 능선을 따라가는 길'],
  ['pixel', '픽셀 항해', '바닷가 등대를 향한 다섯 단계'],
  ['glass', '모바일 앱', '겹친 유리와 부드러운 조작면'],
];

export function Gallery() {
  const [selected, select] = useState([]);
  const [full, expand] = useState(null);
  const [paired, pair] = useState(false);
  const [screen, setScreen] = useState({ view: 'path' });
  const back = useRef(null);
  const compare = useRef(null);
  const names = useRef({});
  function toggle(id) {
    select((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }
  function changeView(id, side = false) {
    expand(id);
    pair(side);
    requestAnimationFrame(() => {
      if (id || side) {
        window.scrollTo(0, 0);
        back.current.focus({ preventScroll: true });
      } else {
        const origin = full ? names.current[full] : compare.current;
        origin?.focus({ preventScroll: true });
        if (full) origin?.scrollIntoView({ block: 'start' });
        else window.scrollTo(0, 0);
      }
    });
  }
  return (
    <div className="gallery" lang="ko">
      <header className="gallery-bar">
        <div>
          <h1>
            Atlas <span>학습 경로 디자인</span>
          </h1>
          {(full || paired) && (
            <button ref={back} onClick={() => changeView(null)}>
              <ArrowLeft />
              전체 보기
            </button>
          )}
          {!full && (
            <>
              <button onClick={() => setScreen({ view: 'path' })} aria-pressed={screen.view === 'path'}>
                <LayoutGrid />
                경로
              </button>
              <button
                onClick={() => setScreen({ view: 'practice' })}
                aria-pressed={screen.view === 'practice'}
              >
                문제
              </button>
              {!paired && (
                <button disabled={selected.length !== 2} ref={compare} onClick={() => changeView(null, true)}>
                  <Columns2 />
                  비교 {selected.length}/2
                </button>
              )}
            </>
          )}
        </div>
        {full && (
          <nav>
            {options.map(([id, name], i) => (
              <button key={id} aria-pressed={id === full} onClick={() => changeView(id)}>
                {i + 1} {name}
              </button>
            ))}
          </nav>
        )}
      </header>
      <div className={'gallery-grid' + (full ? ' one' : paired ? ' two' : '')}>
        {options.map(([id, name, detail], index) => (
          <section className="design" key={id} hidden={full ? full !== id : paired && !selected.includes(id)}>
            {!full && (
              <div className="design-name">
                <button
                  ref={(button) => {
                    names.current[id] = button;
                  }}
                  onClick={() => changeView(id)}
                >
                  <strong>{index + 1}</strong>
                  {name}
                  <Maximize2 />
                </button>
                {!paired && (
                  <label>
                    <input
                      type="checkbox"
                      aria-label={name + ' 비교'}
                      disabled={selected.length === 2 && !selected.includes(id)}
                      checked={selected.includes(id)}
                      onChange={() => toggle(id)}
                    />
                    비교
                  </label>
                )}
              </div>
            )}
            <Atlas edition={id} overview={screen} />
            {!full && <p>{detail}</p>}
          </section>
        ))}
      </div>
    </div>
  );
}
