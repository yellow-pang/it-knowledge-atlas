import React from 'react';
import { Atlas } from './Atlas';
import { Gallery } from './Gallery';

const meta = { title: 'Atlas/Design', component: Atlas, parameters: { layout: 'fullscreen' } };
export default meta;
export const All = { name: 'C · 여섯 방향 비교', render: () => <Gallery /> };
export const Book = { name: '01 문예지', args: { edition: 'book' } };
export const Swiss = { name: '02 그래픽 포스터', args: { edition: 'swiss' } };
export const Night = { name: '03 밤하늘', args: { edition: 'night' } };
export const Mountain = { name: '04 산행 지도', args: { edition: 'mountain' } };
export const Pixel = { name: '05 픽셀 항해', args: { edition: 'pixel' } };
export const Glass = { name: '06 모바일 앱', args: { edition: 'glass' } };
export const Celestial = { name: '03 개정 · 천문도', args: { edition: 'celestial' } };
