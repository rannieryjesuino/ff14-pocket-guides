import type { Moveset, MovesetEntry, MovesetKind } from '../moveset';

const CB_TL = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_copied_factory.txt';
const CB_TR = 'https://raw.githubusercontent.com/OverlayPlugin/cactbot/main/ui/raidboss/data/05-shb/alliance/the_copied_factory.ts';
const CW = 'https://ffxiv.consolegameswiki.com/wiki/The_Copied_Factory';
const JP = 'https://ff14a.net/raids-the-copied-factory';
const AR = 'https://arutora.com/20542';
const EDB = 'https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ed86e5291b2/';
const researchedOn = '2026-12-06';

function entry(
  name: string,
  kind: MovesetKind,
  effect: string,
  sources: string[],
  options?: Pick<MovesetEntry, 'covers' | 'omit' | 'lethal'>,
): MovesetEntry {
  return { name, kind, effect, sources, ...options };
}

export const theCopiedFactoryMoveset: Moveset = {
  dutyId: 'the-copied-factory',
  difficulty: 'normal',
  researchedOn,
  sources: [
    {
      title: 'Cactbot — The Copied Factory raidboss timeline',
      url: CB_TL,
      supports: 'Caster and action names, ability IDs, rough phase chronology, alliance platform notes, and add waves (timeline offsets not copied as exact timings).',
      accessed: researchedOn,
    },
    {
      title: 'Cactbot — The Copied Factory raidboss triggers',
      url: CB_TR,
      supports: 'Log triggers verifying action shapes, headmarkers, tethers, SystemLogMessage cues, and official enemy/ability names.',
      accessed: researchedOn,
    },
    {
      title: 'FFXIV Online Community Wiki — The Copied Factory',
      url: CW,
      supports: 'Encounter mechanics, platform-specific hazards, markers, debuffs, add checks, and in-duty dialogue.',
      accessed: researchedOn,
    },
    {
      title: '攻略:ark — The Copied Factory (複製サレタ工場廃墟)',
      url: JP,
      supports: 'Duty metadata (Patch 5.1, Lv80, iLv 435), Hobbes three-platform separation/fixed-floor/rotating-wall overview, and Engels arena/rear-telegraph note.',
      accessed: researchedOn,
    },
    {
      title: 'ARUTORA — The Copied Factory firsthand encounter walkthrough',
      url: AR,
      supports: 'Firsthand screenshots and positioning for Hobbes oil/arms, Engels tower soaks and 9S Hacking.',
      accessed: researchedOn,
    },
    {
      title: 'Eorzea Database — The Copied Factory',
      url: EDB,
      supports: 'Official level, item level, party and alliance metadata.',
      accessed: researchedOn,
    },
  ],
  audit: {
    on: researchedOn,
    by: 'Astri',
    method: 'fresh-session',
    encounters: ['serial-jointed-command-model', 'hobbes', 'warehouse-c', 'engels', '9s-operated-walking-fortress'],
    added: 1,
    notes: 'Compared the five encounters with Cactbot, first-hand ARUTORA screenshots, FF14a and Gamer Escape. Added Engels tower soaks, corrected their unsupported count and Hobbes oil order, and confirmed 9S hacked-tank cover, second blast and the 2P barrier add check. Warehouse C geometry gaps preserved.',
  },
  sourceGap:
    '1) The local capture of ff14a.net (JP) has empty boss sections for Serial-jointed Command Model and 9S-operated Walking Fortress and only brief notes for Hobbes and Engels, so mechanics were cross-checked mainly between Cactbot (CB_TL, CB_TR) and Community Wiki (CW); EDB verifies duty metadata. ' +
    '2) Incidental hallway trash scope gap (Warehouse B): Small Stubby, Small Biped (Frontal Somersault, 491B), Small Flyer, and Multi-leg Medium Model (High-Frequency Laser, 491E) are incidental trash between Boss 1 and Boss 2 and are excluded from major-encounter entries. ' +
    '3) Warehouse C prose gap: CW lists only Goliath Tank and Flight Unit names without prose mechanics; exact geometry/targeting for Goliath Tank Energy Ring (4932) and Laser Turret (493B) and exact Area Bombing Maneuver (4942) missile patterns are uncorroborated outside Cactbot. ' +
    '4) Hobbes unknowns: exact in-game name of the Alliance C oil fire-vulnerability debuff, individual cast IDs for wall-arm sub-actions (ignored -ii IDs in Cactbot), and whether post-floor wall rotation direction is fixed or random. ' +
    '5) Engels & 9S unknowns: exact enrage timers for Engels Reverse-jointed Goliaths, Engels Marx Crush, and 9S Hacking/Service Model check (marked uncertain in Cactbot); whether Engels Marx Crush repeats in very long Phase 2 loops; standalone telegraph details for Radiate Heat (474C); and whether Bombing Run is the exact in-game cast-bar name for 9S Undock divebomb sync IDs (48D8/4B17/48D9-48DB).',
  encounters: [
    {
      encounterId: 'serial-jointed-command-model',
      entries: [
        entry('Clanging Blow', 'cast', 'Single-target tankbuster on the main tank.', [CB_TL, CB_TR, CW], { covers: 'clanging-blow' }),
        entry('Forceful Impact', 'cast', 'High unavoidable alliance-wide damage.', [CB_TL, CB_TR, CW], { covers: 'forceful-impact' }),
        entry('Energy Bombardment', 'cast', 'Small ground-targeted circle AoEs placed beneath eight random players.', [CB_TL, CW], { covers: 'systematic-orbs' }),
        entry('Energy Assault', 'cast', 'Boss turns toward a random player and fires a large lingering frontal cone dealing heavy sustained damage; move behind the boss.', [CB_TL, CB_TR, CW], { covers: 'energy-assault' }),
        entry('Energy Ring', 'cast', 'Sequential AoEs starting with a point-blank circle around the boss followed by three expanding concentric rings.', [CB_TL, CW], { covers: 'shockwave-ring' }),
        entry('Centrifugal Spin', 'cast', 'Rectangular AoE straight through the boss center (front and back) dealing heavy damage and knocking hit players into the air with Stun; dodge to the boss flanks.', [CB_TL, CB_TR, CW], { covers: 'spins' }),
        entry('Sidestriking Spin', 'cast', 'Rectangular AoEs along both of the boss sides dealing heavy damage and knocking hit players into the air with Stun; stand directly in front of or behind the boss.', [CB_TL, CB_TR, CW], { covers: 'spins' }),
        entry('Shockwave', 'cast', 'Low-damage alliance-wide knockback from the boss, paired with later formation attacks.', [CB_TL, CB_TR, CW], { covers: 'shockwave-ring' }),
        entry('Serial-jointed Service Model', 'add', 'Untargetable add units summoned along the arena perimeter and grating to execute the boss Systematic formation attacks.', [CB_TL, CB_TR, CW], { covers: 'systematic-lasers' }),
        entry('Systematic Siege', 'cast', 'Summons four untargetable perimeter Service Models that travel the edge firing slow energy orbs that deal heavy damage and dissolve on player impact.', [CB_TL, CW], { covers: 'systematic-orbs' }),
        entry('Systematic Targeting', 'cast', 'Summons six untargetable edge Service Models that each lock onto a random player with a tracking crosshair before firing line lasers.', [CB_TL, CW], { covers: 'systematic-lasers' }),
        entry('High-Powered Laser', 'cast', 'Line laser fired by each Systematic Targeting Service Model at its tracked player for high line damage.', [CB_TL, CW], { covers: 'systematic-lasers' }),
        entry('Systematic Airstrike', 'cast', 'Summons eight untargetable aerial Service Models moving along the grating edges that drop rings of high-damage energy balls directly beneath them.', [CB_TL, CW], { covers: 'systematic-orbs' }),
        entry('Systematic Suppression', 'cast', 'Summons untargetable edge Service Models that prepare to blast half of the arena with wide lasers.', [CB_TL, CW], { covers: 'systematic-lasers' }),
        entry('High-Caliber Laser', 'cast', 'Paired wide laser sweeps fired by the Systematic Suppression Service Models covering half of the arena twice in succession.', [CB_TL, CB_TR, CW], { covers: 'systematic-lasers' }),
        entry('Overlapping formation phase', 'transition', 'After the initial cycle, Systematic commands overlap with Energy Bombardment, Shockwave, Energy Ring, and boss cleaves before looping.', [CB_TL], { covers: 'shockwave-ring' }),
      ],
    },
    {
      encounterId: 'hobbes',
      entries: [
        entry('Three-platform alliance split', 'arena', 'Alliances A, B, and C fight on separate isolated platforms around Hobbes, each with a fixed platform floor hazard plus shared core casts and rotating wall arms.', [CB_TL, CW, JP], { covers: 'platform-floors' }),
        entry('Laser-Resistance Test', 'cast', 'Multi-hit unavoidable alliance-wide laser pulses whose pulse count escalates across the encounter (3 hits initially, scaling to 4, 5, and 6 hits on later casts).', [CB_TL, CB_TR, CW], { covers: 'laser-resistance-test' }),
        entry('Ring Laser', 'cast', 'Contracting ring AoEs starting from the platform edges; dodge by standing in the exact center or stepping outward into a ring that just resolved.', [CB_TL, CW], { covers: 'ring-laser' }),
        entry('Laser Sight', 'cast', 'Line-up stack marker targeting one random player in each alliance; line up with the marked player to share damage.', [CB_TL, CB_TR, CW], { covers: 'laser-sight' }),
        entry('Short-Range Missile', 'cast', 'Marks players with large spread circle AoEs (headmarker 00C4) while each alliance platform-specific floor hazard triggers simultaneously.', [CB_TL, CB_TR, CW], { covers: 'short-range-missile' }),
        entry('Rotating machine arm sequence', 'transition', 'Overhead wall arms rotate clockwise or counter-clockwise between platforms so every alliance faces Right Arm, Flamethrowers, and Left Arm in turn (starting with Right Arm on A, Flamethrowers on B, Left Arm on C).', [CB_TL, CB_TR, CW, JP], { covers: 'left-arm-crate' }),
        entry('Variable Combat Test (Wall-Mounted Right Arm)', 'arena', 'Right arm hovers overhead firing two central blade cones plus a syringe circle-and-ring AoE, then rotates in the marked direction and repeats.', [CB_TL, CB_TR, CW], { covers: 'right-arm-and-flamethrowers' }),
        entry('Fire-Resistance Test (Wall-Mounted Flamethrowers)', 'arena', 'Wall nozzles ignite behind the platform and project lingering fire columns dealing rapid damage per second; look behind the platform to identify safe lanes.', [CB_TL, CB_TR, CW], { covers: 'right-arm-and-flamethrowers' }),
        entry('Wall-Mounted Left Arm (Impact / Towerfall crate)', 'arena', 'Drops a shipping container with proximity damage onto the platform; its four side walls then fall open in a cross pattern, instantly killing anyone beneath them.', [CB_TL, CB_TR, CW], { covers: 'left-arm-crate', lethal: true }),
        entry('Small Exploder', 'add', 'Four Small Exploder adds spawn from the Left Arm crate, tether to nearby players, and charge to self-destruct for extreme damage; avoid taking multiple tethers; a tank can intercept tethers with mitigation and stay clear of the crate walls. Invulnerability is optional.', [CB_TR, CW, AR], { covers: 'left-arm-crate', lethal: true }),
        entry('Alliance A floor: Electromagnetic Pulse', 'arena', 'Machine Lifeform heads beneath Alliance A floor grating light up red before discharging high-damage lightning AoEs through the grating.', [CB_TL, CB_TR, CW], { covers: 'platform-floors' }),
        entry('Alliance B floor: Unwilling Cargo', 'arena', 'Conveyor belts push Alliance B players in the indicated direction while the platform edge becomes instantly lethal on contact.', [CB_TL, CB_TR, CW], { covers: 'platform-floors', lethal: true }),
        entry('Alliance C floor: Oil Well', 'arena', 'The orange floor vents and non-vent tiles alternate oil bursts; read the first set as starting order can vary. Being hit gives a debuff that amplifies subsequent fire damage.', [CB_TL, CB_TR, CW, AR], { covers: 'platform-floors', lethal: true }),
        entry('Late-phase overlapping tests', 'transition', 'After the first three wall rotations, floor hazards fire in double pulses overlapping Short-Range Missile, Laser Sight, Ring Laser, rotating wall arms, and 4-6 hit Laser-Resistance Tests.', [CB_TL, CW, JP], { covers: 'platform-floors' }),
      ],
    },
    {
      encounterId: 'warehouse-c',
      entries: [
        entry('Goliath Tank', 'add', 'First sealed-room miniboss wave in Warehouse C; uses Energy Ring, summons tethered Medium Exploders, and fires Laser Turret.', [CB_TL, CW], { covers: 'goliath-exploders' }),
        entry('Energy Ring', 'cast', 'Sustained omnidirectional energy attack cast by the Goliath Tank (exact arena pattern uncorroborated in prose guides).', [CB_TL, CB_TR]),
        entry('Medium Exploder and Convenient Self-Destruction', 'add', 'Medium Exploder adds tether to players (tether 0011) and detonate via Convenient Self-Destruction; targeted players move away from allies.', [CB_TL, CB_TR], { covers: 'goliath-exploders' }),
        entry('Laser Turret (Goliath Tank)', 'cast', 'Main-cannon laser attack fired repeatedly by the Goliath Tank in Warehouse C (exact targeting/geometry uncorroborated in prose guides).', [CB_TL, CB_TR]),
        entry('Flight Unit arrival', 'transition', 'After the Goliath Tank falls, a hacked Flight Unit descends into Warehouse C and becomes targetable; defeating it disrupts 9S connection.', [CB_TL, CW], { covers: 'flight-unit-bombing' }),
        entry('Flight Unit', 'add', 'Second Warehouse C miniboss wave; repositions via jumps (493F) and alternates missile salvos with Lightfast Blade cleaves.', [CB_TL, CB_TR, CW], { covers: 'flight-unit-bombing' }),
        entry('Area Bombing Maneuver and Ballistic Impact', 'cast', 'Sustained missile salvo paired with Ballistic Impact spread headmarkers (0017) on players; spread away from allies.', [CB_TL, CB_TR], { covers: 'flight-unit-bombing' }),
        entry('360-Degree Bombing Maneuver', 'cast', 'Unavoidable alliance-wide missile bombardment.', [CB_TL, CB_TR], { covers: 'flight-unit-bombing' }),
        entry('Lightfast Blade', 'cast', 'High-damage blade cleave cast after Flight Unit jumps (including two rapid casts mid-fight); stay close to the Flight Unit to avoid the cleave.', [CB_TL, CB_TR], { covers: 'lightfast-blade' }),
      ],
    },
    {
      encounterId: 'engels',
      entries: [
        entry('Marx Smash (Left / Right)', 'cast', 'Engels raises one arm and smashes that half of the platform, dealing heavy damage and Vulnerability Up; move to the opposite side (opens with one side then the other).', [CB_TL, CB_TR, CW, JP], { covers: 'marx-smash' }),
        entry('Marx Smash (High Arms — South then Sides)', 'cast', 'Engels raises both arms high to smash the south half, followed by line AoEs along the east and west outer quarters; dodge to the front and center.', [CB_TL, CB_TR, CW, JP], { covers: 'marx-smash' }),
        entry('Marx Smash (Low Arms — North then Center)', 'cast', 'Engels raises both arms low to smash the north half, followed by a wide line AoE down the middle half; dodge to the rear and then the east/west edges.', [CB_TL, CB_TR, CW, JP], { covers: 'marx-smash' }),
        entry('Precision Guided Missile', 'cast', 'Triple tankbuster placing red AoE markers (00C6) on all three alliance tanks; tanks spread apart and away from the raid.', [CB_TL, CB_TR, CW], { covers: 'precision-guided-missile' }),
        entry('Incendiary Bombing', 'cast', 'Red AoE markers (0017) on one player per alliance drop lingering napalm puddles inflicting Burns; drop away from the raid.', [CB_TL, CB_TR, CW], { covers: 'incendiary-and-guided-missile' }),
        entry('Guided Missile', 'cast', 'Yellow trailing-arrow chase markers (00C5) on one player per alliance bait successive homing AoEs inflicting Vulnerability Up; kite away from allies.', [CB_TL, CB_TR, CW], { covers: 'incendiary-and-guided-missile' }),
        entry('Diffuse Laser', 'cast', 'Unavoidable alliance-wide laser damage.', [CB_TL, CB_TR, CW], { covers: 'diffuse-laser' }),
        entry('Energy Barrage and Energy Blast', 'cast', 'Starts the tower sequence; unsoaked circles trigger an alliance-damage explosion.', [CB_TL, CB_TR, CW, AR], { covers: 'energy-barrage-towers' }),
        entry('Energy Dispersal towers (Engels)', 'arena', 'After the central Laser Sight beam resolves, place at least one player inside each visible tower circle before its soak check; a missed circle damages the alliance.', [CB_TL, CW, AR], { covers: 'energy-barrage-towers' }),
        entry('Laser Sight', 'cast', 'Massive central frontal beam fired from Engels head during Energy Barrage; move to the sides near the front before soaking towers.', [CB_TL, CB_TR, CW], { covers: 'energy-barrage-towers' }),
        entry('Surface Missile', 'cast', 'Ground-targeted circle AoEs aimed at multiple alliance members.', [CB_TL, CW], { covers: 'incendiary-and-guided-missile' }),
        entry('Adds phase transition (Charging)', 'transition', 'Engels becomes untargetable, starts filling a Charge gauge, and deploys Reverse-jointed Goliaths and Small Bipeds.', [CB_TL, CB_TR, CW], { covers: 'goliath-adds-demolish' }),
        entry('Reverse-jointed Goliath and Arm Laser', 'add', 'Three Goliaths spawn (one per alliance) and cast Arm Laser; each alliance tanks and destroys its Goliath apart from the others (Small Bipeds can be ignored as 2P clears them).', [CB_TL, CB_TR, CW], { covers: 'goliath-adds-demolish', lethal: true }),
        entry('Adds phase enrage (Charge 100)', 'enrage', 'Failing to defeat the Reverse-jointed Goliaths before Engels Charge meter reaches 100 wipes the alliance.', [CB_TL, CW], { covers: 'goliath-adds-demolish', lethal: true }),
        entry('Wide-Angle Diffuse Laser', 'cast', 'Heavy raidwide laser (with follow-up Diffuse Laser) fired after the adds phase before the platform breach.', [CB_TL, CW], { covers: 'diffuse-laser' }),
        entry('Demolish Structure', 'transition', 'Engels breaches and destroys the Forward Deck from beneath; move to the south edge away from the center to avoid fatal damage before dropping onto the second platform.', [CB_TL, CB_TR, CW], { covers: 'goliath-adds-demolish', lethal: true }),
        entry('Marx Activation and Marx Thrust', 'cast', 'Summons Marx sawblade units along the east and west walls that sweep across quarters of the platform three times from front-to-back or back-to-front, inflicting heavy damage and Vulnerability Up.', [CB_TL, CB_TR, CW, JP], { covers: 'marx-activation' }),
        entry('Area Bombardment', 'cast', 'Phase 2 overlapping sequence firing Incendiary Bombing, Surface Missile, Guided Missile, and Precision Guided Missile starting near the end of Marx Thrust.', [CB_TL, CW], { covers: 'incendiary-and-guided-missile' }),
        entry('Incendiary Saturation Bombing', 'cast', 'Blankets the entire south half of the arena in burning napalm, forcing the raid to the front center for Marx Crush.', [CB_TL, CB_TR, CW], { covers: 'marx-crush' }),
        entry('Marx Crush and Marx L / Marx R', 'add', 'Engels becomes untargetable and sends targetable Marx L and Marx R sawblade arms closing inward from both sides; they do not need tanking and must be destroyed before meeting.', [CB_TL, CB_TR, CW], { covers: 'marx-crush', lethal: true }),
        entry('Radiate Heat', 'cast', 'Repeated heat pulses emitted by Engels during the Marx Crush DPS check (timeline-only entry; exact telegraph uncorroborated in prose guides).', [CB_TL]),
        entry('Crushing Wheel', 'enrage', 'Marx L and Marx R sawblade attacks during Marx Crush; failing to destroy both arms before they reach the center wipes the alliance.', [CB_TL, CW], { covers: 'marx-crush', lethal: true }),
        entry('Post-Crush Phase 2 loop', 'transition', 'After Marx L and Marx R fall, Engels resumes targetable combat mixing Surface Missile, Marx Smash, Energy Barrage/Laser Sight, Diffuse Laser, Precision Guided Missile, and Incendiary Bombing before looping into Marx Activation.', [CB_TL, CW], { covers: 'marx-activation' }),
      ],
    },
    {
      encounterId: '9s-operated-walking-fortress',
      entries: [
        entry('Neutralization', 'cast', 'Single-target tankbuster on the main tank.', [CB_TL, CB_TR, CW], { covers: 'neutralization' }),
        entry('Laser Saturation', 'cast', 'High unavoidable alliance-wide damage.', [CB_TL, CB_TR, CW], { covers: 'laser-saturation' }),
        entry('Laser Turret (9S)', 'cast', '9S faces a random player and fires a high-damage frontal line laser; move away from the front.', [CB_TL, CB_TR, CW], { covers: 'cannons-and-laser-turret' }),
        entry('Fore-hind Cannons', 'cast', 'Simultaneous front and rear cone AoEs; move to 9S sides.', [CB_TL, CB_TR, CW], { covers: 'cannons-and-laser-turret' }),
        entry('Dual-flank Cannons', 'cast', 'Simultaneous left and right flank cone AoEs; move to 9S front or back.', [CB_TL, CB_TR, CW], { covers: 'cannons-and-laser-turret' }),
        entry('Ground-To-Ground Missile and Ballistic Impact', 'cast', 'Marks six random players with spread AoE circles (008B) alongside ground circles beneath them; spread apart from allies.', [CB_TL, CB_TR, CW], { covers: 'ground-to-ground-missile' }),
        entry('Engage Marx Support and Marx Impact', 'cast', 'Summons overhead Marx arms (two initially, three in the final phase) that slam down in massive circle AoEs each covering roughly a quarter of the platform.', [CB_TL, CB_TR, CW], { covers: 'engage-marx-support' }),
        entry('Undock and Bombing Run', 'transition', '9S undocks into his untargetable Flight Unit and sweeps straight-line divebomb lanes each covering a third of the platform across multiple passes (watch arena edges and 2P; later Undock overlaps with Anti-Personnel Missile).', [CB_TL, CB_TR, CW], { covers: 'undock-and-anti-personnel' }),
        entry('Anti-Personnel Missile', 'cast', 'Sequential red floor-grid tiles ignite and explode in order (checkerboard, X-shape, O-shape, outer edges, or inner lanes; 2-3 waves, also paired with the second Undock).', [CB_TL, CW], { covers: 'undock-and-anti-personnel' }),
        entry('Engage Goliath Tank Support and Invulnerability', 'add', 'Summons two Goliath Tank adds in the southwest and northeast corners tethered to 9S, granting him Invulnerability until both are defeated.', [CB_TL, CB_TR, CW], { covers: 'goliath-tank-support' }),
        entry('Laser Turret (Goliath Tank)', 'cast', 'Red crosshair tankbuster (00A4) tracking each Goliath Tank top-enmity player; undodgeable, so tanks aim it away from the raid.', [CB_TR, CW], { covers: 'goliath-tank-support' }),
        entry('Hack Goliath Tank and Convenient Self-Destruction', 'cast', 'After both tanks die, 9S hacks one to detonate roomwide for lethal damage (hide behind the untethered tank to block line of sight), then move away before the second tank detonates in a smaller radius.', [CB_TL, CB_TR, CW], { covers: 'goliath-tank-support', lethal: true }),
        entry('Serial-jointed Service Model adds phase', 'add', '9S becomes untargetable and starts a Hacking gauge while three Serial-jointed Service Models spawn, using Clanging Blow tankbusters and Centrifugal/Sidestriking Spins.', [CB_TL, CB_TR, CW], { covers: 'total-annihilation-maneuver', lethal: true }),
        entry('Shrapnel Impact', 'cast', 'Stack marker cast during the Serial-jointed Service Model adds phase; stack with allies to share damage.', [CB_TL, CB_TR, CW], { covers: 'total-annihilation-maneuver' }),
        entry('Total Annihilation Maneuver and 2P barrier', 'enrage', 'Climax of the Hacking check; if the Service Models survive until Hacking completes, the raid wipes. Defeating them prompts 2P to deploy a protective barrier bubble — enter the bubble to survive Total Annihilation Maneuver.', [CB_TL, CB_TR, CW], { covers: 'total-annihilation-maneuver', lethal: true }),
        entry('Final phase escalation', 'transition', 'After Total Annihilation Maneuver, 9S loops faster overlapping sequences including three-wave Anti-Personnel Missile, Undock combined with Anti-Personnel Missile, and three-arm Engage Marx Support overlapped with Ground-To-Ground Missile and Cannons.', [CB_TL, CW], { covers: 'undock-and-anti-personnel' }),
      ],
    },
  ],
};
