import {describe, expect, it} from 'vitest';
import {computeTotal, bump, runSmoke} from '../src/billing.js';

describe('billing', () => {
  it('computeTotal counts the bills', () => {
    expect(computeTotal(['a', 'b'])).toBe(2);
  });
  it('bump increments the counter', () => {
    const first = bump();
    expect(bump()).toBe(first + 1);
  });
  it('runSmoke exercises the seeded helpers', () => {
    expect(runSmoke()).toBe(8);
  });
});
