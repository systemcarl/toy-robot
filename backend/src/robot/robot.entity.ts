import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Robot {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ type: 'int' })
  posX: number;

  @Column({ type: 'int' })
  posY: number;

  @Column({ type: 'int' })
  dirX: number;

  @Column({ type: 'int' })
  dirY: number;
}
