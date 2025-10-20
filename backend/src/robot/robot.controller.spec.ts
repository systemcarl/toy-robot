import { Test } from '@nestjs/testing';
import { RobotController } from './robot.controller';
import { RobotService } from './robot.service';

const testRobot = {
  position: [4, 2],
  direction: [1, 0],
};

describe('RobotController', () => {
  let robotController: RobotController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [RobotController],
      providers: [
        { provide: RobotService, useValue: {
          getLastRobot: () => Promise.resolve({ ...testRobot }),
        } },
      ],
    }).compile();

    robotController = moduleRef.get(RobotController);
  });

  it('should be defined', () => {
    expect(robotController).toBeDefined();
  });

  describe('getRobot', () => {
    it('should return last robot position', async () => {
      expect(await robotController.getRobot()).toStrictEqual(testRobot);
    });
  });

  describe('placeRobot', () => {
    it.skip('should place robot', () => {});

    it.skip('should reject invalid robot placement', () => {});
  });

  describe('moveRobot', () => {
    it.skip('should move robot', () => {});

    it.skip('should reject invalid robot movement', () => {});
  });
});
