import { FULL_PARTY, addsAppear, inOrOut, players, raidwide, ring, spreadOut, stackOn, tankbuster } from '../../diagram/templates';
import { alphascapeV4Moveset } from '../movesets/alphascape-v4';
import type { Guide } from '../types';

// Positions and push distance are illustrative, not measured.
const knockback = {
  arena: { shape: 'circle' as const, edge: 'deadly' as const },
  steps: [{ caption: 'Subject Simulation F: prepare for Discharger' }, { caption: 'Stay near F so the knockback lands inside' }],
  entities: [{ kind: 'boss' as const, id: 'boss', pos: [0, 0] as [number, number] }, ...players(FULL_PARTY, Object.fromEntries(FULL_PARTY.map((m, i) => [m.id, [ring(8, 12)[i]!, ring(8, 31)[i]!]])))],
  effects: [{ kind: 'knockback' as const, at: 'boss', r: 26, tone: 'warn' as const, resolve: 1 }],
  keyStep: 1,
  alt: 'After Omega changes to F, stand close enough to survive Discharger’s outward knockback. After a change to M, move away from the untelegraphed point-blank attack.',
  note: 'F transition shown; push distance is illustrative.',
};

const meteor = {
  arena: { shape: 'circle' as const, edge: 'deadly' as const },
  steps: [{ caption: 'Optimized Meteor: tanks receive proximity markers' }, { caption: 'Keep both impacts away from the party' }],
  entities: [{ kind: 'boss' as const, id: 'boss', pos: [0, -8] as [number, number] }, ...players(FULL_PARTY, {
    t1: [[-12, -15], [-38, 0]], t2: [[12, -15], [38, 0]],
    h1: [[-16, 8], [-9, 10]], h2: [[16, 8], [9, 10]], d1: [[-18, 20], [-8, 18]], d2: [[18, 20], [8, 18]], d3: [[-6, 26], [-4, 25]], d4: [[6, 26], [4, 25]],
  })],
  effects: [{ kind: 'marker' as const, marker: 'proximity' as const, on: 't1', resolve: 1 }, { kind: 'marker' as const, marker: 'proximity' as const, on: 't2', resolve: 1 }],
  keyStep: 1,
  alt: 'Both tanks are marked for proximity damage. Keep the impact locations apart and away from the rest of the party.',
  note: 'Positions and damage falloff are illustrative.',
};

const firewall = {
  arena: { shape: 'circle' as const, edge: 'deadly' as const },
  steps: [{ caption: 'Firewall assigns each player a target' }, { caption: 'Attack the allowed form; tanks keep them apart' }],
  entities: [
    { kind: 'add' as const, id: 'm', pos: [-25, 0] as [number, number], label: 'M' },
    { kind: 'add' as const, id: 'f', pos: [25, 0] as [number, number], label: 'F' },
    ...players(FULL_PARTY, { t1: [[0,-20],[-32,-12]], t2: [[6,-20],[32,-12]], h1: [[-8,5],[-32,12]], h2: [[8,5],[32,12]], d1: [[-12,18],[-22,12]], d2: [[-4,22],[-18,-8]], d3: [[4,22],[22,12]], d4: [[12,18],[18,-8]] }),
  ],
  effects: [{ kind: 'tether' as const, from: 'd1', to: 'm', tone: 'safe' as const }, { kind: 'tether' as const, from: 'd3', to: 'f', tone: 'safe' as const }],
  keyStep: 1,
  alt: 'Firewall prevents each player from damaging one of the two forms. Attack the permitted form and keep the bosses separated when Resonance appears.',
  note: 'Lines indicate target choice, not actual tethers; assignments illustrative.',
};

