import {describe, expect, it} from 'vitest';
import {identicalPushA} from '../src/legacy/identicalPushA.js';
import {identicalAssignA} from '../src/legacy/identicalAssignA.js';
import {identicalPushB} from '../src/legacy/identicalPushB.js';
import {sameLiteralA} from '../src/legacy/sameLiteralA.js';
import {sameLiteralB} from '../src/legacy/sameLiteralB.js';
import {unusedLocalA} from '../src/legacy/unusedLocalA.js';
import {unusedLocalB} from '../src/legacy/unusedLocalB.js';
import {callHelperWithUnusedParam} from '../src/legacy/unusedParamA.js';
import {deadStoreA} from '../src/legacy/deadStoreA.js';
import {mergeableIfsA} from '../src/legacy/mergeableIfsA.js';
import {highComplexityA} from '../src/legacy/highComplexityA.js';

describe('legacy seeds', () => {
  it('identicalPushA pushes the same string on both branches', () => {
    expect(identicalPushA(true)).toEqual(['same-entry']);
    expect(identicalPushA(false)).toEqual(['same-entry']);
  });

  it('identicalAssignA assigns the same value on both branches', () => {
    expect(identicalAssignA(true)).toBe(5);
    expect(identicalAssignA(false)).toBe(5);
  });

  it('identicalPushB pushes the same string on both branches', () => {
    const sinkA: string[] = [];
    identicalPushB(true, sinkA);
    expect(sinkA).toEqual(['same-event']);
    const sinkB: string[] = [];
    identicalPushB(false, sinkB);
    expect(sinkB).toEqual(['same-event']);
  });

  it('sameLiteralA returns the same literal for any input', () => {
    expect(sameLiteralA(9)).toBe(42);
  });

  it('sameLiteralB returns the same literal for any input', () => {
    expect(sameLiteralB(5)).toBe(7);
    expect(sameLiteralB(-3)).toBe(7);
  });

  it('unusedLocalA ignores its dead local', () => {
    expect(unusedLocalA(4)).toBe(5);
  });

  it('unusedLocalB ignores its dead local', () => {
    expect(unusedLocalB(4)).toBe(3);
  });

  it('callHelperWithUnusedParam goes through the helper', () => {
    expect(callHelperWithUnusedParam()).toBe(1);
  });

  it('deadStoreA returns the reassigned value', () => {
    expect(deadStoreA()).toBe(1);
  });

  it('mergeableIfsA only returns 1 when both flags are set', () => {
    expect(mergeableIfsA(true, true)).toBe(1);
    expect(mergeableIfsA(true, false)).toBe(0);
    expect(mergeableIfsA(false, true)).toBe(0);
    expect(mergeableIfsA(false, false)).toBe(0);
  });

  it('highComplexityA computes the nested and boolean-operator result', () => {
    expect(highComplexityA(false, false, false, false, false)).toBe(6);
    expect(highComplexityA(true, true, true, true, true)).toBe(31);
  });
});
