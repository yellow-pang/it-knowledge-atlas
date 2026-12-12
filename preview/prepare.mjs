import { writeFileSync } from 'node:fs';
import { getConcepts } from '../lib/concepts.ts';

process.chdir('..');
const ids = ['transaction', 'acid', 'isolation-level', 'locking', 'mvcc'];
const concepts = getConcepts();
const course = ids.map((id) => {
  const concept = concepts.find((item) => item.id === id);
  if (!concept) throw new Error('시안에 필요한 개념이 없습니다. ' + id);
  return concept;
});
writeFileSync(new URL('course.json', import.meta.url), JSON.stringify(course));
