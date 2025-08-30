import { Module } from '@nestjs/common';
import { AuditService } from './audit.service';
import { AuditController } from './audit.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditLog } from './entities/audit.entity';
import { SecurityModule } from 'src/security/security.module';
import { PseudonymizationService } from 'src/security/psedonomize.service';

@Module({
  imports: [TypeOrmModule.forFeature([AuditLog]), SecurityModule],
  controllers: [AuditController],
  providers: [AuditService, PseudonymizationService],
})
export class AuditModule {}
