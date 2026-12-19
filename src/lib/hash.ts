import { argon2id } from "hash-wasm";

const ARGON_MEMORY_KIB = 65_536;
const ARGON_ITERATIONS = 3;
const ARGON_PARALLELISM = 1;
const MASTER_KEY_LENGTH = 32;

/**
 * Deterministic password hash from a master password + context text.
 * Same inputs always yield the same output. Runs entirely in the browser
 * via Argon2id; the derived key is then used with HMAC-SHA256. Nothing is sent to a server.
 */
export async function derivePasswordHash(
  password: string,
  text: string,
): Promise<string> {
  const enc = new TextEncoder();

  // A deterministic, context-bound salt keeps this password generator reproducible.
  const contextDigest = await crypto.subtle.digest(
    "SHA-256",
    enc.encode(`pass-hsh:${text}`),
  );
  const salt = new Uint8Array(contextDigest).slice(0, 16);

  const masterKey = await argon2id({
    password,
    salt,
    iterations: ARGON_ITERATIONS,
    parallelism: ARGON_PARALLELISM,
    memorySize: ARGON_MEMORY_KIB,
    hashLength: MASTER_KEY_LENGTH,
    outputType: "binary",
  });

  const hmacKey = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(masterKey).buffer,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    hmacKey,
    enc.encode(text),
  );
  return toPasswordCharset(new Uint8Array(signature));
}

/** Map digest bytes into a site-friendly password charset (deterministic). */
function toPasswordCharset(bytes: Uint8Array): string {
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*-_=+[]{}|;:,.<>?";
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += charset[bytes[i]! % charset.length];
  }
  return out;
}
