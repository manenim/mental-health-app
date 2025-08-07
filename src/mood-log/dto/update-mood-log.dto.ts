import { PartialType } from '@nestjs/swagger';
import { CreateMoodLogDto } from './create-mood-log.dto';

export class UpdateMoodLogDto extends PartialType(CreateMoodLogDto) {}