export const alphascapeV4: Guide = {
  dutyId: 'alphascape-v4', difficulty: 'normal',
  encounters: [{
    id: "omega-m-and-omega-f", name: "Omega-M & Omega-F", coverage: { summary: 'partial', detailed: 'partial' },
    overview: "Omega switches forms, then splits into two opponents. Watch the arena edge and the paired mechanics.",
    mechanics: [
      { id: "solar", name: "Solar Ray", tell: "Omega-M targets its primary target.", categories: ["tankbuster"], severity: 'high', summary: true, action: "The tank mitigates and other players stay clear of the tank’s area hit.", diagram: tankbuster({ caption: "Solar Ray: mitigate the tank hit", alt: "Solar Ray: The tank mitigates and other players stay clear of the tank’s area hit.", note: "Schematic positions and distances; see text for overlapping mechanics." }) },
      { id: "alpha", name: "Program Alpha", tell: "Circles appear under players, followed by a stack marker.", categories: ["stack"], severity: 'high', summary: true, action: "Dodge the circles, then share the stack while avoiding Efficient Bladework. With the shield, resolve the donut first and move out for the following point-blank hit.", diagram: stackOn({ target: 'd1', captions: ["Program Alpha: Circles appear under players, followed by a stack marker.", "Gather to share the marked hit"], alt: "Program Alpha: Dodge the circles, then share the stack while avoiding Efficient Bladework. With the shield, resolve the donut first and move out for the following point-blank hit.", note: "Stack portion shown; circles and overlapping attacks are not pictured." }) },
      { id: "blade", name: "Efficient Bladework", tell: "Omega-M prepares a point-blank attack; after transforming to M it is untelegraphed.", categories: ["aoe"], severity: 'high', summary: true, action: "Move away from Omega-M; after the donut version, leave the center promptly.", diagram: inOrOut({ shape: 'circle', r: 22, captions: ["Efficient Bladework: Omega-M prepares a point-blank attack; after transforming to M it is untelegraphed.", "Move out of the point-blank attack"], alt: "Efficient Bladework: Move away from Omega-M; after the donut version, leave the center promptly.", note: "Schematic positions and distances; see text for overlapping mechanics." }) },
      { id: 'beyond', name: 'Beyond Strength', tell: 'Omega-M uses its shield during Program Alpha.', categories: ['donut'], severity: 'high', summary: true, action: 'Move inside the donut to share the stack, then move out for the following point-blank attack.', diagram: inOrOut({ shape: 'donut', r: 16, captions: ['Beyond Strength: donut with a safe center', 'Move in, then prepare to move out'], alt: 'Beyond Strength leaves the center safe for the stack; after it resolves, move out for Efficient Bladework.', note: 'Donut radius illustrative; the following point-blank attack is not shown.' }) },
      { id: 'simulation', name: 'Subject Simulation / Discharger', tell: 'Omega changes form.', categories: ['knockback'], severity: 'lethal', summary: true, action: 'When Omega changes to F, stay close for the outward knockback. When it changes to M, move away from the untelegraphed point-blank attack.', diagram: knockback },
      { id: "fire", name: "Optimized Fire III", tell: "Four players receive circle markers.", categories: ["spread"], severity: 'high', summary: true, action: "Spread without overlapping while avoiding the accompanying Blizzard cross or blade lanes.", diagram: spreadOut({ targets: ['d1', 'd2', 'h1', 'h2'], captions: ["Optimized Fire III: Four players receive circle markers.", "Spread marked players away from each other"], alt: "Optimized Fire III: Spread without overlapping while avoiding the accompanying Blizzard cross or blade lanes.", note: "Schematic positions and distances; see text for overlapping mechanics." }) },
      { id: "laser", name: "Laser Shower", tell: "Omega casts Laser Shower.", categories: ["raidwide"], severity: 'high', summary: true, action: "Mitigate and heal the raidwide damage. The shield-check cast wipes if not stopped; the survivor repeats this after one form falls.", diagram: raidwide({ caption: "Laser Shower: heal raidwide damage", alt: "Laser Shower: Mitigate and heal the raidwide damage. The shield-check cast wipes if not stopped; the survivor repeats this after one form falls.", note: "Schematic positions and distances; see text for overlapping mechanics." }) },
      { id: 'cosmo', name: 'Cosmo Memory', tell: 'The forms regroup and cast together.', categories: ['raidwide'], severity: 'high', summary: true, action: 'Mitigate and heal the heavy raidwide damage.', diagram: raidwide({ caption: 'Cosmo Memory: heavy raidwide damage', alt: 'Cosmo Memory deals heavy raidwide damage. Mitigate and heal the party.' }) },
      { id: "shield", name: "Optimized Passage of Arms", tell: "Omega-M protects Omega-F while she channels a long Laser Shower.", categories: ["enrage"], severity: 'high', summary: true, action: "Defeat Omega-M first to remove the protection, then defeat Omega-F before the cast completes.", diagram: addsAppear({ bossAt: null, adds: [{id:'m',pos:[-15,0],label:'M'},{id:'f',pos:[15,0],label:'F'}], captions: ["Optimized Passage of Arms: Omega-M protects Omega-F while she channels a long Laser Shower.", "Defeat M, then defeat F before the cast"], alt: "Optimized Passage of Arms: Defeat Omega-M first to remove the protection, then defeat Omega-F before the cast completes.", note: "Schematic positions and distances; see text for overlapping mechanics." }) },
      { id: 'firewall', roles: { tank: 'Pick up the form you can damage; separate the bosses when Resonance appears.' }, name: 'Firewall / Resonance', tell: 'Both forms reappear and players receive a Packet Filter.', categories: ['debuff', 'adds'], severity: 'high', summary: true, action: 'Attack the form your filter allows: Filter F attacks M, Filter M attacks F. Tanks separate the forms when Resonance appears.', diagram: firewall },
      { id: "meteor", name: "Optimized Meteor", tell: "Both tanks receive proximity markers in the combined phase.", categories: ["proximity"], severity: 'high', summary: true, action: "Keep the impacts away from the party; everyone else moves away from both markers.", diagram: meteor },
      { id: "dance", name: "Optimized Blade Dance", tell: "Both forms execute a powerful attack on their targets.", categories: ["tankbuster"], severity: 'high', summary: true, action: "Tanks mitigate the tankbuster and healers restore them.", diagram: tankbuster({ caption: "Optimized Blade Dance: mitigate the tank hit", alt: "Optimized Blade Dance: Tanks mitigate the tankbuster and healers restore them.", note: "Schematic positions and distances; see text for overlapping mechanics." }) },
    ],
    phases: [{ id: "solo", name: "Single forms", order: 'variable', sequence: [{ mechanic: "solar" }, { mechanic: "alpha" }, { mechanic: 'beyond' }, { mechanic: "blade" }, { mechanic: 'simulation' }, { mechanic: "fire" }, { mechanic: "laser" }] }, { id: "split", name: "Shield check", order: 'variable', sequence: [{ mechanic: "shield" }] }, { id: "duo", name: "Combined forms", order: 'variable', sequence: [{ mechanic: 'firewall' }, { mechanic: 'cosmo' }, { mechanic: "meteor" }, { mechanic: "dance" }] }],
  }],
  sources: alphascapeV4Moveset.sources,
  validation: { status: 'approved', reviewedBy: 'Ranniery', aiAssisted: true, patchVerified: null, researchedOn: '2026-12-06', notes: 'Pre-card independent audit completed. Summary and Detailed remain partial; consult the inventory for uncovered mechanics and unresolved source questions. No in-game verification.' },
};
