import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';

@Entity('mood_log')
export class MoodLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * Tokenized ID for relational access without revealing actual user ID
   */
  @Column({ nullable: true })
  pseudonymizedUserId: string;
  

  @ManyToOne(() => User, (user) => user.moodLogs, { onDelete: 'CASCADE' })
  user: User;

  /**
   * Mood selected by the user (happy, sad, anxious, etc.)
   */
  @Column()
  mood: string;

  /**
   * Encrypted notes for private therapist-patient access
   */
  @Column({ type: 'text', nullable: true })
  encryptedNotes: string;

  /**
   * Anonymized location (e.g., generalized to city or region level)
   * For example: "Lagos" instead of full street address
   */
  @Column({ type: 'text', nullable: true })
  anonymizedLocation: string | null;

  /**
   * Anonymized age range (e.g., "20-29" instead of exact DOB)
   */
  @Column({ type: 'text', nullable: true })
  anonymizedAgeRange: string | null;

  /**
   * Anonymized gender — still useful for statistics but not tied to identity
   */
  @Column({ type: 'text', nullable: true })
  anonymizedGender: string | null;

  @Column({ type: 'text', nullable: true })
  anonymizedActivityDescription: string | null;

  /**
   * Date the mood log was created
   */
  @CreateDateColumn()
  createdAt: Date;
}
