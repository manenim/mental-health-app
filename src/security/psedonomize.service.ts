import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class PseudonymizationService {
  private readonly secretKey: string;

  constructor(private configService: ConfigService) {
    //  Hash-based Message Authentication Code  (HMAC)
    this.secretKey = this.configService.getOrThrow<string>(
      'PSEUDONYMIZATION_SECRET',
    );
    if (!this.secretKey) {
      throw new Error('PSEUDONYMIZATION_SECRET must be defined');
    }
  }

  /**
   * @param identifier The direct identifier to pseudonymize.
   * @returns A pseudonym string.
   */
  pseudonymize(identifier: string): string {
    const hmac = crypto.createHmac('sha256', this.secretKey);

    hmac.update(identifier);

    return hmac.digest('hex');
  }
}
