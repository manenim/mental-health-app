import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Pseudonym } from './entities/pseudonym.entity';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PseudonymService {
  constructor(
    @InjectRepository(Pseudonym)
    private readonly pseudonymRepo: Repository<Pseudonym>
  ) {}

  async generate(userId: string): Promise<string> {
    const existing = await this.pseudonymRepo.findOne({ where: { user_id: userId } });
    if (existing) return existing.token;

    const token = uuidv4();
    await this.pseudonymRepo.save({ token, user_id: userId });
    return token;
  }

  async resolve(token: string): Promise<string> {
    const pseudo = await this.pseudonymRepo.findOne({ where: { token } });
    if (!pseudo) throw new NotFoundException('Pseudonym not found');
    return pseudo.user_id;
  }
}
