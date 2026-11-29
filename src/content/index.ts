import { aurum, dancingPlague, dun, firstCircle } from './normal'
import { dancingPlagueExtreme, firstCircleSavage, weaponsRefrain } from './advanced'
import type { Guide } from './model'

export const guides: Partial<Record<string, Guide>> = {
  'aurum-vale': aurum,
  'dun-scaith': dun,
  'first-circle': firstCircle,
  'first-circle-savage': firstCircleSavage,
  'dancing-plague': dancingPlague,
  'dancing-plague-extreme': dancingPlagueExtreme,
  'weapons-refrain': weaponsRefrain,
}
