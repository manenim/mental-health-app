import { Consent } from 'src/consent/entities/consent.entity';
import { MoodLog } from 'src/mood-log/entities/mood-log.entity';
import { Role } from 'src/roles/entities/role.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @ManyToMany(() => Role, (role) => role.users, { eager: true }) // Many-to-many with Role
  @JoinTable()
  roles: Role[]; // Default role of 'user'

  @ManyToOne(() => User, (user) => user.assignedPatients, { nullable: true })
  assignedTherapist: User;

  @OneToMany(() => User, (user) => user.assignedTherapist)
  assignedPatients: User[];

  @OneToMany(() => MoodLog, (moodLog) => moodLog.user)
  moodLogs: MoodLog[];

  @OneToOne(() => Consent, (consent) => consent.user)
  consent: Consent;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
