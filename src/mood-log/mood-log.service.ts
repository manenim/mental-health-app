import { EncryptionService } from "src/security/encryption.service";
import { TokenService } from "src/security/token.service";
import { Repository } from "typeorm";
import { MoodLog } from "./entities/mood-log.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { Anonymizer } from "src/utils/anonymize";
import { RoleEnum } from "src/auth/enums/role.enum";
import { PseudonymizationService } from "src/security/psedonomize.service";

@Injectable()
export class MoodLogService {
  constructor(
    @InjectRepository(MoodLog)
    private moodRepo: Repository<MoodLog>,
    private tokenService: TokenService,
    private encryptionService: EncryptionService,
    private pseudonymizationService: PseudonymizationService,
  ) {}

  async createMoodLog(
    userId: string,
    mood: string,
    notes: string,
    location: { city: string; country: string },
    activityDescription: string,
  ) {
    const pseudonymizedUserId = this.pseudonymizationService.pseudonymize(userId);
    const encryptedNotes = notes
      ? this.encryptionService.encrypt(notes)
      : undefined;

    const log = this.moodRepo.create({
      pseudonymizedUserId: pseudonymizedUserId,
      mood,
      encryptedNotes: encryptedNotes,
      anonymizedLocation: Anonymizer.anonymizeLocation(
        location.city,
        location.country,
      ),
      anonymizedActivityDescription: activityDescription
    });

    return this.moodRepo.save(log);
  }

  isTherapistAssignedToPatient(patientToken: string, therapistToken: string){
    return patientToken === therapistToken
  }

  async getLogsForTherapist(patientToken: string) {
    return this.moodRepo.find({
      where: { pseudonymizedUserId: patientToken },
      order: { createdAt: 'DESC' },
    });
  }

  async getMyLogs(userId: string) {
    const token = await this.tokenService.tokenize(userId);
    return this.getLogsForTherapist(token);
  }

  async getMoodLogsByUser(userId: string) {
    return this.moodRepo.find({
      where: { pseudonymizedUserId: this.tokenService.tokenize(userId) },
      order: { createdAt: 'DESC' },
    });
  }

  async findForUser(requester: any, targetUserId: string) {
    const logs = await this.moodRepo.find({
      where: { pseudonymizedUserId: this.tokenService.tokenize(targetUserId) },
      order: { createdAt: 'DESC' },
    });
    return logs.map((log) =>
      this.formatLogForRole(log, requester.role, requester.userId),
    );
  }

  private formatLogForRole(log: MoodLog, role: RoleEnum, requesterId: string) {
    const isOwner = log.pseudonymizedUserId === requesterId;

    if (role === RoleEnum.PATIENT && isOwner) {
      return {
        ...log,
        notes: log.encryptedNotes
          ? this.encryptionService.decrypt(log.encryptedNotes)
          : '',
      };
    }

    if (role === RoleEnum.THERAPIST || role === RoleEnum.ADMIN) {
      return {
        mood: log.mood,
        tokenizedUserId: log.pseudonymizedUserId,
        anonymizedLocation: log.anonymizedLocation,
        createdAt: log.createdAt,
      };
    }

    return { mood: log.mood, createdAt: log.createdAt };
  }
}
