import type { ReactNode } from 'react';
import { beforeEach, afterAll, describe, it, expect, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

import { placeRobot } from '../api/robot';
import { GridProvider } from '../context/GridContext';
import useGrid from './useGrid';

vi.mock('../api/robot', () => ({
  getLastRobot: vi.fn(() => Promise.resolve(null)),
  placeRobot: vi.fn(() => Promise.resolve(true)),
  moveRobot: vi.fn(() => Promise.resolve(true)),
}));

beforeEach(() => { vi.clearAllMocks(); });
afterAll(() => { vi.restoreAllMocks(); });

describe('useGrid', () => {
  it.skip('returns robot', () => {});

  it('places robot', () => {
    function Wrapper({ children }: { children: ReactNode; }) {
      return (<GridProvider>{ children }</GridProvider>);
    }
    const { result } = renderHook(useGrid, { wrapper: Wrapper });

    act(() => {
      result.current.place([4, 2]);
    });

    expect(placeRobot).toHaveBeenCalledExactlyOnceWith({
      position: [4, 2],
      direction: [0, 1],
    });
  });

  it.skip('rejects invalid robot placement', () => {});

  it.skip('moves robot', () => {});

  it.skip('turns robot left', () => {});

  it.skip('turns robot right', () => {});
});
