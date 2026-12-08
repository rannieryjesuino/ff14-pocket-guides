export const normalRaidSeries = [
  // Keep the home console's featured starting series first.
  ['deltascape-', 'Omega · Deltascape'],
  ['alexander-', 'Alexander'],
  ['sigmascape-', 'Omega · Sigmascape'],
  ['alphascape-', 'Omega · Alphascape'],
  ['edens-gate-', "Eden's Gate"],
  ['edens-verse-', "Eden's Verse"],
  ['edens-promise-', "Eden's Promise"],
  ['asphodelos-', 'Pandæmonium · Asphodelos'],
  ['abyssos-', 'Pandæmonium · Abyssos'],
  ['anabaseios-', 'Pandæmonium · Anabaseios'],
  ['aac-light-heavyweight-', 'Arcadion · Light-heavyweight'],
  ['aac-cruiserweight-', 'Arcadion · Cruiserweight'],
  ['aac-heavyweight-', 'Arcadion · Heavyweight'],
] as const;

export function normalRaidSeriesFor(dutyId: string) {
  return normalRaidSeries.find(([prefix]) => dutyId.startsWith(prefix))?.[1];
}

export function normalRaidTurn(shortName: string | undefined) {
  const turn = shortName?.match(/\d+/)?.[0];
  return turn === undefined ? Number.MAX_SAFE_INTEGER : Number(turn);
}
