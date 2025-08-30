import { Body, Controller, ForbiddenException, Get, Param, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { RolesGuard } from "src/auth/guards/roles/roles.guard";
import { MoodLogService } from "./mood-log.service";
import { Roles } from "src/auth/decorators/roles.decorator";
import { CurrentUser } from "src/auth/decorators/current-user.decorator";
import { RoleEnum } from "src/auth/enums/role.enum";
import { Role } from "src/roles/entities/role.entity";
import { User } from "src/users/entities/user.entity";
import { CreateMoodLogDto } from "./dto/create-mood-log.dto";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('mood-logs')
export class MoodLogController {
  constructor(private moodService: MoodLogService) {}

  // @Roles(RoleEnum.USER)
  @Post()
  async create(
    @CurrentUser() user ,
    @Body() dto: CreateMoodLogDto,
     
  ) {
    return this.moodService.createMoodLog(user.id, dto.mood, dto.notes, dto.location, dto.activityDescription
    );
  }

  @Roles(RoleEnum.USER)
  @Get('me')
  async getMyLogs(@CurrentUser() user) {
    return this.moodService.getMyLogs(user.id);
  }


  @Get(':userId')
  @Roles(RoleEnum.THERAPIST, RoleEnum.ADMIN)
  async getPatientLogs(
    @Param('userId') userId: string,
    @CurrentUser() user: User,
  ) {
    if (user.roles.some(role => role.name === RoleEnum.THERAPIST)) {
      const isAssigned = await this.moodService.isTherapistAssignedToPatient(
        user.id,
        userId,
      );
      if (!isAssigned) {
        throw new ForbiddenException('You are not assigned to this patient');
      }
    }

    return this.moodService.getMoodLogsByUser(userId);
  }

}
