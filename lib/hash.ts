import { createHash } from 'crypto';

// Server-only. A short hash of a file's bytes, put in its address so a changed
// file gets a new address and no cache serves the old one.
export function contentHash(file: Buffer): string {
  return createHash('sha256').update(file).digest('hex').slice(0, 8);
}
