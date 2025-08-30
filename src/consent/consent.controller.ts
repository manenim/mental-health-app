import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ConsentService } from './consent.service';
import { CreateConsentDto } from './dto/create-consent.dto';
import { UpdateConsentDto } from './dto/update-consent.dto';

@Controller('consent')
export class ConsentController {
  constructor(private readonly consentService: ConsentService) {}


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.consentService.findByUserId(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConsentDto: UpdateConsentDto) {
    return this.consentService.update(id, updateConsentDto);
  }

}
