import { describe, expect, it } from 'vitest';
import { dutyCoverFor } from './Art';

describe('variant artwork', () => {
  it('limits new covers to the exact variant they depict', () => {
    expect(dutyCoverFor('bowl-of-embers', 'hard')).toBeTruthy();
    expect(dutyCoverFor('bowl-of-embers', 'normal')).toBeUndefined();
    expect(dutyCoverFor('dancing-plague', 'normal')).toBeTruthy();
    expect(dutyCoverFor('dancing-plague', 'extreme')).toBeUndefined();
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
  });
});
