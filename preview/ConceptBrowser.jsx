import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import course from './course.json';

const normalized = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();

export function IndexDialog({ searchBody, dialog, section, notes, previousNotes, marked, open, explore }) {
  const [query, search] = useState('');
  const noteFor = (item) => notes[item.id]?.trim() || previousNotes[item.id];
  const term = normalized(query);
  function matches(item) {
    const fields = [];
    if (normalized(item.name).includes(term)) fields.push('제목');
    if (searchBody && normalized(item.body).includes(term)) fields.push('본문');
    return fields;
  }
  const filter = (item) => {
    if (section === '내 노트') return noteFor(item);
    if (section === '책갈피') return marked[item.id];
    return matches(item).length > 0;
  };
  const items = course.filter(filter);
  return (
    <dialog ref={dialog} className="at-dialog" onClose={() => search('')} aria-label={section}>
      <div className="at-heading">
        <h2>{section}</h2>
        <button onClick={() => dialog.current.close()} aria-label="닫기">
          <X size={21} />
        </button>
      </div>
      {section === '개념 검색' && (
        <input
          type="search"
          value={query}
          aria-label={searchBody ? '개념 제목과 본문' : '개념 이름'}
          placeholder={searchBody ? '제목이나 본문에서 찾기' : '개념 이름 검색'}
          onChange={(e) => search(e.target.value)}
        />
      )}
      {!items.length && (
        <p>
          {section === '내 노트'
            ? '복습할 때 적은 문장을 여기서 다시 볼 수 있어요.'
            : section === '책갈피'
              ? '개념 제목 옆 책갈피를 눌러 모아 두세요.'
              : '일치하는 개념이 없습니다.'}
        </p>
      )}
      {items.map((item) => (
        <button
          key={item.id}
          className="at-result"
          onClick={() => {
            dialog.current.close();
            if (section === '개념 검색' && term && matches(item).includes('본문')) explore(item, true);
            else open(item);
          }}
        >
          <span>
            {item.name}
            {section === '개념 검색' && term && searchBody && <small>{matches(item).join(' · ')} 일치</small>}
            {section === '내 노트' && <small>{noteFor(item)}</small>}
          </span>
          <ChevronRight size={18} />
        </button>
      ))}
    </dialog>
  );
}

const direct = { prerequisite: '선행', related: '관련', compare: '비교' };
const reverse = { prerequisite: '후속', related: '관련', compare: '비교' };

export function Connections({ current, open }) {
  return (
    <details className="connections">
      <summary>연결된 개념</summary>
      {course.map((item) => {
        const labels = new Set();
        for (const link of current.relations) if (link.id === item.id) labels.add(direct[link.type]);
        for (const link of item.relations) if (link.id === current.id) labels.add(reverse[link.type]);
        if (!labels.size) return null;
        return (
          <button key={item.id} onClick={() => open(item)}>
            {item.name} <small>{[...labels].join(' · ')}</small>
            <ChevronRight size={15} />
          </button>
        );
      })}
    </details>
  );
}
