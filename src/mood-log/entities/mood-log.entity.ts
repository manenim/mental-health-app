import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn
} from 'typeorm';

@Entity('mood_log')
export class MoodLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  tokenizedUserId: string; 

  @Column()
  mood: string;

  @Column({ nullable: true })
  encryptedNotes: string;

  @CreateDateColumn()
  createdAt: Date;
}
