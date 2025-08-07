import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class TokenService {
  private readonly algorithm = 'aes-256-cbc';
  private readonly key = crypto
    .createHash('sha256')
    .update(process.env.TOKENIZATION_SECRET || 'another_secret')
    .digest();
  private readonly iv = Buffer.alloc(16, 0); // We use constant IV for deterministic output

  tokenize(userId: string): string {
    const cipher = crypto.createCipheriv(this.algorithm, this.key, this.iv);
    const encrypted = Buffer.concat([cipher.update(userId, 'utf8'), cipher.final()]);
    return encrypted.toString('hex');
  }

  detokenize(token: string): string {
    const encrypted = Buffer.from(token, 'hex');
    const decipher = crypto.createDecipheriv(this.algorithm, this.key, this.iv);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    return decrypted.toString('utf8');
  }
}
