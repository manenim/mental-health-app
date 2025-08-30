import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit.entity';
import { TokenService } from 'src/security/token.service';
import { PseudonymizationService } from 'src/security/psedonomize.service';


@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
  private auditLogModel: Repository<AuditLog>,
    private tokenService: TokenService,
    private pseudonymizationService: PseudonymizationService,
  ) {}

  async log(
    userId: string,
    role: string,
    action: string,
    outcome: 'success' | 'failure',
  ) {
    const pseudonymizedUserId = this.pseudonymizationService.pseudonymize(userId);

    const logEntry = new AuditLog();
    logEntry.tokenizedUserId = pseudonymizedUserId;
    logEntry.role = role;
    logEntry.action = action;
    logEntry.outcome = outcome;
    await this.auditLogModel.save(logEntry);

  }
}
