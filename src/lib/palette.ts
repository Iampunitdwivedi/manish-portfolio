/** The six page colours. Each page uses its own as the main colour; icon tiles cycle through all six. */
export const PAGE_COLORS = {
  home: "#D2361F",
  journey: "#534AB7",
  built: "#0F6E56",
  approach: "#925700",
  praise: "#B0336A",
  hello: "#185FA5",
} as const;
export const SIX = Object.values(PAGE_COLORS);
export const colorAt = (i: number) => SIX[((i % SIX.length) + SIX.length) % SIX.length];
