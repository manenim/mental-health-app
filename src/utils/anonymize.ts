import crypto from 'crypto';

export class Anonymizer {
  static anonymizeText(input: string): string | null {
    if (!input) return "";
    return crypto.createHash('sha256').update(input).digest('hex').slice(0, 16);
  }

  static anonymizeLocation(city: string, country: string): string | null {
    if (!city && !country) return "";
    return country || 'Unknown';
  }
}
