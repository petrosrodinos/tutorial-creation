/** Small primes to build a toy RSA key from. */
export const RsaPrimeOptions: { id: string; label: string }[] = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61].map((prime) => ({
  id: String(prime),
  label: String(prime),
}));
