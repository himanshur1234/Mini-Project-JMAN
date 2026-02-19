import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { TicketStatus } from '../../common/enums/ticket-status.enum';

@Entity()
export class Ticket {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column({
    type: 'enum',
    enum: TicketStatus,
    default: TicketStatus.OPEN,
  })
  status: TicketStatus;

  @ManyToOne(() => User)
  createdBy: User;  // employee

  @ManyToOne(() => User, { nullable: true })
  assignedTo: User; // IT agent

  @Column({ type: 'timestamp', nullable: true })
  slaDeadline: Date;

  @CreateDateColumn()
  createdAt: Date;
}