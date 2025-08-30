import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Consent } from './entities/consent.entity';
import { UpdateConsentDto } from './dto/update-consent.dto';

@Injectable()
export class ConsentService {
  constructor(
    @InjectRepository(Consent)
    private consentRepository: Repository<Consent>,
  ) {}

  async findByUserId(userId: string): Promise<Consent | null> {
    return await this.consentRepository.findOne({ where: { user: { id: userId } } });
  }

  async update(
    userId: string,
    updateConsentDto: UpdateConsentDto,
  ): Promise<Consent> {
    let consent = await this.findByUserId(userId);
    if (!consent) {
      consent = this.consentRepository.create({ user: { id: userId } });
    }
    Object.assign(consent, updateConsentDto);
    return this.consentRepository.save(consent);
  }
}
