import {
  FULL_PARTY, players, ring,
} from '../../diagram/templates';
import type { ArenaDef, BossEntity, DiagramDef, Effect, Entity, Vec } from '../../diagram/types';
import { windurstTheThirdWalkMoveset as inventory } from '../movesets/windurst-the-third-walk';
import type { Guide } from '../types';
import { withVisuals } from './shared';

const ALLIANCE_NOTE = 'One 8-player party of the 24-player alliance shown';
const circle: ArenaDef = { shape: 'circle' };
const deadlyCircle: ArenaDef = { shape: 'circle', edge: 'deadly' };
const deadlySquare: ArenaDef = { shape: 'square', edge: 'deadly' };

const boss = (pos: Vec | Vec[] = [0, 0], facing?: number | number[], size?: number): BossEntity => ({
  kind: 'boss',
  id: 'boss',
  pos,
  facing,
  ...(size ? { size } : {}),
});

const add = (id: string, label: string, pos: Vec | Vec[], steps?: [number, number], size = 3.2): Entity => ({
  kind: 'add',
  id,
  pos,
  label,
  steps,
  size,
});

function scene(opts: {
  captions: string[];
  alt: string;
  frames: Vec[][];
  effects: Effect[];
  entities?: Entity[];
  arena?: ArenaDef;
  keyStep?: number;
}): DiagramDef {
  return {
    arena: opts.arena ?? deadlyCircle,
    steps: opts.captions.map((caption, i) => ({ caption, duration: i === 0 ? 1900 : 2400 })),
    entities: [
      ...(opts.entities ?? [boss()]),
      ...players(
        FULL_PARTY,
        Object.fromEntries(FULL_PARTY.map(({ id }, i) => [id, opts.frames.map((frame) => frame[i]!)])),
      ),
    ],
    effects: opts.effects,
    alt: opts.alt,
    keyStep: opts.keyStep ?? opts.captions.length - 1,
    note: ALLIANCE_NOTE,
  };
}

