import { ArrayMinSize, IsInt } from 'class-validator';
import type { Robot } from '@toy-robot/shared';

export class RobotDTO implements Robot {
  @ArrayMinSize(2)
  @IsInt({ each: true })
  position: [number, number];

  @ArrayMinSize(2)
  @IsInt({ each: true })
  direction: [number, number];
}
