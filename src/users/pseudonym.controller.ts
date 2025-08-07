import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { PseudonymService } from './pseudonym.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { RoleEnum } from 'src/auth/enums/role.enum';

@Controller('pseudonym')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PseudonymController {
  constructor(private readonly pseudonymService: PseudonymService) {}

  @Get('me')
  async getMyPseudonym(@CurrentUser() user: any) {
    const token = await this.pseudonymService.generate(user.id);
    return { pseudonym: token };
  }

  @Get('resolve/:token')
  @Roles(RoleEnum.ADMIN, RoleEnum.THERAPIST) // we restrict who can resolve
  async resolve(@Param('token') token: string) {
    const userId = await this.pseudonymService.resolve(token);
    return { userId };
  }
}
