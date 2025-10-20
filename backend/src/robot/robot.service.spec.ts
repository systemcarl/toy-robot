import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RobotService } from './robot.service';
import { Robot } from './robot.entity';

const testEntity = {
  id: 1,
  posX: 4,
  posY: 2,
  dirX: 1,
  dirY: 0,
};
const testRobot = {
  position: [4, 2],
  direction: [1, 0],
};

describe('RobotService', () => {
  let robotService: RobotService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RobotService,
        { provide: getRepositoryToken(Robot), useValue: {
          findOne: () => Promise.resolve({ ...testEntity }),
        } },
      ],
    }).compile();

    robotService = module.get<RobotService>(RobotService);
  });

  it('should be defined', () => {
    expect(robotService).toBeDefined();
  });

  describe.skip('createRobot', () => {});

  describe('getLastRobot', () => {
    it('returns last robot record', async () => {
      expect(await robotService.getLastRobot()).toStrictEqual(testRobot);
    });
  });

  describe.skip('createRobot', () => {});
});
