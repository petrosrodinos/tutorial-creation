/** Numbers small enough to factor by finding the rhythm by hand. */
export const NumberToSplitOptions: { id: string; label: string }[] = [15, 21, 33, 35, 55, 77].map((number) => ({
  id: String(number),
  label: String(number),
}));
