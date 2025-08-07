import { Module } from '@nestjs/common';
import { SecurityService } from './security.service';
import { SecurityController } from './security.controller';
import { EncryptionService } from './encryption.service';
import { TokenService } from './token.service';

@Module({
  controllers: [SecurityController],
  providers: [SecurityService, EncryptionService, TokenService],
  exports: [EncryptionService, TokenService],
})
export class SecurityModule {}