const guide: Guide = {
  dutyId: inventory.dutyId,
  difficulty: 'normal',
  sources: inventory.sources,
  validation: {
    status: 'approved', reviewedBy: 'Ranniery',
    aiAssisted: true,
    patchVerified: null,
    researchedOn: inventory.researchedOn,
    notes:
      "Partial Summary draft for Normal Windurst: The Third Walk (released Patch 7.5, added to Alliance Raids roulette in Patch 7.56), authored from Console Games Wiki (oldid 1588596), Gamer Escape, Icy Veins, and Lodestone Patch 7.5/7.56 notes after Astri's independent pre-card audit. No in-game observation, video review, or Cactbot/combat-log verification. Lower-priority casts, Waves 1–3 of Al Zahbi, and Detailed phase timelines remain uncovered in src/content/movesets/windurst-the-third-walk.ts.",
  },
  encounters: [
    {
      id: 'shantotto-the-demon',
      name: 'Shantotto the Demon',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Open-edged arena (falling off kills). Use raised Superior Stone II walls to stop Aero Dynamics knockbacks before dodging Groundbreaking Quake, memorize Diagrammatic Doorway ley lines for Circumscribed Fire + Localized Blizzard, separate Meteoric Rhyme AoEs, and stack all three alliance tanks on Vidohunir.',
      mechanics: [
        {
          id: 'superior-stone-and-aero',
          name: 'Superior Stone II, Aero Dynamics & Groundbreaking Quake',
          tell: 'Superior Stone II raises north and south wall sections; later paired with Aero Dynamics ("You sense a powerful gale approaches...") applying 10s Westerly/Easterly Winds directional knockback.',
          categories: ['knockback', 'arena', 'line'],
          severity: 'lethal',
          summary: true,
          action:
            "Position so your Westerly or Easterly Winds arrow knocks you into a raised stone wall (or use Arm's Length / Surecast), then step into the widest gap among the four colliding sections for Groundbreaking Quake.",
          consequence:
            'Aero Dynamics knockback exceeds the arena length and throws unprotected players off the open edge to instant death; Groundbreaking Quake deals damage and inflicts temporary Stun.',
          details: [
            'The first Superior Stone II occurs without Aero Dynamics: wait for the raised north and south walls to collide inward and stand in the widest middle gap.',
            'On repeat casts, the 10-second Westerly/Easterly Winds knockback resolves right before Groundbreaking Quake.',
          ],
          uncertain: 'Exact arena edge shape and colliding stone section widths are schematic.',
        },
        {
          id: 'diagrammatic-doorway',
          name: 'Diagrammatic Doorway, Circumscribed Fire & Localized Blizzard',
          tell: 'Spawns a 3x4 ley line grid and tethers 3 (later 5) tiles in sequence; tethers vanish before Shantotto teleports along them.',
          categories: ['donut', 'aoe', 'spread'],
          severity: 'high',
          summary: true,
          action:
            'Memorize the tethered ley line order, stay inside Shantotto’s hitbox at each late-telegraphed Circumscribed Fire donut hop, then run out immediately for Localized Blizzard while spreading Thunder and Error.',
          consequence:
            'Getting caught outside a donut, inside Localized Blizzard, or overlapping Thunder and Error spreads causes heavy magical damage.',
          details: [
            'The first Diagrammatic Doorway tethers 3 ley lines; the second and looped casts tether 5 ley lines.',
            'Dodging the entire second sequence without any alliance member getting hit triggers a unique boss dialogue line.',
          ],
        },
        {
          id: 'meteoric-rhyme',
          name: 'Meteoric Rhyme (Large & Stardust Specimen)',
          tell: 'Floor circles/fire rays spawn alongside proximity markers (Large Specimen) and a stack marker on one healer (Stardust Specimen).',
          categories: ['proximity', 'stack', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Move away from Large Specimen proximity markers and floor AoEs, then stack on the marked healer for Stardust Specimen.',
          consequence: 'Standing near Large Specimen or failing to share Stardust Specimen causes heavy magical damage.',
          roles: {
            healer: 'Move to a safe spot away from Large Specimen so the party can stack cleanly for Stardust Specimen.',
          },
          details: [
            'Other parties resolve their own positioning around the same shared arena hazards; keep the stack clear of floor AoEs.',
          ],
        },
        {
          id: 'vidohunir',
          name: 'Vidohunir',
          tell: 'A tankbuster stack marker appears on one random tank.',
          categories: ['tankbuster', 'stack'],
          severity: 'high',
          summary: true,
          action:
            'All three alliance tanks stack together on the marked tank to split Vidohunir; everyone else stays out of the tank stack.',
          consequence: 'Unshared hits deal extreme tankbuster damage; non-tanks inside the stack take fatal splash damage.',
          roles: {
            tank: 'Stack with the other two alliance tanks on the Vidohunir marker and mitigate.',
            healer: 'Heal all three alliance tanks immediately after the shared hit.',
            dps: 'Stay clear of the tank stack.',
          },
        },
      ],
    },
    {
      id: 'al-zahbi',
      name: 'Al Zahbi (Transit)',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Four-wave Besieged defense gauntlet ending with miniboss Medusa Swarmsinger. Waves 1–3 group standard packs while dodging telegraphed circles, lines, Tourbillion, and Leaping Cleave; Wave 4 introduces Dance to Dust exaflares, Shadow Slash cleaves, and Petrifaction.',
      mechanics: [
        {
          id: 'dance-to-dust-and-shadow-slash',
          name: 'Dance to Dust & Left / Right Shadow Slash',
          tell: 'Medusa spawns four cardinal exaflares then four intercardinal exaflares; Left/Right Shadow Slash casts a late-telegraphed half-room cleave.',
          categories: ['aoe', 'cleave', 'arena'],
          severity: 'high',
          summary: true,
          action:
            'Start on an intercardinal clear of cardinal exaflares, step into a cleared cardinal lane for the intercardinal set, and move opposite Left/Right Shadow Slash while staying out of the perimeter AoE.',
          consequence: 'Exaflares, late half-room cleaves, and the perimeter AoE deal heavy avoidable damage.',
          details: [
            'Left Shadow Slash cleaves Medusa’s left half; Right Shadow Slash cleaves her right half.',
          ],
        },
        {
          id: 'petrifaction',
          name: 'Petrifaction',
          tell: 'Gaze marker on Medusa Swarmsinger paired with two sets of crisscrossing line AoE telegraphs.',
          categories: ['gaze', 'line', 'cleanse'],
          severity: 'high',
          summary: true,
          action:
            'Stand in a safe pocket clear of both crisscrossing line sets and look away from Medusa Swarmsinger as the gaze resolves.',
          consequence: 'Looking at Medusa inflicts an 8-second cleansable Petrification.',
          roles: {
            healer: 'Esuna any party member afflicted by the 8-second Petrification.',
          },
        },
      ],
    },
    {
      id: 'alexander-resurrected',
      name: 'Alexander Resurrected',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Banishga IV makes the arena perimeter dangerous. Track Divine Arrow’s rotating cleave with concentric donuts, read Impartial Ruling’s faster-filling side gauge, memorize Radiant Sacrament’s 5x5 crosshair order, and burn unshielded Gordius Systems before Perfect Defense wipes the alliance.',
      mechanics: [
        {
          id: 'perfect-defense',
          name: 'Sacred Assembly, Perfect Defense & Divine Judgment',
          tell: 'Four Gordius System adds spawn near the corners; two gain a glowing Karmic Shielding barrier while Aetherial Conduit Reserves fills toward 100.',
          categories: ['adds', 'enrage', 'aoe', 'donut'],
          severity: 'lethal',
          summary: true,
          action:
            'Destroy the two unshielded Gordius Systems first, then finish the remaining two before Aetherial Conduit Reserves reaches 100 while dodging Shock (out), Circuit Shock (in), and player circles.',
          consequence:
            'Attacking a Karmic Shielding add triggers heavy counterattack damage; if the gauge reaches 100, Divine Judgment wipes the alliance.',
          roles: {
            tank: 'Hold adds steady and mitigate while alliances split focus onto unshielded adds.',
            healer: 'Heal raid and add-phase damage while avoiding Shock/Circuit Shock.',
            dps: 'Never tunnel a barriered add; burn the two unshielded Gordius Systems first, then switch.',
          },
          details: [
            'Other alliances split across the four corner adds; each add alternates Shock (point-blank) and Circuit Shock (donut).',
          ],
        },
        {
          id: 'divine-arrow',
          name: 'Divine Arrow',
          tell: 'A blue targeting reticle spins around Alexander; when it stops, a persistent 90° cleave fires and rotates in the spin direction alongside two concentric donuts and a final point-blank.',
          categories: ['cone', 'donut', 'spread'],
          severity: 'high',
          summary: true,
          action:
            'Stand outside the locked 90° cleave and rotate with it while dodging the outer then inner donut and final point-blank, then spread Banishga IV markers away from ground circles.',
          consequence: 'Heavy damage from the rotating cleave, concentric rings, or overlapping Banishga IV spreads.',
          details: [
            'Later Divine Arrow casts pair with crisscrossing line AoEs and Banishga IV spreads instead of the standard ending.',
          ],
        },
        {
          id: 'impartial-ruling',
          name: 'Impartial Ruling',
          tell: 'Two gauges appear on Alexander’s left and right sides and fill at different speeds.',
          categories: ['cleave'],
          severity: 'high',
          summary: true,
          action:
            'Dodge to the slower-filling side first for the untelegraphed first half-room cleave, then cross immediately into the cleared side before the second gauge finishes.',
          consequence: 'Both half-room cleaves are untelegraphed and deal heavy damage.',
        },
        {
          id: 'radiant-sacrament',
          name: 'Radiant Sacrament',
          tell: 'Floor transforms into a 5x5 grid of blue tiles while orange crosshairs trace across them in sequence.',
          categories: ['arena', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Watch the orange crosshair order across the 5x5 grid and step onto tiles immediately after they detonate.',
          consequence: 'Standing on an active tile deals heavy avoidable damage.',
          uncertain: 'Exact 5x5 crosshair path patterns vary; a representative row-swap sequence is illustrated.',
        },
      ],
    },
    {
      id: 'garden-of-ruhmet',
      name: "Garden of Ru'Hmet (Transit)",
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        "Miniboss Aw'aern and four Aw'zdei adds open with four consecutive Glacier Splitter + Optic Induration cone patterns, followed by Auroral Wind spreads and Static Filament circles before grouping up.",
      mechanics: [
        {
          id: 'glacier-splitter',
          name: 'Glacier Splitter & Optic Induration',
          tell: "Aw'aern telegraphs five frontal cones (Glacier Splitter) while each of the four Aw'zdei adds aims a frontal cone (Optic Induration) four times in a row.",
          categories: ['cone', 'adds'],
          severity: 'high',
          summary: true,
          action:
            "Stand behind Aw'aern (or in a narrow safe gap between Glacier Splitter cones) clear of all four Aw'zdei Optic Induration cones across all four patterns.",
          consequence: 'Overlapping cones deal heavy avoidable damage.',
          roles: {
            tank: "Group Aw'aern and the Aw'zdei adds together once Auroral Wind and Static Filament resolve.",
          },
        },
        {
          id: 'auroral-wind',
          name: 'Auroral Wind & Static Filament',
          tell: "Aw'aern places large spread markers on multiple players while the Aw'zdei adds spawn Static Filament circle telegraphs.",
          categories: ['spread', 'aoe', 'adds'],
          severity: 'moderate',
          summary: true,
          action: 'Fan out with Auroral Wind spread markers while staying clear of Static Filament circle AoEs.',
          consequence: 'Overlapping spread markers or standing in Static Filament deals avoidable magical damage.',
          uncertain:
            'Console Games Wiki describes Static Filament as spawning three circle AoE telegraphs, whereas Gamer Escape describes tracking/traveling circle AoEs.',
        },
      ],
    },
    {
      id: 'promathia',
      name: 'Promathia',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Avoid Empty Salvation green puddles (Heavy) while tracing Fleeting Eternity orb paths, read orange-in/green-out collapsing rings, soak Infernal Deliverance stack towers then dodge out, and split across three square platforms during False Genesis to burn Memory Receptacles before Burgeoning Arrogance wipes the raid.',
      mechanics: [
        {
          id: 'false-genesis',
          name: 'False Genesis, Memory Receptacles & Deadly Rebirth',
          tell: 'Promathia leaves only three square platforms safe; each spawns a Memory Receptacle orb, corner barriers, and Burgeoning Arrogance filling toward 100.',
          categories: ['adds', 'knockback', 'arena', 'enrage'],
          severity: 'lethal',
          summary: true,
          action:
            'Split across the three square platforms, align Empty Seed center knockbacks into a corner barrier (or use knockback immunity), dodge platform add AoEs, and destroy all three Memory Receptacles before Burgeoning Arrogance hits 100.',
          consequence:
            'Falling off a platform kills instantly; failing the DPS check before Burgeoning Arrogance hits 100 triggers a Deadly Rebirth wipe.',
          roles: {
            tank: 'Hold your platform’s Memory Receptacle and position between the orb and a corner barrier for Empty Seed.',
            healer: 'Heal through add damage and the post-adds Deadly Rebirth knockback and 8-second Stun.',
            dps: 'Burn your platform’s Memory Receptacle fast, then take a teleporter (3s System Lock cooldown) to help any unfinished platform.',
          },
          details: [
            'Each platform spawns one untargetable add type: Empty Thinker (rotating 4-hit Winds of Promyvion line), Empty Weeper (Auroral Drape leaving one quadrant safe), or Empty Wanderer (two sets of Empty Beleaguer circles).',
            'Other alliances handle their own square platforms until teleporters open after each orb dies.',
          ],
          uncertain: 'Whether platforms enforce fixed alliance splits or allow free grouping is unverified.',
        },
        {
          id: 'empty-salvation-and-fleeting-eternity',
          name: 'Empty Salvation & Fleeting Eternity',
          tell: 'Empty Salvation spawns six green puddles in a hexagon; Fleeting Eternity sends purple orbs from center down paths toward end puddles.',
          categories: ['puddle', 'aoe', 'debuff'],
          severity: 'high',
          summary: true,
          action:
            'Stay out of the green puddles (they inflict Heavy), trace the purple orbs, and dodge away from shorter-path puddles first before moving into cleared ground.',
          consequence: 'Standing in puddles applies Heavy; Fleeting Eternity Explosion hits a massive point-blank area.',
          details: [
            'Later Fleeting Eternity casts send four orbs along unequal paths (shorter paths explode first, longer paths second), followed by two final orbs.',
          ],
        },
        {
          id: 'wheel-and-bastion',
          name: 'Wheel of Impregnability, Bastion of Twilight & Pestilent Penance',
          tell: 'Orange ring with inward rays collapses inward (Wheel), or green ring with outward rays collapses inward while Promathia repositions for a 180° frontal cleave (Bastion + Pestilent Penance).',
          categories: ['aoe', 'donut', 'cleave', 'line'],
          severity: 'high',
          summary: true,
          action:
            'Move outside the inner orange ring for Wheel of Impregnability; stand inside the inner green ring and behind Promathia for Bastion of Twilight + Pestilent Penance.',
          consequence: 'Misreading the ring explodes the wrong zone or clips you with the 180° frontal cleave.',
          details: [
            'Post-adds Bastion of Twilight + Pestilent Penance adds untargetable Link of Promathia lines firing alternating front and back immediately after the boss hit; later Bastion pairs with Malevolent Blessing cones and half-cleave.',
          ],
        },
        {
          id: 'infernal-deliverance',
          name: 'Infernal Deliverance',
          tell: 'Three stack-marker towers appear on every other Empty Salvation green puddle.',
          categories: ['tower', 'stack', 'puddle', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Gather on one of the three puddle towers to share the soak, then move out immediately before the soaked puddles expand into point-blank AoEs.',
          consequence: 'Standing in the puddle applies Heavy, making it harder to escape the expanded point-blank AoE.',
          details: [
            'Each alliance typically takes one of the three alternating puddle towers.',
          ],
        },
      ],
    },
    {
      id: 'shinryu-paradox-and-hollow-king',
      name: 'Shinryu Paradox & Hollow King',
      coverage: { summary: 'partial', detailed: 'none' },
      overview:
        'Phase 1 (Shinryu Paradox) uses an upper/lower two-tier arena for Cosmic Breath/Tail and Cloak-matched Twilight Nebula before an unskippable transformation cutscene into Hollow King on a single platform with Celestial Trail towers, Left/Right Swordscross, Twin Blaze, and Cataclysmic Blade.',
      mechanics: [
        {
          id: 'cloak-and-twilight-nebula',
          name: 'Phase 1: Cloak of Twilight & Twilight Nebula',
          tell: 'Two-level arena (drop hole down, teleporter pad up); Cloak of Twilight applies Cloak of Waning Light or Cloak of Waxing Dark before "Aether running through the floor threatens to explode!"',
          categories: ['arena', 'debuff', 'aoe'],
          severity: 'high',
          summary: true,
          action:
            'Drop down the hole for Cosmic Breath, teleport up for Cosmic Tail, and stand on the platform level whose light/dark glow matches your actual Cloak debuff/aura color for Twilight Nebula.',
          consequence: 'Standing on the mismatched level during Twilight Nebula or the wrong level during Breath/Tail deals heavy damage.',
          details: [
            'Read your own Cloak of Waning Light / Cloak of Waxing Dark debuff or character aura color directly; Console Games Wiki reports uniform assignments per alliance, though other alliances may receive the opposite color.',
          ],
        },
        {
          id: 'cataclysmic-vortex',
          name: 'Cataclysmic Vortex & Cataclysmic Blade',
          tell: 'Each player gets a timed overhead marker (Play, Pause, Gaze, or Gaze+?); Phase 2 Cataclysmic Blade adds two northern blue conal AoEs.',
          categories: ['debuff', 'gaze', 'cone'],
          severity: 'high',
          summary: true,
          action:
            'Move out of the two north cones (Phase 2), then obey your overhead marker on expiration: Play = keep moving, Pause = stop moving and attacking, Gaze = look away, Gaze+? = look at the boss.',
          consequence: 'Failing your personal marker drops your HP to 1.',
          roles: {
            healer: 'Be ready to top off anyone reduced to 1 HP by a failed marker.',
          },
        },
        {
          id: 'celestial-trail',
          name: 'Phase 2: Celestial Trail',
          tell: 'After the transformation cutscene onto a flat single platform, eight northern towers appear (red circle empty, blue triangle occupied), followed immediately by a second set of eight.',
          categories: ['tower', 'debuff'],
          severity: 'high',
          summary: true,
          action:
            'Soak one of the eight northern towers in wave 1 if unassigned; players hit receive Clashing and 20s HP Recovery Down, so un-debuffed players must soak wave 2.',
          consequence: 'Tower soakers take heavy damage and a slight knockback; double-soaking under HP Recovery Down or leaving towers empty risks deaths.',
          details: [
            'Coordinate loosely across all three alliances (24 players for 8 towers per wave) so fresh players step into the second set.',
          ],
        },
        {
          id: 'swordscross-and-twin-blaze',
          name: 'Phase 2: Left / Right Swordscross & Twin Blaze',
          tell: 'Left/Right Swordscross telegraphs two wide diagonal lines; Twin Blaze shows a point-blank marker on one boss head and a donut marker on the other.',
          categories: ['line', 'aoe', 'donut'],
          severity: 'high',
          summary: true,
          action:
            'Run to the front-left corner for Left Swordscross (front-right for Right Swordscross), and stand inside Hollow King’s hitbox on the head side showing the Twin Blaze donut marker.',
          consequence: 'Standing outside the single safe corner or on the point-blank head side deals heavy avoidable damage.',
          uncertain: 'Exact Twin Blaze quarter-room boundary and diagonal line widths of Swordscross are schematic.',
        },
      ],
    },
  ],
};

const visuals: Record<string, DiagramDef> = {
  // ── Shantotto the Demon ──
  'shantotto-the-demon/superior-stone-and-aero': scene({
    arena: deadlyCircle,
    entities: [
      boss([0, 0], 0),
      add('wallN', 'N Wall', [-18, -29], [0, 1]),
      add('wallS', 'S Wall', [-18, 29], [0, 1]),
    ],
    captions: [
      'Superior Stone II: aim the displayed push into the walls',
      'Knockback stops safely against raised north/south walls',
      'Move to widest middle gap as walls collide',
    ],
    frames: [
      [[-32,-7],[-22,-7],[-12,-7],[-2,-7],[-32,7],[-22,7],[-12,7],[-2,7]],
      [[-32,-22],[-22,-22],[-12,-22],[-2,-22],[-32,22],[-22,22],[-12,22],[-2,22]],
      [[-32,-10],[-22,-10],[-12,-10],[-2,-10],[-32,10],[-22,10],[-12,10],[-2,10]],
    ],
    effects: [
      { kind: 'circle', at: [-20, -34], r: 9, tone: 'warn', steps: [0, 1] },
      { kind: 'circle', at: [-20, 34], r: 9, tone: 'warn', steps: [0, 1] },
      { kind: 'knockback', at: [0, 0], r: 16, tone: 'warn', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-18, -8], to: [-18, -23], steps: [0, 1] },
      { kind: 'arrow', from: [-18, 8], to: [-18, 23], steps: [0, 1] },
      { kind: 'line', from: [-22, -48], dir: 180, width: 32, length: 28, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [-22, 48], dir: 0, width: 32, length: 28, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [22, -48], dir: 180, width: 32, length: 42, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [22, 48], dir: 0, width: 32, length: 42, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Superior Stone II raises north and south walls so use the displayed knockback arrows to stop against a raised wall rather than going off the deadly edge. Then step into the widest middle gap before Groundbreaking Quake collides.',
  }),
  'shantotto-the-demon/diagrammatic-doorway': scene({
    arena: deadlyCircle,
    entities: [
      boss([[-9, 24], [-9, -24], [9, -24], [9, 24], [9, 24]]),
      add('l1', '1', [-9, -24]),
      add('l2', '2', [9, -24]),
      add('l3', '3', [9, 24]),
    ],
    captions: [
      'Diagrammatic Doorway: remember the three linked runes',
      'Jump 1: go inside the first Circumscribed Fire donut',
      'Jump 2: follow the next rune and stay in',
      'Jump 3: stay inside the last donut, then prepare to leave',
      'Localized Blizzard: get out and spread marked players',
    ],
    frames: [
      ring(8, 12, 22.5, [-9, 24]),
      ring(8, 12, 22.5, [-9, -24]),
      ring(8, 12, 22.5, [9, -24]),
      ring(8, 12, 22.5, [9, 24]),
      ring(8, 21, 22.5, [9, 24]),
    ],
    effects: [
      ...[-24, 0, 24].flatMap((y) => [-27, -9, 9, 27].map(
        (x): Effect => ({ kind: 'circle', at: [x, y], r: 2, tone: 'neutral' }),
      )),
      { kind: 'tether', from: 'boss', to: 'l1', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'l1', to: 'l2', tone: 'warn', steps: [0, 0] },
      { kind: 'tether', from: 'l2', to: 'l3', tone: 'warn', steps: [0, 0] },
      ...[1, 2, 3].map((step): Effect => ({
        kind: 'donut', at: 'boss', inner: 17, outer: 92, tone: 'fire', resolve: step, steps: [step, step],
      })),
      { kind: 'circle', at: 'boss', r: 17, tone: 'ice', resolve: 4, steps: [4, 4] },
      ...(['d1','d2','d3','d4'] as const).map((on): Effect => ({
        kind: 'marker', marker: 'spread', on, r: 7, resolve: 4, steps: [4, 4],
      })),
    ],
    keyStep: 4,
    alt: 'A representative 3-by-4 ley-line grid with three jumps. Follow the linked runes in order, standing close to Shantotto for each donut. After the last donut, run outside the point-blank Blizzard and keep spread markers apart.',
  }),
  'shantotto-the-demon/meteoric-rhyme': scene({
    arena: deadlyCircle,
    entities: [boss([0, -10], 180), add('meteor-w','',[-28,-20]), add('meteor-e','',[28,-20])],
    captions: [
      'Meteoric Rhyme: proximity meteors + circles + healer stack',
      'Clear Large Specimen and floor circles; stack on H1',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-4, 14], [15, 18], [6, 14], [0, 35], [-12, 27], [8, 25], [-14, 16], [-2, 25]],
    ],
    effects: [
      { kind: 'marker', marker: 'proximity', on: 'meteor-w', r: 16, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'proximity', on: 'meteor-e', r: 16, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-30, 8], r: 11, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [30, 8], r: 11, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 'h1', r: 9, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Move away from Large Specimen proximity markers and floor circle AoEs while stacking on the marked healer for Stardust Specimen.',
  }),
  'shantotto-the-demon/vidohunir': scene({
    arena: deadlyCircle,
    entities: [
      boss([0, 0], 0),
      add('bt', 'B Tank', [[-22, -16], [-11, -18]]),
      add('ct', 'C Tank', [[22, -16], [11, -18]]),
    ],
    captions: [
      'Vidohunir: tankbuster stack on one tank',
      'All three alliance tanks stack north; party stays south',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[0, -16], [22, 12], [26, 26], [12, 22], [0, 26], [-12, 22], [-26, 26], [-22, 14]],
    ],
    effects: [
      { kind: 'marker', marker: 'tankbuster', on: 't1', resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'stack', on: 't1', r: 12, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'All three alliance tanks (shown tank T1 plus neutral Alliance B and C tanks) stack on the Vidohunir marker to split damage while everyone else stays clear.',
  }),

  // ── Al Zahbi ──
  'al-zahbi/dance-to-dust-and-shadow-slash': scene({
    arena: deadlyCircle,
    entities: [boss([0, 0], 0)],
    captions: [
      'Dance to Dust: wait on intercardinals as cardinals telegraph',
      'Cardinal exaflares hit; intercardinals + Shadow Slash telegraph',
      'Step into cleared east cardinal lanes clear of Left Shadow Slash',
    ],
    frames: [
      [[-22, -22], [24, -18], [22, 22], [-22, 22], [-14, -14], [14, -14], [14, 14], [-14, 14]],
      [[-22, -22], [24, -18], [22, 22], [-22, 22], [-14, -14], [14, -14], [14, 14], [-14, 14]],
      [[8, -28], [22, -34], [34, -8], [22, 34], [34, 6], [22, -4], [22, 8], [8, 28]],
    ],
    effects: [
      { kind: 'line', from: [0, 0], dir: 0, width: 10, length: 46, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, 0], dir: 90, width: 10, length: 46, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, 0], dir: 180, width: 10, length: 46, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, 0], dir: 270, width: 10, length: 46, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [0, 0], dir: 45, width: 10, length: 46, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [0, 0], dir: 135, width: 10, length: 46, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [0, 0], dir: 225, width: 10, length: 46, resolve: 2, steps: [1, 2] },
      { kind: 'line', from: [0, 0], dir: 315, width: 10, length: 46, resolve: 2, steps: [1, 2] },
      { kind: 'half', at: [0, 0], dir: 270, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Dodge Medusa Swarmsinger’s cardinal then intercardinal Dance to Dust exaflares by stepping into cleared cardinal lanes, and move to the side opposite Left or Right Shadow Slash.',
  }),
  'al-zahbi/petrifaction': scene({
    arena: deadlyCircle,
    entities: [boss([0, 0], 0)],
    captions: [
      'Petrifaction: gaze paired with crisscrossing lines',
      'Stand in safe pockets and look away from Medusa',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[0, -36], [11, -35], [36, 6], [0, 36], [-36, 6], [-11, -35], [36, -5], [-36, -5]],
    ],
    effects: [
      { kind: 'marker', marker: 'gaze', on: 'boss', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-24, -46], dir: 180, width: 9, length: 92, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [24, -46], dir: 180, width: 9, length: 92, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-46, -20], dir: 90, width: 9, length: 92, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-46, 20], dir: 90, width: 9, length: 92, resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [0, -36], to: [0, -45], steps: [1, 1] },
      { kind: 'arrow', from: [-36, -5], to: [-45, -5], steps: [1, 1] },
      { kind: 'arrow', from: [36, -5], to: [45, -5], steps: [1, 1] },
      { kind: 'arrow', from: [0, 36], to: [0, 45], steps: [1, 1] },
    ],
    keyStep: 1,
    alt: 'Move into a safe pocket clear of the crisscrossing line AoEs and face away from Medusa Swarmsinger to avoid 8-second cleansable Petrification.',
  }),

  // ── Alexander Resurrected ──
  'alexander-resurrected/perfect-defense': scene({
    arena: deadlyCircle,
    entities: [
      boss([0, 0], 0, 5),
      add('g1', 'Open 1', [-22, -20]),
      add('g2', 'Open 2', [22, -20]),
      add('g3', 'Shielded', [-22, 20]),
      add('g4', 'Shielded', [22, 20]),
    ],
    captions: [
      'Perfect Defense: two Gordius Systems have Karmic barriers',
      'Burn unshielded adds first; dodge Shock (out) and Circuit (in)',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-22, -4], [22, -11], [31, -22], [22, -31], [13, -22], [-36, -24], [-34, -11], [-16, -34]],
    ],
    effects: [
      { kind: 'circle', at: 'g3', r: 9, tone: 'warn', steps: [0, 1] },
      { kind: 'circle', at: 'g4', r: 9, tone: 'warn', steps: [0, 1] },
      { kind: 'circle', at: 'g1', r: 13, resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'g2', inner: 13, outer: 24, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, 12], r: 8, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, -10], r: 8, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Four Gordius Systems spawn near the corners with two shielded by Karmic Shielding. Destroy the two unshielded adds first while dodging Shock point-blanks, Circuit Shock donuts, and baited circles before Aetherial Conduit Reserves hits 100.',
  }),
  'alexander-resurrected/divine-arrow': scene({
    arena: deadlyCircle,
    entities: [boss([0, 0], [0, 90, 180]), add('crosshair','',[0,-16],[0,0])],
    captions: [
      'Divine Arrow locks north; stand south inside outer donut',
      'Rotate clockwise out of east cleave inside inner ring',
      'Move out for point-blank and spread Banishga IV',
    ],
    frames: [
      [[-14, -12], [-23, -4], [-12, 0], [-22, 10], [-11, 13], [-12, 23], [0, 22], [0, 12]],
      [[-14, -12], [-23, -4], [-12, 0], [-22, 10], [-11, 13], [-12, 23], [0, 22], [0, 12]],
      [[0, -34], [-28, -24], [28, -24], [-34, 2], [-26, 26], [0, 34], [26, 26], [34, 2]],
    ],
    effects: [
      { kind: 'marker', marker: 'target', on: 'crosshair', steps: [0, 0] },
      { kind: 'cone', at: 'boss', dir: 0, angle: 90, r: 48, resolve: 1, steps: [0, 0] },
      { kind: 'cone', at: 'boss', dir: 90, angle: 90, r: 48, resolve: 1, steps: [1, 1] },
      { kind: 'donut', at: 'boss', inner: 28, outer: 48, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: 'boss', r: 16, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'd1', r: 8, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'd2', r: 8, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'd3', r: 8, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 8, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
    alt: 'Follow Divine Arrow’s rotating 90-degree cleave while dodging the concentric donut AoEs and final point-blank, then spread out for Banishga IV.',
  }),
  'alexander-resurrected/impartial-ruling': scene({
    arena: deadlyCircle,
    entities: [
      boss([0, 0], 0),
      add('gl', 'Fast Gauge', [-24, -36], [0, 1]),
      add('gr', 'Slow Gauge', [24, -36], [0, 2]),
    ],
    captions: [
      'Impartial Ruling: left gauge fills faster than right',
      'First untelegraphed cleave hits left; stay right',
      'Cross to cleared left side before second cleave hits right',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[13, -24], [26, -4], [26, 24], [27, 10], [14, 18], [24, -18], [14, 4], [13, -10]],
      [[-27, 10], [-24, -18], [-14, 18], [-26, -4], [-14, 4], [-13, -24], [-13, -10], [-26, 24]],
    ],
    effects: [
      { kind: 'half', at: [0, 0], dir: 270, tone: 'warn', steps: [0, 0] },
      { kind: 'half', at: [0, 0], dir: 270, resolve: 1, steps: [1, 1] },
      { kind: 'half', at: [0, 0], dir: 90, resolve: 2, steps: [1, 2] },
      { kind: 'arrow', from: [12, 0], to: [-12, 0], steps: [2, 2] },
    ],
    keyStep: 2,
    alt: 'Impartial Ruling fills gauges on Alexander’s left and right sides; the faster-filling side is cleaved first without a ground telegraph, then cross into that cleared side before the opposite side is cleaved.',
  }),
  'alexander-resurrected/radiant-sacrament': scene({
    arena: deadlySquare,
    entities: [boss([0, -34], 180), add('cross-a','',[0,30],[0,0]), add('cross-b','',[0,10],[1,1])],
    captions: [
      'Radiant Sacrament: track crosshairs across 5x5 grid',
      'Wait on upcoming row as first tiles detonate',
      'Step onto cleared tiles as next wave detonates',
    ],
    frames: [
      [
        [-38, 6], [-26, 14], [-14, 6], [-2, 14],
        [10, 6], [22, 14], [34, 6], [40, 14],
      ],
      [
        [-38, 6], [-26, 14], [-14, 6], [-2, 14],
        [10, 6], [22, 14], [34, 6], [40, 14],
      ],
      [
        [-38, 26], [-26, 34], [-14, 26], [-2, 34],
        [10, 26], [22, 34], [34, 26], [40, 34],
      ],
    ],
    effects: [
      { kind: 'line', from: [-50, 30], dir: 90, width: 20, length: 100, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-50, 10], dir: 90, width: 20, length: 100, resolve: 2, steps: [1, 2] },
      { kind: 'marker', marker: 'target', on: 'cross-a', steps: [0, 0] },
      { kind: 'marker', marker: 'target', on: 'cross-b', steps: [1, 1] },
      { kind: 'arrow', from: [0, 16], to: [0, 28], steps: [2, 2] },
    ],
    keyStep: 2,
    alt: 'Orange crosshairs trace detonation order across a 5x5 blue tile grid during Radiant Sacrament; wait beside an upcoming detonation and step into recently cleared tiles.',
  }),

  // ── Garden of Ru'Hmet ──
  'garden-of-ruhmet/glacier-splitter': scene({
    arena: circle,
    entities: [
      boss([0, 0], 180),
      add('z1', "Aw'zdei 1", [-34, -18]),
      add('z2', "Aw'zdei 2", [34, -18]),
      add('z3', "Aw'zdei 3", [-34, 18]),
      add('z4', "Aw'zdei 4", [34, 18]),
    ],
    captions: [
      "Glacier Splitter (5 cones) + 4 Aw'zdei Optic Induration",
      "Stand behind Aw'aern clear of all four add cones",
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-8, -36], [20, -23], [8, -23], [16, -34], [4, -36], [-4, -23], [-16, -23], [-20, -34]],
    ],
    effects: [
      { kind: 'cone', at: 'boss', dir: 120, angle: 18, r: 44, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 150, angle: 18, r: 44, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 180, angle: 18, r: 44, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 210, angle: 18, r: 44, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'boss', dir: 240, angle: 18, r: 44, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'z1', dir: 135, angle: 30, r: 32, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'z2', dir: 225, angle: 30, r: 32, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'z3', dir: 45, angle: 30, r: 32, resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: 'z4', dir: 315, angle: 30, r: 32, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: "Aw'aern fires five frontal Glacier Splitter cones while four Aw'zdei adds fire Optic Induration cones four times in succession. Stand behind Aw'aern or in safe gaps clear of the add cones.",
  }),
  'garden-of-ruhmet/auroral-wind': scene({
    arena: circle,
    entities: [
      boss([0, 0], 0),
      add('z1', "Aw'zdei 1", [-24, -24]),
      add('z2', "Aw'zdei 2", [24, -24]),
      add('z3', "Aw'zdei 3", [-24, 24]),
      add('z4', "Aw'zdei 4", [24, 24]),
    ],
    captions: [
      'Auroral Wind spreads + Static Filament circles appear',
      'Spread markers apart while avoiding Static Filament circles',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-18, -36], [-36, -10], [18, -36], [36, -10], [18, 36], [36, 12], [-18, 36], [-36, 12]],
    ],
    effects: [
      { kind: 'circle', at: [-14, 10], r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [14, 10], r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, -18], r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'd1', r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'd2', r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'd3', r: 9, resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'spread', on: 'd4', r: 9, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: "Fan out Auroral Wind spread markers while keeping clear of the Aw'zdei adds' Static Filament circle AoEs.",
  }),

  // ── Promathia ──
  'promathia/false-genesis': scene({
    arena: deadlySquare,
    entities: [
      add('orbA', 'Orb A', [-25, -25]),
      add('orbB', 'Orb B', [0, 26]),
      add('orbC', 'Orb C', [25, -25]),
      add('ab', 'Alli B', [0, 36]),
      add('ac', 'Alli C', [25, -13]),
      add('thinker', 'Thinker', [-42, -25]),
    ],
    captions: [
      'False Genesis: split onto 3 platforms; watch corner barriers',
      'Aim Empty Seed into corner barriers clear of add AoEs',
    ],
    frames: [
      [[-37, -37], [-25, -37], [-13, -37], [-37, -25], [-13, -25], [-37, -13], [-25, -13], [-13, -13]],
      [[-40, -40], [-29, -40], [-11, -40], [-20, -18], [-20, -32], [-40, -10], [-29, -10], [-11, -10]],
    ],
    effects: [
      { kind: 'line', from: [-25, -44], dir: 180, width: 38, length: 38, tone: 'safe', steps: [0, 1] },
      { kind: 'line', from: [0, 10], dir: 180, width: 32, length: 32, tone: 'safe', steps: [0, 1] },
      { kind: 'line', from: [25, -44], dir: 180, width: 38, length: 38, tone: 'safe', steps: [0, 1] },
      { kind: 'knockback', at: 'orbA', r: 10, tone: 'warn', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-44, -25], dir: 90, width: 6, length: 38, resolve: 1, steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Split onto three square platforms for False Genesis, angle Empty Seed knockbacks into corner barriers while dodging platform add AoEs (such as Empty Thinker rotating lines), and destroy all three Memory Receptacles before Burgeoning Arrogance hits 100.',
  }),
  'promathia/empty-salvation-and-fleeting-eternity': scene({
    arena: circle,
    entities: [boss([0, 0], 0)],
    captions: [
      'Fleeting Eternity: trace purple orbs to end puddles',
      'Avoid north-east/west Explosions and Heavy puddles',
      'Move into cleared north half before south puddles explode',
    ],
    frames: [
      [
        [-10, 10], [10, 10], [-10, 21], [10, 21],
        [-35, 24], [35, 24], [-10, 35], [10, 35],
      ],
      [
        [-10, 10], [10, 10], [-10, 21], [10, 21],
        [-35, 24], [35, 24], [-10, 35], [10, 35],
      ],
      [
        [-10, -35], [10, -35], [-10, -24], [10, -24],
        [-35, -21], [35, -21], [-10, -10], [10, -10],
      ],
    ],
    effects: [
      { kind: 'puddle', at: [0, -26], r: 6, tone: 'poison', steps: [0, 2] },
      { kind: 'puddle', at: [22.5, -13], r: 6, tone: 'poison', steps: [0, 2] },
      { kind: 'puddle', at: [22.5, 13], r: 6, tone: 'poison', steps: [0, 2] },
      { kind: 'puddle', at: [0, 26], r: 6, tone: 'poison', steps: [0, 2] },
      { kind: 'puddle', at: [-22.5, 13], r: 6, tone: 'poison', steps: [0, 2] },
      { kind: 'puddle', at: [-22.5, -13], r: 6, tone: 'poison', steps: [0, 2] },
      { kind: 'arrow', from: [0, 0], to: [22.5, -13], tone: 'poison', steps: [0, 1] },
      { kind: 'arrow', from: [0, 0], to: [-22.5, -13], tone: 'poison', steps: [0, 1] },
      { kind: 'circle', at: [22.5, -13], r: 20, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [-22.5, -13], r: 20, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [22.5, 13], r: 20, resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [-22.5, 13], r: 20, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Stay out of the six green Empty Salvation puddles (Heavy), trace Fleeting Eternity purple orbs from center, and dodge first-detonating puddles before moving into cleared space.',
  }),
  'promathia/wheel-and-bastion': scene({
    arena: circle,
    entities: [boss([0, 0], [0, 180, 180])],
    captions: [
      'Wheel (orange inward rays): move outside inner ring',
      'Wheel explodes center; Bastion + Pestilent Penance telegraph',
      'Bastion (green outward): stand inside ring behind boss',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[12.245869835682873, -29.564145040361176], [29.564145040361176, -12.245869835682875], [29.564145040361176, 12.245869835682871], [12.245869835682877, 29.564145040361176], [-12.245869835682855, 29.564145040361183], [-29.56414504036118, 12.245869835682864], [-29.564145040361172, -12.24586983568288], [-12.245869835682866, -29.56414504036118]],
      [[20, -6], [-10, -10], [10, -10], [5, -21], [-20, -6], [-5, -21], [-15, -19], [15, -19]],
    ],
    effects: [
      { kind: 'circle', at: 'boss', r: 22, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'donut', at: 'boss', inner: 30, outer: 34, tone: 'warn', steps: [0, 0] },
      { kind: 'donut', at: 'boss', inner: 26, outer: 68, tone: 'danger', resolve: 2, steps: [1, 2] },
      { kind: 'half', at: 'boss', dir: 180, tone: 'danger', resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Move outside the orange Wheel of Impregnability ring, then stand inside the green Bastion of Twilight ring and behind Promathia to dodge the Pestilent Penance 180-degree frontal cleave.',
  }),
  'promathia/infernal-deliverance': scene({
    arena: circle,
    entities: [
      boss([0, 0], 0),
      add('ab', 'Alli B', [24.2, 14], [0, 1]),
      add('ac', 'Alli C', [-24.2, 14], [0, 1]),
    ],
    captions: [
      'Infernal Deliverance: 3 stack towers on alternating puddles',
      'Party stacks on north puddle tower; others soak B/C',
      'Move out before soaked puddles expand and detonate',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-6, -28], [14, -35], [14, -21], [0, -38], [6, -28], [0, -18], [-14, -21], [-14, -35]],
      [[-6, 13], [10, -4], [0, 35], [0, -8], [6, 13], [0, 23], [-10, -4], [0, 3]],
    ],
    effects: [
      { kind: 'puddle', at: [0, -28], r: 6, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [24.2, -14], r: 6, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [24.2, 14], r: 6, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [0, 28], r: 6, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [-24.2, 14], r: 6, tone: 'safe', steps: [0, 2] },
      { kind: 'puddle', at: [-24.2, -14], r: 6, tone: 'safe', steps: [0, 2] },
      { kind: 'tower', at: [0, -28], r: 15.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [24.2, 14], r: 15.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-24.2, 14], r: 15.5, resolve: 1, steps: [0, 1] },
      { kind: 'circle', at: [0, -28], r: 17, resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [24.2, 14], r: 17, resolve: 2, steps: [1, 2] },
      { kind: 'circle', at: [-24.2, 14], r: 17, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Gather to soak one of the three Infernal Deliverance puddle towers, then run out immediately before the soaked puddles expand into point-blank AoEs.',
  }),

  // ── Shinryu Paradox & Hollow King ──
  'shinryu-paradox-and-hollow-king/cloak-and-twilight-nebula': scene({
    arena: deadlySquare,
    entities: [
      boss([0, -34], 180),
      add('hole', 'Drop Hole', [-25, 0]),
      add('pad', 'Teleporter', [25, 0]),
    ],
    captions: [
      'Cloak of Twilight: check your debuff color (Dark shown)',
      'Move to level matching your Cloak before Twilight Nebula',
    ],
    frames: [
      [
        [-38, -24], [-26, -24], [-14, -24], [-38, -12],
        [-14, -12], [-38, 14], [-26, 14], [-14, 14],
      ],
      [
        [14, -24], [26, -24], [38, -24], [14, -12],
        [38, -12], [14, 14], [26, 14], [38, 14],
      ],
    ],
    effects: [
      { kind: 'line', from: [-25, -46], dir: 180, width: 42, length: 92, tone: 'danger', resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [25, -46], dir: 180, width: 42, length: 92, tone: 'safe', steps: [0, 1] },
      { kind: 'arrow', from: [-14, 0], to: [14, 0], steps: [0, 1] },
    ],
    keyStep: 1,
    alt: 'Drop through the upper-level hole or take the lower-level teleporter so your platform matches your Cloak of Waning Light or Cloak of Waxing Dark debuff color before Twilight Nebula resolves.',
  }),
  'shinryu-paradox-and-hollow-king/cataclysmic-vortex': scene({
    arena: deadlyCircle,
    entities: [boss([0, -14], 180)],
    captions: [
      'Cataclysmic Blade: overhead markers + 2 north blue cones',
      'Dodge cones, then obey Play / Pause / Gaze on timer',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-36, -20], [-36, -6], [36, 8], [36, -20], [34, 22], [36, -6], [-34, 22], [-36, 8]],
    ],
    effects: [
      { kind: 'cone', at: [0, -44], dir: 165, angle: 20, r: 82, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'cone', at: [0, -44], dir: 195, angle: 20, r: 82, tone: 'ice', resolve: 1, steps: [0, 1] },
      { kind: 'marker', marker: 'gaze', on: 'boss', resolve: 1, steps: [0, 1] },
      { kind: 'arrow', from: [-36, -6], to: [-36, 4], steps: [1, 1] },
      { kind: 'arrow', from: [36, -6], to: [36, 4], steps: [1, 1] },
    ],
    keyStep: 1,
    alt: 'Move out of the two northern blue cones during Cataclysmic Blade, then obey your individual Play (keep moving), Pause (stop moving/attacking), Gaze (look away), or Gaze+? (look at boss) marker or drop to 1 HP.',
  }),
  'shinryu-paradox-and-hollow-king/celestial-trail': scene({
    arena: deadlyCircle,
    entities: [
      boss([0, 12], 0),
      ...([-15, -5, 5, 15] as const).flatMap((x,i) => {
        const at: Vec = [x, i === 0 || i === 3 ? -34 : -36];
        return [
          add('other1-'+i, i < 2 ? 'B' : 'C', at, [1,1], 2.6),
          add('other2-'+i, i < 2 ? 'B′' : 'C′', at, [2,2], 2.6),
        ];
      }),
    ],
    captions: [
      'Celestial Trail: 8 northern towers appear (Wave 1)',
      'Wave 1 soakers receive Clashing + 20s HP Recovery Down',
      'Un-debuffed players step north to soak Wave 2 towers',
    ],
    frames: [
      [[-30, 14], [-18, 18], [18, 18], [30, 14], [-18, 28], [-6, 32], [6, 32], [18, 28]],
      [[-35, -24], [-25, -30], [25, -30], [35, -24], [-18, 28], [-6, 32], [6, 32], [18, 28]],
      [[-35, -24], [-25, -30], [25, -30], [35, -24], [-30, 14], [-18, 18], [18, 18], [30, 14]],
    ],
    effects: [
      { kind: 'tower', at: [-35, -24], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-25, -30], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-15, -34], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-5, -36], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [5, -36], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [15, -34], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [25, -30], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [35, -24], r: 4.5, resolve: 1, steps: [0, 1] },
      { kind: 'tower', at: [-35, -24], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [-25, -30], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [-15, -34], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [-5, -36], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [5, -36], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [15, -34], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [25, -30], r: 4.5, resolve: 2, steps: [1, 2] },
      { kind: 'tower', at: [35, -24], r: 4.5, resolve: 2, steps: [1, 2] },
    ],
    keyStep: 2,
    alt: 'Celestial Trail spawns two consecutive waves of eight northern towers. Wave-1 soakers receive Clashing and 20-second HP Recovery Down, so fresh un-debuffed players must soak the second wave.',
  }),
  'shinryu-paradox-and-hollow-king/swordscross-and-twin-blaze': scene({
    arena: deadlyCircle,
    entities: [boss([0, 0], 0)],
    captions: [
      'Left Swordscross: run to front-left (NW) corner',
      'Swordscross resolves; Twin Blaze donut shows left',
      'Stand inside hitbox on the donut head side (west)',
    ],
    frames: [
      [[0, -13], [15.974774553360444, 5.814342436536368], [17.456967397753164, 16.46979930884961], [6.7333560226656655, 15.609673816964658], [2.9391523179536475e-15, 24], [-6.733356022665654, 15.609673816964664], [-17.45696739775316, 16.469799308849616], [-15.97477455336044, 5.814342436536379]],
      [[-12, -24], [-22, -24], [-14, -12], [-34, -24], [-26, -12], [-26, -35], [-38, -12], [-14, -36]],
      [[-22, 6], [-12, -10], [-18, 18], [-18, -18], [-22, -6], [-6, -20], [-12, 10], [-6, 20]],
    ],
    effects: [
      { kind: 'line', from: [22, -48], dir: 180, width: 52, length: 96, resolve: 1, steps: [0, 1] },
      { kind: 'line', from: [-48, 22], dir: 90, width: 52, length: 96, resolve: 1, steps: [0, 1] },
      { kind: 'half', at: [0, 0], dir: 90, resolve: 2, steps: [1, 2] },
      { kind: 'donut', at: [0, 0], inner: 26, outer: 55, tone: 'ice', resolve: 2, steps: [1, 2] },
    ],
    keyStep: 1,
    alt: 'Move into the front-left corner for Left Swordscross (front-right for Right Swordscross), then stand inside Hollow King’s hitbox on the head side displaying the Twin Blaze donut marker.',
  }),
};

export const windurstTheThirdWalk: Guide = withVisuals(guide, visuals);
