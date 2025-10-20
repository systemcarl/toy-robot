import { describe, it, expect } from 'vitest';
import { addVectors } from '.';

describe('addVectors', () => {
  it('adds vector elements', () => {
    expect(addVectors([4, 2], [5, -3])).toEqual([9, -1]);
  });
});

describe.skip('rotate', () => {});

describe.skip('canPlace', () => {});

describe.skip('canMove', () => {});
