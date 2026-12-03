import type { Moveset } from '../moveset';

const researchedOn = '2026-12-03';
const wiki = 'https://ffxiv.consolegameswiki.com/wiki/The_Pool_of_Tribute';
const thonky = 'https://www.thonky.com/final-fantasy-xiv/duties/the-pool-of-tribute';
const pocket = 'https://ffxiv.guide/sb/susano';
const data = 'https://ffxivguide.akurosia.org/sb/the-pool-of-tribute.html';
const disputed = 'https://ffxiv.wtf/trials/pool-of-tribute/';

export const poolOfTributeMoveset: Moveset = {
  dutyId: 'pool-of-tribute',
  difficulty: 'normal',
  researchedOn,
  sources: [
    { title: 'FFXIV Online Wiki — story trial', url: wiki, supports: 'Named mechanics, debuffs and failure conditions by phase.', accessed: researchedOn },
    { title: 'Thonky — level 63 MSQ trial', url: thonky, supports: 'Opening sequence, repeated clashes, central strike and rock shuffle.', accessed: researchedOn },
    { title: 'FFXIV Pocket Guide — level 63', url: pocket, supports: 'Blade repeat, orb assignment and optional tank swap. Title uses Hard for the story trial.', accessed: researchedOn },
    { title: 'Akurosia — duty 385', url: data, supports: 'Enemy, action and status names. The action table does not establish sequence or geometry.', accessed: researchedOn },
    { title: 'FFXIV.wtf — disputed assignments', url: disputed, supports: 'Records the conflicting mandatory swap claim. Also lists Churning and Levin Bolt, unsupported by the other Normal sources.', accessed: researchedOn },
  ],
  sourceGap: 'Desk research only. Verify Normal footage or a combat log for Stormsplitter splash and swap/debuff, each post-clash line and its duration, orb versus pulse attribution, data-only actions and final-phase order. No exact HP trigger, final hard enrage or verified play patch established.',
  audit: {
    on: researchedOn, by: 'Antigravity e ValerIA', method: 'fresh-session',
    encounters: ['susano'], added: 0,
    notes: 'Independent pre-card reviews of the 28-entry inventory. Antigravity used search excerpts and ValerIA consulted sources directly. Findings clarified the later safe corridor, the final dangerous sword line, tank responsibilities, disputed Stormsplitter details and prison failure severity.',
  },
  encounters: [{
    encounterId: 'susano',
    entries: [
      // Opening. Thonky distinguishes the first knockback/stack from the later safe-lane version.
      { name: 'Attack', kind: 'cast', effect: 'Ordinary single-target auto-attack on the tank.', sources: [data], omit: 'Routine tank damage without a separate response.' },
      { name: 'Assail', kind: 'cast', effect: 'A hit without a cast bar strikes the highest-enmity player. Keep the tank healthy between mechanic sets.', sources: [wiki, thonky, pocket], covers: 'assail' },
      { name: 'Rasen Kaikyo', kind: 'cast', effect: 'Circles appear under party members. Leave the marked ground before the hit.', sources: [wiki, thonky], covers: 'rasen' },
      { name: 'Yata-no-Kagami', kind: 'cast', effect: 'An overhead marker singles out the player Susano knocks back. Their path sets the axis for the later Seasplitter pattern.', sources: [thonky, wiki, data], covers: 'stack' },
      { name: 'Brightstorm', kind: 'cast', effect: 'The displaced player receives a stack marker. Regroup at that player to share the hit.', sources: [wiki, thonky], covers: 'stack' },
      { name: 'Dark Cloud', kind: 'add', effect: 'Untargetable clouds appear at the perimeter and aim at a party member.', sources: [thonky, wiki, data], covers: 'cloud' },
      { name: 'The Parting Clouds', kind: 'cast', effect: 'Leave each marked cloud line. Later volleys can track the same player repeatedly, so that player can draw them away from allies.', sources: [thonky, wiki, data], covers: 'cloud' },
      { name: 'Paralysis', kind: 'debuff', effect: 'A cloud hit can interrupt subsequent actions through Paralysis.', sources: [wiki, data], covers: 'cloud' },
      { name: 'Seasplitter', kind: 'cast', effect: 'After a later knockback, attacks cover both sides of its path. Stand in the narrow corridor between them.', sources: [thonky, pocket, data], covers: 'sea' },
      { name: 'Lightning Resistance Down', kind: 'debuff', effect: 'Failed ground dodges can stack vulnerability to lightning. Rasen Kaikyo and Seasplitter are documented sources.', sources: [wiki, thonky, data], covers: 'rasen' },
      // Clash tasks run concurrently. The party repeats the clash before the final strike.
      { name: 'Sword intermission', kind: 'transition', effect: 'Susano leaves melee range and reappears enlarged at the edge. Prepare to interact and switch targets.', sources: [thonky, wiki], covers: 'clash' },
      { name: "Blade's Shadow", kind: 'arena', effect: 'A tank interacts with the marker near the middle and repeatedly presses inputs to hold the blade.', sources: [thonky, pocket], lethal: true, covers: 'clash' },
      { name: 'Clashing / Flesh Wound', kind: 'debuff', effect: 'The blocker is occupied and takes ongoing damage. Healers keep them alive throughout the clash.', sources: [wiki, data], lethal: true, covers: 'clash' },
      { name: 'Ame-no-Murakumo (sword)', kind: 'add', effect: 'Attack the targetable blade while the blocker holds it.', sources: [thonky, pocket, data], lethal: true, covers: 'clash' },
      { name: 'Ame-no-Murakumo (cast deadline)', kind: 'enrage', effect: 'Destroy the blade before the cast completes. Losing the blocker or missing the deadline wipes the party.', sources: [wiki, thonky], lethal: true, covers: 'clash' },
      { name: 'Sheer Force', kind: 'cast', effect: 'Repeated party damage during the clash requires healing while the sword is alive.', sources: [thonky, data], covers: 'clash' },
      { name: 'Dark Levin / Shock', kind: 'add', effect: 'The free tank intercepts approaching orbs away from the group. The duty record assigns Shock to Dark Levin.', sources: [wiki, pocket, data], covers: 'clash' },
      { name: 'Second sword clash', kind: 'transition', effect: 'Take the new interaction marker and destroy the second blade. Thonky assigns the same tank to block again.', sources: [thonky, pocket], lethal: true, covers: 'clash' },
      { name: 'Central sword strike', kind: 'arena', effect: 'After the clashes, leave the red line through the middle. The blade kills players in its path and also damages the party outside it. Prepare healing.', sources: [wiki, thonky, pocket], lethal: true, covers: 'strike' },
      // Final phase. The following groups identify capabilities, not a fixed rotation.
      { name: 'Return of Susano', kind: 'transition', effect: 'Susano returns to normal size. Opening attacks recur alongside the following mechanics.', sources: [wiki, thonky], covers: 'storm' },
      { name: 'Stormsplitter', kind: 'cast', effect: 'Heavy hit on the highest-enmity player. Mitigate and restore the tank. Keep allies away from its direction. Exact footprint, debuff and swap requirement are unconfirmed.', sources: [wiki, thonky, pocket, disputed], covers: 'storm' },
      { name: 'Ukehi', kind: 'cast', effect: 'Party-wide damage can repeat immediately. Heal the group for a possible second hit.', sources: [wiki, thonky, data], covers: 'ukehi' },
      { name: 'The Hidden Gate / Fetters', kind: 'debuff', effect: 'One player is trapped and cannot act. The duty lists The Hidden Gate on Susano. Its exact timing relative to Fetters needs confirmation.', sources: [wiki, data] },
      { name: 'Ama-no-iwato', kind: 'add', effect: 'Track the initially marked occupied rock among two decoys through the shuffle, then focus it to free the captive.', sources: [wiki, thonky, data], lethal: true, covers: 'rocks' },
      { name: 'The Sealed Gate', kind: 'cast', effect: 'The prison cast threatens the captive if the real rock survives. The wiki reports death and Thonky reports heavy damage.', sources: [wiki, thonky, data], lethal: true, covers: 'rocks' },
      { name: 'The Altered Gate', kind: 'cast', effect: 'Action listed on Ama-no-iwato. Its visual cue and consequence are unverified.', sources: [data] },
      // Data-only records with unresolved timing. Keep as gaps for the independent audit.
      { name: 'Yasakani-no-Magatama', kind: 'cast', effect: 'Susano action in the duty record. No distinct player response established.', sources: [data] },
      { name: 'Unidentified action 0x21C6', kind: 'cast', effect: 'Unnamed Susano action in the duty table. Its purpose and phase are unresolved.', sources: [data] },
    ],
  }],
};
