import type { DutyGuide } from '../../types/domain';
import { theAurumValeNormalGuide } from './the-aurum-vale';
import { dunScaithNormalGuide } from './dun-scaith';
import {
  theDancingPlagueExtremeGuide,
  theDancingPlagueNormalGuide,
} from './the-dancing-plague';
import {
  asphodelosP1NormalGuide,
  asphodelosP1SavageGuide,
} from './asphodelos-first-circle';
import { weaponsRefrainUltimateGuide } from './weapons-refrain-ultimate';

export const ALL_GUIDES: DutyGuide[] = [
  theAurumValeNormalGuide,
  dunScaithNormalGuide,
  theDancingPlagueNormalGuide,
  theDancingPlagueExtremeGuide,
  asphodelosP1NormalGuide,
  asphodelosP1SavageGuide,
  weaponsRefrainUltimateGuide,
];

export const GUIDES_BY_ID: Record<string, DutyGuide> = Object.fromEntries(
  ALL_GUIDES.map((guide) => [guide.id, guide]),
);
