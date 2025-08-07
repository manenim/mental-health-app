import { Module } from '@nestjs/common';
import { MoodLogService } from './mood-log.service';
import { MoodLogController } from './mood-log.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoodLog } from './entities/mood-log.entity';
import { SecurityModule } from 'src/security/security.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([MoodLog]),
    SecurityModule,
  ],
  controllers: [MoodLogController],
  providers: [MoodLogService],
})
export class MoodLogModule {}
