import {
  BadRequestException,
  Controller,
  Get,
  Patch,
  Put,
  Body,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { canPlace, canMove } from '@toy-robot/shared';
import { RobotService } from './robot.service';
import { RobotDTO } from './robot.dto';

@Controller('robots')
export class RobotController {
  constructor(private robotService: RobotService) {}

  // retrieve last known robot position
  @Get()
  async getRobot() {
    return this.robotService.getLastRobot();
  }

  // validate & process resetting robot position
  @Put()
  @UsePipes(new ValidationPipe())
  async placeRobot(@Body() robot: RobotDTO) {
    if (!canPlace(robot)) {
      throw new BadRequestException('invalid position');
    }
    // create new robot position to preserve position history
    await this.robotService.createRobot(robot);
  }

  // validate & process incremental change in robot position
  @Patch()
  @UsePipes(new ValidationPipe())
  async moveRobot(@Body() robot: RobotDTO) {
    const current = await this.robotService.getLastRobot();
    if (!current) throw new BadRequestException('robot not placed');
    if (!canMove(current, robot))
      throw new BadRequestException('invalid movement');
    // create new robot position to preserve position history
    await this.robotService.createRobot(robot);
  }
}
