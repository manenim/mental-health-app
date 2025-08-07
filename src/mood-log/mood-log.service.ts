import { EncryptionService } from "src/security/encryption.service";
import { TokenService } from "src/security/token.service";
import { Repository } from "typeorm";
import { MoodLog } from "./entities/mood-log.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class MoodLogService {
  constructor(
    @InjectRepository(MoodLog)
    private moodRepo: Repository<MoodLog>,
    private tokenService: TokenService,
    private encryptionService: EncryptionService,
  ) {}

  async createMoodLog(userId: string, mood: string, notes?: string) {
    const tokenizedUserId = this.tokenService.tokenize(userId);
    const encryptedNotes = notes
      ? this.encryptionService.encrypt(notes)
      : undefined;

    const log = this.moodRepo.create({
      tokenizedUserId: tokenizedUserId,
      mood,
      encryptedNotes: encryptedNotes,
    });

    return this.moodRepo.save(log);
  }

  async getLogsForTherapist(patientToken: string) {
    return this.moodRepo.find({
      where: { tokenizedUserId: patientToken },
      order: { createdAt: 'DESC' },
    });
  }

  async getMyLogs(userId: string) {
    const token = await this.tokenService.tokenize(userId);
    return this.getLogsForTherapist(token);
  }

  async getMoodLogsByUser(userId: string) {
  return this.moodRepo.find({
    where: { tokenizedUserId: this.tokenService.tokenize(userId) },
    order: { createdAt: 'DESC' },
  });
}

async isTherapistAssignedToPatient(therapistId: string, patientId: string) {
  // const assignment = await this.assignmentRepository.findOne({
  //   where: {
  //     therapist: { id: therapistId },
  //     patient: { id: patientId },
  //   },
  // });
  return true;
}

}
