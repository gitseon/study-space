import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {readQuestions, planProblems} from '../../scripts/verify_vue_answers.mjs';
import {markdown} from '../../assets/render.js';

const fixtures = fileURLToPath(new URL('../content/fixtures/vue', import.meta.url));
const questions = readQuestions(fixtures);
const q = (id) => questions.find((item) => item.id === id);

const check = (extra = {}) => ({questionId: 'vue-sample-q01', revision: 1, expectedChoiceId: 'b', ...extra});
const review = (extra = {}) => ({questionId: 'vue-sample-q02', revision: 1, reviewer: '작성자', note: '정답을 가리고 다시 풀었다', ...extra});
const essay = {questionId: 'vue-sample-q03', revision: 1, reviewer: '작성자', note: '채점 기준 확인'};

test('the sample manuscripts are read with their verification mode', () => {
  assert.equal(questions.length, 3);
  assert.equal(q('vue-sample-q01').verification, 'run');
  assert.equal(q('vue-sample-q02').verification, 'review');
});

test('a complete set of records has no problems', () => {
  assert.deepEqual(planProblems(questions, [check()], [review(), essay]), []);
});

test('a run question without a check fails', () => {
  assert.match(planProblems(questions, [], [review(), essay]).join('\n'), /vue-sample-q01: no check/);
});

test('a check for another revision fails', () => {
  assert.match(planProblems(questions, [check({revision: 2})], [review(), essay]).join('\n'), /revision 2 but the question is at 1/);
});

test('an expected choice that differs from the manuscript answer fails', () => {
  assert.match(planProblems(questions, [check({expectedChoiceId: 'a'})], [review(), essay]).join('\n'), /expected choice a differs from the answer b/);
});

test('a short answer that is not accepted by the manuscript fails', () => {
  const asShort = questions.map((item) => item.id === 'vue-sample-q01' ? {...item, type: 'short', acceptedAnswers: ['2']} : item);
  assert.match(planProblems(asShort, [{questionId: 'vue-sample-q01', revision: 1, expectedAnswer: '3'}], [review(), essay]).join('\n'), /not among acceptedAnswers/);
});

test('a check for an unknown question or a duplicate check fails', () => {
  const text = planProblems(questions, [check(), check(), check({questionId: 'ghost'})], [review(), essay]).join('\n');
  assert.match(text, /vue-sample-q01: duplicate check/);
  assert.match(text, /ghost: check for an unknown question/);
});

test('a review question needs a current record with reviewer and note', () => {
  assert.match(planProblems(questions, [check()], [essay]).join('\n'), /vue-sample-q02: no review record/);
  assert.match(planProblems(questions, [check()], [review({revision: 3}), essay]).join('\n'), /review is for revision 3/);
  assert.match(planProblems(questions, [check()], [review({note: ''}), essay]).join('\n'), /needs reviewer and note/);
});

test('a question without a verification mode fails', () => {
  const bare = questions.map((item) => item.id === 'vue-sample-q03' ? {...item, verification: undefined} : item);
  assert.match(planProblems(bare, [check()], [review()]).join('\n'), /vue-sample-q03: verification must be run or review/);
});

test('template syntax is shown as code, never interpreted', () => {
  const html = markdown('```vue\n<template>\n  <button @click="count++">+</button>\n  <p>{{ count }}</p>\n</template>\n```');
  assert.ok(html.includes('&lt;template&gt;'));
  assert.ok(html.includes('@click=&quot;count++&quot;'));
  assert.ok(html.includes('{{ count }}'));
  assert.ok(html.includes('>Vue<'));
  assert.ok(!html.includes('<template>') && !html.includes('<button'));
});

test('inline template syntax in prose is escaped as well', () => {
  const html = markdown('`<p>{{ count }}`에 보이는 값은 `@click`으로 바뀐다.');
  assert.ok(html.includes('&lt;p&gt;{{ count }}'));
  assert.ok(!html.includes('<p>{{'));
});
