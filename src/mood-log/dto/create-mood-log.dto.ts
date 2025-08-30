import { IsString, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

class LocationDto {
  @ApiProperty({
    description: 'City where the mood was logged',
    example: 'Lagos'
  })
  @IsString()
  city: string;

  @ApiProperty({
    description: 'Country where the mood was logged',
    example: 'Nigeria'
  })
  @IsString()
  country: string;
}

export class CreateMoodLogDto {
  @ApiProperty({
    description: 'The mood of the user',
    example: 'Happy'
  })
  @IsString()
  mood: string;

  @ApiProperty({
    description: 'Notes or description about the mood',
    example: 'Had a great day at work!'
  })
  @IsString()
  notes: string;

  @ApiProperty({
    description: 'Location details of the mood log',
    type: LocationDto
  })
  @IsObject()
  location: LocationDto;

  @ApiProperty({
    description: 'Description of the activity related to the mood',
    example: 'Went for a morning jog'
  })
  @IsString()
  activityDescription: string;
}
