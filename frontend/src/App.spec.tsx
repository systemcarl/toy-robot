import type { Mock } from 'vitest';
import { beforeAll, afterAll, describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import type { Robot } from '@toy-robot/shared';

import App from './App';

const defaultResponse = {
  ok: true,
  json: () => Promise.resolve({}),
  text: () => Promise.resolve(JSON.stringify({})),
} as Response;

const fetchMock: Mock<typeof global.fetch> =
  vi.fn(() => Promise.resolve(defaultResponse));

beforeAll(() => {
  global.fetch = fetchMock;
  fetchMock.mockClear();
  fetchMock.mockResolvedValue(defaultResponse);
});

afterAll(() => vi.resetAllMocks());

describe('App', () => {
  it('renders', () => {
    render(<App />);
  });

  it.skip('completes test scenario from empty board', () => {});

  it.skip('completes test scenario from occupied board', () => {});

  it('completes test scenario from saved state', async () => {
    const initRobot: Robot = {
      position: [1, 3],
      direction: [0, 1],
    };
    fetchMock.mockImplementation(async (_, options) => {
      if (options?.method === 'GET') {
        return {
          ...defaultResponse,
          json: () => Promise.resolve({ ...initRobot }),
        };
      }
      return defaultResponse;
    });

    render(<App />);

    const left = screen.getByText('Left');
    const move = screen.getByText('Move');
    const right = screen.getByText('Right');
    const report = screen.getByText('Report');

    await userEvent.click(left);
    await userEvent.click(move);
    await userEvent.click(move);
    await userEvent.click(right);
    await userEvent.click(move);
    await userEvent.click(move);
    await userEvent.click(right);
    await userEvent.click(move);
    await userEvent.click(right);
    await userEvent.click(move);
    await userEvent.click(report);

    expect(
      screen.findByText('The robot is at coordinates (1, 3), facing South'),
    ).not.toBeNull();
  });
});
