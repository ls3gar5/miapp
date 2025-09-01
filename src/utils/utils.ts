import { randomBytes } from 'crypto';

export const getOrCreateNonce = () => {
  // Generate a random 16-byte string and convert it to base64
  const nonce = randomBytes(16).toString('base64');
  return nonce;
};