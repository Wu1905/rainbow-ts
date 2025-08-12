import crypto from "crypto"

export function md5(content: string) {
  return crypto.createHash('md5').update(content).digest('hex');
}