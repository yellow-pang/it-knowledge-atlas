import React from 'react';
import { Comparison, Study } from './Study';
import { Atlas } from './Atlas';

const meta = { title: 'Atlas/학습 홈', parameters: { layout: 'fullscreen' } };
export default meta;
export const Chapter = { name: 'C 개정 · 경로와 학습', render: () => <Atlas /> };
export const Path = { name: 'C 원본 · 학습 경로', render: () => <Study mode="path" /> };
export const Compare = { name: '세 가지 동선 비교', render: () => <Comparison /> };
export const Recall = { name: 'A · 질문 우선', render: () => <Study mode="recall" /> };
export const Notebook = { name: 'B · 공부 노트', render: () => <Study mode="note" /> };

export const Revision = {
  name: 'C · 모바일 전후 비교',
  render: () => (
    <main
      lang="ko"
      style={{
        display: 'flex',
        justifyContent: 'safe center',
        gap: 24,
        background: '#e9edf2',
        padding: 20,
        overflowX: 'auto',
      }}
    >
      {['path', 'chapter'].map((name, i) => (
        <section key={name}>
          <h2 style={{ font: '600 16px system-ui', color: '#223754', margin: '0 0 15px' }}>
            {i ? '개정 C · 학습 경로' : '기존 C · 학습 경로'}
          </h2>
          <iframe
            title={name}
            width="375"
            height="812"
            style={{ display: 'block', border: 0, background: 'white' }}
            src={'./iframe.html?viewMode=story&id=atlas-학습-홈--' + name}
          />
        </section>
      ))}
    </main>
  ),
};
