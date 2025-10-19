import type { Robot } from '@toy-robot/shared';
import { isRobot } from '@toy-robot/shared';

const apiDomain = 'http://localhost:3000';

function logRequestError(error: Error) {
  console.error(error);
}

export async function getLastRobot() {
  try {
    const response = await fetch(`${apiDomain}/robots/`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    const robot = await response.json();
    if (!isRobot(robot)) throw new Error('invalid robot response');
    return robot;
  } catch (err) {
    logRequestError(err as Error);
    return null;
  }
}

export async function placeRobot(robot: Robot) {
  try {
    const response = await fetch(`${apiDomain}/robots/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(robot),
    });
    if (response.ok) return true;
    return false;
  } catch (err) {
    logRequestError(err as Error);
    return false;
  }
}

export async function moveRobot(robot: Robot) {
  try {
    const response = await fetch(`${apiDomain}/robots/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(robot),
    });
    if (response.ok) return true;
    return false;
  } catch (err) {
    logRequestError(err as Error);
    return false;
  }
}
