import { Test } from '@nestjs/testing';
import { RobotController } from './robot.controller';
import { RobotService } from './robot.service';

describe('RobotController', () => {
  let robotController: RobotController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [RobotController],
      providers: [
        { provide: RobotService, useValue: {} },
      ],
    }).compile();

    robotController = moduleRef.get(RobotController);
  });

  it('should be defined', () => {
    expect(robotController).toBeDefined();
  });
});
