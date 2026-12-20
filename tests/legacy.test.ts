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
import {sameLiteralC} from '../src/legacy/sameLiteralC.js';
import {sameLiteralD} from '../src/legacy/sameLiteralD.js';
import {sameLiteralE} from '../src/legacy/sameLiteralE.js';
import {sameLiteralF} from '../src/legacy/sameLiteralF.js';
import {sameLiteralG} from '../src/legacy/sameLiteralG.js';
import {sameLiteralH} from '../src/legacy/sameLiteralH.js';
import {sameLiteralI} from '../src/legacy/sameLiteralI.js';
import {sameLiteralJ} from '../src/legacy/sameLiteralJ.js';
import {sameLiteralK} from '../src/legacy/sameLiteralK.js';
import {sameLiteralL} from '../src/legacy/sameLiteralL.js';
import {sameLiteralM} from '../src/legacy/sameLiteralM.js';
import {sameLiteralN} from '../src/legacy/sameLiteralN.js';
import {identicalBranchC} from '../src/legacy/identicalBranchC.js';
import {identicalBranchD} from '../src/legacy/identicalBranchD.js';
import {identicalBranchE} from '../src/legacy/identicalBranchE.js';
import {identicalBranchF} from '../src/legacy/identicalBranchF.js';
import {identicalBranchG} from '../src/legacy/identicalBranchG.js';
import {identicalBranchH} from '../src/legacy/identicalBranchH.js';
import {identicalBranchI} from '../src/legacy/identicalBranchI.js';
import {identicalBranchJ} from '../src/legacy/identicalBranchJ.js';
import {identicalBranchK} from '../src/legacy/identicalBranchK.js';
import {identicalBranchL} from '../src/legacy/identicalBranchL.js';
import {identicalBranchM} from '../src/legacy/identicalBranchM.js';
import {identicalBranchN} from '../src/legacy/identicalBranchN.js';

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

  it('sameLiteralC returns the same literal for any input', () => {
    expect(sameLiteralC(5)).toBe(99);
    expect(sameLiteralC(-1)).toBe(99);
  });

  it('sameLiteralD returns the same literal for any input', () => {
    expect(sameLiteralD('abc')).toBe(5);
    expect(sameLiteralD('')).toBe(5);
  });

  it('sameLiteralE returns the same literal for any input', () => {
    expect(sameLiteralE(3)).toBe(3);
    expect(sameLiteralE(0)).toBe(3);
  });

  it('sameLiteralF returns the same literal for any input', () => {
    expect(sameLiteralF(true)).toBe(11);
    expect(sameLiteralF(false)).toBe(11);
  });

  it('sameLiteralG returns the same literal for any input', () => {
    expect(sameLiteralG(20)).toBe(13);
    expect(sameLiteralG(1)).toBe(13);
  });

  it('sameLiteralH returns the same literal for any input', () => {
    expect(sameLiteralH('x')).toBe(17);
    expect(sameLiteralH('y')).toBe(17);
  });

  it('sameLiteralI returns the same literal for any input', () => {
    expect(sameLiteralI(5)).toBe(55);
    expect(sameLiteralI(-3)).toBe(55);
  });

  it('sameLiteralJ returns the same literal for any input', () => {
    expect(sameLiteralJ('abc')).toBe(66);
    expect(sameLiteralJ('')).toBe(66);
  });

  it('sameLiteralK returns the same literal for any input', () => {
    expect(sameLiteralK(7)).toBe(77);
    expect(sameLiteralK(0)).toBe(77);
  });

  it('sameLiteralL returns the same literal for any input', () => {
    expect(sameLiteralL(true)).toBe(88);
    expect(sameLiteralL(false)).toBe(88);
  });

  it('sameLiteralM returns the same literal for any input', () => {
    expect(sameLiteralM(20)).toBe(123);
    expect(sameLiteralM(1)).toBe(123);
  });

  it('sameLiteralN returns the same literal for any input', () => {
    expect(sameLiteralN('x')).toBe(21);
    expect(sameLiteralN('y')).toBe(21);
  });

  it('identicalBranchC pushes the same string on both branches', () => {
    expect(identicalBranchC(true)).toEqual(['same-note']);
    expect(identicalBranchC(false)).toEqual(['same-note']);
  });

  it('identicalBranchD assigns the same value on both branches', () => {
    expect(identicalBranchD(true)).toBe(9);
    expect(identicalBranchD(false)).toBe(9);
  });

  it('identicalBranchE pushes the same string on both branches', () => {
    const sinkA: string[] = [];
    identicalBranchE(true, sinkA);
    expect(sinkA).toEqual(['same-event']);
    const sinkB: string[] = [];
    identicalBranchE(false, sinkB);
    expect(sinkB).toEqual(['same-event']);
  });

  it('identicalBranchF assigns the same value on both branches', () => {
    const box: {value: number} = {value: 0};
    identicalBranchF(true, box);
    expect(box.value).toBe(4);
    const box2: {value: number} = {value: 0};
    identicalBranchF(false, box2);
    expect(box2.value).toBe(4);
  });

  it('identicalBranchG pushes the same string on both branches', () => {
    const sinkA: string[] = [];
    identicalBranchG(true, sinkA);
    expect(sinkA).toEqual(['same-record']);
    const sinkB: string[] = [];
    identicalBranchG(false, sinkB);
    expect(sinkB).toEqual(['same-record']);
  });

  it('identicalBranchH assigns the same value on both branches', () => {
    const box: {value: number} = {value: 0};
    identicalBranchH(true, box);
    expect(box.value).toBe(6);
    const box2: {value: number} = {value: 0};
    identicalBranchH(false, box2);
    expect(box2.value).toBe(6);
  });

  it('identicalBranchI pushes the same string on both branches', () => {
    const sinkA: string[] = [];
    identicalBranchI(true, sinkA);
    expect(sinkA).toEqual(['same-seed-one']);
    const sinkB: string[] = [];
    identicalBranchI(false, sinkB);
    expect(sinkB).toEqual(['same-seed-one']);
  });

  it('identicalBranchJ assigns the same value on both branches', () => {
    const box: {value: number} = {value: 0};
    identicalBranchJ(true, box);
    expect(box.value).toBe(34);
    const box2: {value: number} = {value: 0};
    identicalBranchJ(false, box2);
    expect(box2.value).toBe(34);
  });

  it('identicalBranchK pushes the same string on both branches', () => {
    const sinkA: string[] = [];
    identicalBranchK(true, sinkA);
    expect(sinkA).toEqual(['same-seed-two']);
    const sinkB: string[] = [];
    identicalBranchK(false, sinkB);
    expect(sinkB).toEqual(['same-seed-two']);
  });

  it('identicalBranchL assigns the same value on both branches', () => {
    const total: {value: number} = {value: 0};
    identicalBranchL(true, total);
    expect(total.value).toBe(58);
    const total2: {value: number} = {value: 0};
    identicalBranchL(false, total2);
    expect(total2.value).toBe(58);
  });

  it('identicalBranchM pushes the same string on both branches', () => {
    const sinkA: string[] = [];
    identicalBranchM(true, sinkA);
    expect(sinkA).toEqual(['same-seed-three']);
    const sinkB: string[] = [];
    identicalBranchM(false, sinkB);
    expect(sinkB).toEqual(['same-seed-three']);
  });

  it('identicalBranchN assigns the same value on both branches', () => {
    const box: {value: number} = {value: 0};
    identicalBranchN(true, box);
    expect(box.value).toBe(71);
    const box2: {value: number} = {value: 0};
    identicalBranchN(false, box2);
    expect(box2.value).toBe(71);
  });
});
