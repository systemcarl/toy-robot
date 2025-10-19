import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RobotDTO } from './robot.dto';
import { Robot } from './robot.entity';

@Injectable()
export class RobotService {
  constructor(
    @InjectRepository(Robot)
    private robotsRepository: Repository<Robot>,
  ) {}

  async createRobot(robot: RobotDTO) {
    const entity: Robot = {
      posX: robot.position[0],
      posY: robot.position[1],
      dirX: robot.direction[0],
      dirY: robot.direction[1],
    };
    const record = this.robotsRepository.create(entity);
    await this.robotsRepository.save(record);
  }

  async getLastRobot(): Promise<RobotDTO | null> {
    const entity = await this.robotsRepository.findOne({
      where: {},
      order: { id: 'DESC' } },
    );
    if (!entity) return null;
    return {
      position: [entity.posX, entity.posY],
      direction: [entity.dirX, entity.dirY],
    };
  }
}
