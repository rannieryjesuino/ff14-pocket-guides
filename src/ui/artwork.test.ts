import { describe, expect, it } from 'vitest';
import { dutyCoverFor } from './Art';

describe('variant artwork', () => {
  it.each(['bowl-of-embers', 'navel', 'howling-eye'])('reuses the %s Hard cover for Normal', (dutyId) => {
    const hard = dutyCoverFor(dutyId, 'hard');
    expect(hard).toBeTruthy();
    expect(dutyCoverFor(dutyId, 'normal')).toBe(hard);
  });

  it('does not borrow across duties or from any other difficulty', () => {
    expect(dutyCoverFor('porta-decumana', 'normal')).toBeUndefined();
    expect(dutyCoverFor('bowl-of-embers', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('bowl-of-embers', 'savage')).toBeUndefined();
    expect(dutyCoverFor('bowl-of-embers', 'ultimate')).toBeUndefined();
    expect(dutyCoverFor('deltascape-v1', 'hard')).toBeUndefined();
  });

  it('preserves distinct covers by difficulty when available', () => {
    expect(dutyCoverFor('bowl-of-embers', 'hard')).toBeTruthy();
    expect(dutyCoverFor('dancing-plague', 'normal')).toBeTruthy();
    expect(dutyCoverFor('dancing-plague', 'extreme')).toBeTruthy();
    expect(dutyCoverFor('dancing-plague', 'extreme')).not.toBe(dutyCoverFor('dancing-plague', 'normal'));
    expect(dutyCoverFor('asphodelos-1', 'normal')).toBeTruthy();
    expect(dutyCoverFor('asphodelos-1', 'savage')).toBeTruthy();
    expect(dutyCoverFor('asphodelos-1', 'savage')).not.toBe(dutyCoverFor('asphodelos-1', 'normal'));
    expect(dutyCoverFor('asphodelos-1', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('deltascape-v1', 'normal')).toBeTruthy();
    expect(dutyCoverFor('deltascape-v1', 'savage')).toBeUndefined();
    expect(dutyCoverFor('deltascape-v3', 'normal')).toBeTruthy();
    expect(dutyCoverFor('deltascape-v3', 'savage')).toBeUndefined();
    expect(dutyCoverFor('dun-scaith', 'normal')).toBeTruthy();
    expect(dutyCoverFor('pool-of-tribute', 'normal')).toBeTruthy();
    expect(dutyCoverFor('pool-of-tribute', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('royal-city-of-rabanastre', 'normal')).toBeTruthy();
    expect(dutyCoverFor('akh-afah-amphitheatre', 'hard')).toBeTruthy();
    expect(dutyCoverFor('akh-afah-amphitheatre', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('castrum-marinum', 'normal')).toBeTruthy();
    expect(dutyCoverFor('castrum-marinum', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('void-ark', 'normal')).toBeTruthy();
    expect(dutyCoverFor('weeping-city', 'normal')).toBeTruthy();
    expect(dutyCoverFor('royal-menagerie', 'normal')).toBeTruthy();
    expect(dutyCoverFor('royal-menagerie', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('castrum-fluminis', 'normal')).toBeTruthy();
    expect(dutyCoverFor('castrum-fluminis', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('syrcus-tower', 'normal')).toBeTruthy();
    expect(dutyCoverFor('cinder-drift', 'normal')).toBeTruthy();
    expect(dutyCoverFor('cinder-drift', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('hells-kier', 'normal')).toBeTruthy();
    expect(dutyCoverFor('hells-kier', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('jade-stoa', 'normal')).toBeTruthy();
    expect(dutyCoverFor('jade-stoa', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('crown-of-the-immaculate', 'normal')).toBeTruthy();
    expect(dutyCoverFor('crown-of-the-immaculate', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('great-hunt', 'normal')).toBeTruthy();
    expect(dutyCoverFor('great-hunt', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('dying-gasp', 'normal')).toBeTruthy();
    expect(dutyCoverFor('dying-gasp', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('cloud-deck', 'normal')).toBeTruthy();
    expect(dutyCoverFor('cloud-deck', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('ridorana-lighthouse', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-12', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-12', 'savage')).toBeUndefined();
    expect(dutyCoverFor('seat-of-sacrifice', 'normal')).toBeTruthy();
    expect(dutyCoverFor('seat-of-sacrifice', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('whorleater', 'hard')).toBeTruthy();
    expect(dutyCoverFor('whorleater', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('striking-tree', 'hard')).toBeTruthy();
    expect(dutyCoverFor('striking-tree', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('thok-ast-thok', 'hard')).toBeTruthy();
    expect(dutyCoverFor('thok-ast-thok', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('limitless-blue', 'hard')).toBeTruthy();
    expect(dutyCoverFor('limitless-blue', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('singularity-reactor', 'normal')).toBeTruthy();
    expect(dutyCoverFor('singularity-reactor', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('final-steps-of-faith', 'normal')).toBeTruthy();
    expect(dutyCoverFor('final-steps-of-faith', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('howling-eye', 'hard')).toBeTruthy();
    expect(dutyCoverFor('howling-eye', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('navel', 'hard')).toBeTruthy();
    expect(dutyCoverFor('navel', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('containment-bay-s1t7', 'normal')).toBeTruthy();
    expect(dutyCoverFor('containment-bay-s1t7', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('wreath-of-snakes', 'normal')).toBeTruthy();
    expect(dutyCoverFor('wreath-of-snakes', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('containment-bay-p1t6', 'normal')).toBeTruthy();
    expect(dutyCoverFor('containment-bay-p1t6', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('containment-bay-z1t9', 'normal')).toBeTruthy();
    expect(dutyCoverFor('containment-bay-z1t9', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('kugane-ohashi', 'normal')).toBeTruthy();
    expect(dutyCoverFor('labyrinth-of-the-ancients', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-7', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-7', 'savage')).toBeUndefined();
    expect(dutyCoverFor('battle-on-the-big-bridge', 'normal')).toBeTruthy();
    expect(dutyCoverFor('battle-on-the-big-bridge', 'hard')).toBeUndefined();
    expect(dutyCoverFor('chrysalis', 'normal')).toBeTruthy();
    expect(dutyCoverFor('chrysalis', 'hard')).toBeUndefined();
    expect(dutyCoverFor('dragons-neck', 'normal')).toBeTruthy();
    expect(dutyCoverFor('dragons-neck', 'hard')).toBeUndefined();
    expect(dutyCoverFor('alexander-1', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-1', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-2', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-2', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-3', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-3', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-4', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-4', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-5', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-5', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-6', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-6', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-8', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-8', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-9', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-9', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-10', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-10', 'savage')).toBeUndefined();
    expect(dutyCoverFor('alexander-11', 'normal')).toBeTruthy();
    expect(dutyCoverFor('hydra', 'normal')).toBeTruthy();
    expect(dutyCoverFor('aurum-vale', 'normal')).toBeTruthy();
    expect(dutyCoverFor('alexander-11', 'savage')).toBeUndefined();
    expect(dutyCoverFor('thornmarch', 'hard')).toBeTruthy();
    expect(dutyCoverFor('chimera', 'normal')).toBeTruthy();
    expect(dutyCoverFor('battle-in-the-big-keep', 'normal')).toBeTruthy();
    expect(dutyCoverFor('thornmarch', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('world-of-darkness', 'normal')).toBeTruthy();
    expect(dutyCoverFor('world-of-darkness', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('orbonne-monastery', 'normal')).toBeTruthy();
    expect(dutyCoverFor('orbonne-monastery', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('emanation', 'normal')).toBeTruthy();
    expect(dutyCoverFor('emanation', 'extreme')).toBeUndefined();
    expect(dutyCoverFor('uwu', 'ultimate')).toBeTruthy();
    expect(dutyCoverFor('uwu', 'normal')).toBeUndefined();
  });
});

it.each(['deltascape-v4', 'sigmascape-v1', 'sigmascape-v2', 'sigmascape-v3', 'sigmascape-v4', 'alphascape-v1'])('uses the exact Normal Omega cover for %s', (dutyId) => {
  expect(dutyCoverFor(dutyId, 'normal')).toMatch(new RegExp(dutyId + '-normal\\.webp'));
  expect(dutyCoverFor(dutyId, 'savage')).toBeUndefined();
});

it.each(['alphascape-v2', 'alphascape-v3', 'alphascape-v4', 'edens-gate-resurrection', 'edens-gate-descent', 'edens-gate-inundation'])('uses the exact Normal Omega/Eden cover for %s', (dutyId) => {
  expect(dutyCoverFor(dutyId, 'normal')).toMatch(new RegExp(dutyId + '-normal\\.webp'));
  expect(dutyCoverFor(dutyId, 'savage')).toBeUndefined();
});

it.each(['edens-gate-sepulture', 'edens-verse-fulmination', 'edens-verse-furor', 'edens-verse-iconoclasm', 'edens-verse-refulgence', 'edens-promise-umbra'])('uses the exact Normal Eden cover for %s', (dutyId) => {
  expect(dutyCoverFor(dutyId, 'normal')).toMatch(new RegExp(dutyId + '-normal\\.webp'));
  expect(dutyCoverFor(dutyId, 'savage')).toBeUndefined();
});

it.each(['the-copied-factory', 'the-puppets-bunker', 'the-tower-at-paradigms-breach', 'edens-promise-litany', 'edens-promise-anamorphosis', 'edens-promise-eternity'])('uses the exact Normal YoRHa or Eden finale cover for %s', (dutyId) => {
  expect(dutyCoverFor(dutyId, 'normal')).toMatch(new RegExp(dutyId + '-normal\\.webp'));
  expect(dutyCoverFor(dutyId, 'savage')).toBeUndefined();
});

it.each(['the-dark-inside', 'the-mothercrystal', 'the-final-day', 'storms-crown', 'mount-ordeals', 'the-voidcast-dais', 'aglaia', 'euphrosyne', 'thaleia', 'the-abyssal-fracture', 'the-gilded-araya', 'asphodelos-2'])('uses the approved Normal Endwalker cover for %s only', (dutyId) => {
  expect(dutyCoverFor(dutyId, 'normal')).toMatch(new RegExp(dutyId + '-normal\\.webp'));
  expect(dutyCoverFor(dutyId, 'extreme')).toBeUndefined();
  expect(dutyCoverFor(dutyId, 'savage')).toBeUndefined();
});

it.each(['asphodelos-3', 'asphodelos-4', 'abyssos-5', 'abyssos-6', 'abyssos-7', 'abyssos-8', 'anabaseios-9', 'anabaseios-10', 'anabaseios-11', 'anabaseios-12'])('uses the approved Normal Pandæmonium cover for %s only', (dutyId) => {
  expect(dutyCoverFor(dutyId, 'normal')).toMatch(new RegExp(dutyId + '-normal\\.webp'));
  expect(dutyCoverFor(dutyId, 'extreme')).toBeUndefined();
  expect(dutyCoverFor(dutyId, 'savage')).toBeUndefined();
});
