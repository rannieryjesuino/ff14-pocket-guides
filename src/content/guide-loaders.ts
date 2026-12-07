import type { Difficulty, Guide } from './types';

export interface GuideLoader {
  dutyId: string;
  difficulty: Difficulty;
  load: () => Promise<Guide>;
}

/**
 * Single source of truth for registered guides and their display order.
 * Each entry imports its guide module lazily so the initial bundle only ships
 * the lightweight metadata index.
 */
export const guideLoaders: readonly GuideLoader[] = [
  { dutyId: 'abyssos-6', difficulty: 'normal', load: () => import('./guides/abyssos-6').then((m) => m.abyssos6) },
  { dutyId: 'abyssos-7', difficulty: 'normal', load: () => import('./guides/abyssos-7').then((m) => m.abyssos7) },
  { dutyId: 'abyssos-8', difficulty: 'normal', load: () => import('./guides/abyssos-8').then((m) => m.abyssos8) },
  { dutyId: 'the-abyssal-fracture', difficulty: 'normal', load: () => import('./guides/the-abyssal-fracture').then((m) => m.abyssalFracture) },
  { dutyId: 'the-gilded-araya', difficulty: 'normal', load: () => import('./guides/the-gilded-araya').then((m) => m.gildedAraya) },
  { dutyId: 'asphodelos-2', difficulty: 'normal', load: () => import('./guides/asphodelos-2').then((m) => m.asphodelos2) },
  { dutyId: 'asphodelos-3', difficulty: 'normal', load: () => import('./guides/asphodelos-3').then((m) => m.asphodelos3) },
  { dutyId: 'asphodelos-4', difficulty: 'normal', load: () => import('./guides/asphodelos-4').then((m) => m.asphodelos4) },
  { dutyId: 'abyssos-5', difficulty: 'normal', load: () => import('./guides/abyssos-5').then((m) => m.abyssos5) },
  { dutyId: 'storms-crown', difficulty: 'normal', load: () => import('./guides/storms-crown').then((m) => m.stormsCrown) },
  { dutyId: 'mount-ordeals', difficulty: 'normal', load: () => import('./guides/mount-ordeals').then((m) => m.mountOrdeals) },
  { dutyId: 'the-voidcast-dais', difficulty: 'normal', load: () => import('./guides/the-voidcast-dais').then((m) => m.voidcastDais) },
  { dutyId: 'edens-gate-sepulture', difficulty: 'normal', load: () => import('./guides/edens-gate-sepulture').then((m) => m.edensGateSepulture) },
  { dutyId: 'edens-verse-fulmination', difficulty: 'normal', load: () => import('./guides/edens-verse-fulmination').then((m) => m.edensVerseFulmination) },
  { dutyId: 'edens-verse-furor', difficulty: 'normal', load: () => import('./guides/edens-verse-furor').then((m) => m.edensVerseFuror) },
  { dutyId: 'alphascape-v2', difficulty: 'normal', load: () => import('./guides/alphascape-v2').then((m) => m.alphascapeV2) },
  { dutyId: 'alphascape-v3', difficulty: 'normal', load: () => import('./guides/alphascape-v3').then((m) => m.alphascapeV3) },
  { dutyId: 'alphascape-v4', difficulty: 'normal', load: () => import('./guides/alphascape-v4').then((m) => m.alphascapeV4) },
  { dutyId: 'deltascape-v4', difficulty: 'normal', load: () => import('./guides/deltascape-v4').then((m) => m.deltascapeV4) },
  { dutyId: 'sigmascape-v1', difficulty: 'normal', load: () => import('./guides/sigmascape-v1').then((m) => m.sigmascapeV1) },
  { dutyId: 'sigmascape-v2', difficulty: 'normal', load: () => import('./guides/sigmascape-v2').then((m) => m.sigmascapeV2) },
  { dutyId: 'sigmascape-v3', difficulty: 'normal', load: () => import('./guides/sigmascape-v3').then((m) => m.sigmascapeV3) },
  { dutyId: 'sigmascape-v4', difficulty: 'normal', load: () => import('./guides/sigmascape-v4').then((m) => m.sigmascapeV4) },
  { dutyId: 'alphascape-v1', difficulty: 'normal', load: () => import('./guides/alphascape-v1').then((m) => m.alphascapeV1) },
  {
    dutyId: 'edens-gate-resurrection',
    difficulty: 'normal',
    load: () => import('./guides/edens-gate-resurrection').then((m) => m.edensGateResurrection),
  },
  {
    dutyId: 'edens-gate-descent',
    difficulty: 'normal',
    load: () => import('./guides/edens-gate-descent').then((m) => m.edensGateDescent),
  },
  {
    dutyId: 'edens-gate-inundation',
    difficulty: 'normal',
    load: () => import('./guides/edens-gate-inundation').then((m) => m.edensGateInundation),
  },
  {
    dutyId: 'edens-verse-iconoclasm',
    difficulty: 'normal',
    load: () => import('./guides/edens-verse-iconoclasm').then((m) => m.edensVerseIconoclasm),
  },
  {
    dutyId: 'edens-verse-refulgence',
    difficulty: 'normal',
    load: () => import('./guides/edens-verse-refulgence').then((m) => m.edensVerseRefulgence),
  },
  { dutyId: 'edens-promise-litany', difficulty: 'normal', load: () => import('./guides/edens-promise-litany').then((m) => m.edensPromiseLitany) },
  { dutyId: 'edens-promise-anamorphosis', difficulty: 'normal', load: () => import('./guides/edens-promise-anamorphosis').then((m) => m.edensPromiseAnamorphosis) },
  { dutyId: 'edens-promise-eternity', difficulty: 'normal', load: () => import('./guides/edens-promise-eternity').then((m) => m.edensPromiseEternity) },
  {
    dutyId: 'edens-promise-umbra',
    difficulty: 'normal',
    load: () => import('./guides/edens-promise-umbra').then((m) => m.edensPromiseUmbra),
  },
  { dutyId: 'deltascape-v2', difficulty: 'normal', load: () => import('./guides/deltascape-v2').then((m) => m.deltascapeV2) },
  { dutyId: 'deltascape-v3', difficulty: 'normal', load: () => import('./guides/deltascape-v3').then((m) => m.deltascapeV3) },
  { dutyId: 'deltascape-v1', difficulty: 'normal', load: () => import('./guides/deltascape-v1').then((m) => m.deltascapeV1) },
  { dutyId: 'aurum-vale', difficulty: 'normal', load: () => import('./guides/aurum-vale').then((m) => m.aurumVale) },
  { dutyId: 'thornmarch', difficulty: 'hard', load: () => import('./guides/thornmarch').then((m) => m.thornmarch) },
  { dutyId: 'chimera', difficulty: 'normal', load: () => import('./guides/chimera').then((m) => m.chimera) },
  {
    dutyId: 'labyrinth-of-the-ancients',
    difficulty: 'normal',
    load: () => import('./guides/labyrinth-of-the-ancients').then((m) => m.labyrinthOfTheAncients),
  },
  { dutyId: 'syrcus-tower', difficulty: 'normal', load: () => import('./guides/syrcus-tower').then((m) => m.syrcusTower) },
  {
    dutyId: 'world-of-darkness',
    difficulty: 'normal',
    load: () => import('./guides/world-of-darkness').then((m) => m.worldOfDarkness),
  },
  { dutyId: 'void-ark', difficulty: 'normal', load: () => import('./guides/void-ark').then((m) => m.voidArk) },
  { dutyId: 'weeping-city', difficulty: 'normal', load: () => import('./guides/weeping-city').then((m) => m.weepingCity) },
  { dutyId: 'dun-scaith', difficulty: 'normal', load: () => import('./guides/dun-scaith').then((m) => m.dunScaith) },
  {
    dutyId: 'royal-city-of-rabanastre',
    difficulty: 'normal',
    load: () => import('./guides/royal-city-of-rabanastre').then((m) => m.royalCityOfRabanastre),
  },
  {
    dutyId: 'ridorana-lighthouse',
    difficulty: 'normal',
    load: () => import('./guides/ridorana-lighthouse').then((m) => m.ridoranaLighthouse),
  },
  {
    dutyId: 'orbonne-monastery',
    difficulty: 'normal',
    load: () => import('./guides/orbonne-monastery').then((m) => m.orbonneMonastery),
  },
  {
    dutyId: 'the-copied-factory',
    difficulty: 'normal',
    load: () => import('./guides/the-copied-factory').then((m) => m.theCopiedFactory),
  },
  {
    dutyId: 'the-puppets-bunker',
    difficulty: 'normal',
    load: () => import('./guides/the-puppets-bunker').then((m) => m.thePuppetsBunker),
  },
  {
    dutyId: 'the-tower-at-paradigms-breach',
    difficulty: 'normal',
    load: () => import('./guides/the-tower-at-paradigms-breach').then((m) => m.theTowerAtParadigmsBreach),
  },
  { dutyId: 'aglaia', difficulty: 'normal', load: () => import('./guides/aglaia').then((m) => m.aglaia) },
  {
    dutyId: 'euphrosyne',
    difficulty: 'normal',
    load: () => import('./guides/euphrosyne').then((m) => m.euphrosyne),
  },
  {
    dutyId: 'thaleia',
    difficulty: 'normal',
    load: () => import('./guides/thaleia').then((m) => m.thaleia),
  },
  { dutyId: 'alexander-1', difficulty: 'normal', load: () => import('./guides/alexander-1').then((m) => m.alexander1) },
  { dutyId: 'alexander-2', difficulty: 'normal', load: () => import('./guides/alexander-2').then((m) => m.alexander2) },
  { dutyId: 'alexander-3', difficulty: 'normal', load: () => import('./guides/alexander-3').then((m) => m.alexander3) },
  { dutyId: 'alexander-4', difficulty: 'normal', load: () => import('./guides/alexander-4').then((m) => m.alexander4) },
  { dutyId: 'alexander-5', difficulty: 'normal', load: () => import('./guides/alexander-5').then((m) => m.alexander5) },
  { dutyId: 'alexander-6', difficulty: 'normal', load: () => import('./guides/alexander-6').then((m) => m.alexander6) },
  { dutyId: 'alexander-7', difficulty: 'normal', load: () => import('./guides/alexander-7').then((m) => m.alexander7) },
  { dutyId: 'alexander-8', difficulty: 'normal', load: () => import('./guides/alexander-8').then((m) => m.alexander8) },
  { dutyId: 'alexander-9', difficulty: 'normal', load: () => import('./guides/alexander-9').then((m) => m.alexander9) },
  { dutyId: 'alexander-10', difficulty: 'normal', load: () => import('./guides/alexander-10').then((m) => m.alexander10) },
  { dutyId: 'alexander-11', difficulty: 'normal', load: () => import('./guides/alexander-11').then((m) => m.alexander11) },
  { dutyId: 'alexander-12', difficulty: 'normal', load: () => import('./guides/alexander-12').then((m) => m.alexander12) },
  { dutyId: 'asphodelos-1', difficulty: 'normal', load: () => import('./guides/asphodelos-1').then((m) => m.p1n) },
  { dutyId: 'asphodelos-1', difficulty: 'savage', load: () => import('./guides/asphodelos-1').then((m) => m.p1s) },
  { dutyId: 'bowl-of-embers', difficulty: 'hard', load: () => import('./guides/bowl-of-embers').then((m) => m.bowlOfEmbers) },
  { dutyId: 'howling-eye', difficulty: 'hard', load: () => import('./guides/howling-eye').then((m) => m.howlingEye) },
  { dutyId: 'navel', difficulty: 'hard', load: () => import('./guides/navel').then((m) => m.navel) },
  { dutyId: 'hydra', difficulty: 'normal', load: () => import('./guides/hydra').then((m) => m.hydra) },
  { dutyId: 'whorleater', difficulty: 'hard', load: () => import('./guides/whorleater').then((m) => m.whorleater) },
  { dutyId: 'battle-on-the-big-bridge', difficulty: 'normal', load: () => import('./guides/battle-on-the-big-bridge').then((m) => m.battleOnTheBigBridge) },
  { dutyId: 'striking-tree', difficulty: 'hard', load: () => import('./guides/striking-tree').then((m) => m.strikingTree) },
  { dutyId: 'akh-afah-amphitheatre', difficulty: 'hard', load: () => import('./guides/akh-afah-amphitheatre').then((m) => m.akhAfahAmphitheatre) },
  { dutyId: 'dragons-neck', difficulty: 'normal', load: () => import('./guides/dragons-neck').then((m) => m.dragonsNeck) },
  { dutyId: 'chrysalis', difficulty: 'normal', load: () => import('./guides/chrysalis').then((m) => m.chrysalis) },
  { dutyId: 'battle-in-the-big-keep', difficulty: 'normal', load: () => import('./guides/battle-in-the-big-keep').then((m) => m.battleInTheBigKeep) },
  { dutyId: 'thok-ast-thok', difficulty: 'hard', load: () => import('./guides/thok-ast-thok').then((m) => m.thokAstThok) },
  { dutyId: 'limitless-blue', difficulty: 'hard', load: () => import('./guides/limitless-blue').then((m) => m.limitlessBlue) },
  {
    dutyId: 'singularity-reactor', difficulty: 'normal',
    load: () => import('./guides/singularity-reactor').then((m) => m.singularityReactor),
  },
  {
    dutyId: 'containment-bay-s1t7', difficulty: 'normal',
    load: () => import('./guides/containment-bay-s1t7').then((m) => m.containmentBayS1T7),
  },
  {
    dutyId: 'final-steps-of-faith', difficulty: 'normal',
    load: () => import('./guides/final-steps-of-faith').then((m) => m.finalStepsOfFaith),
  },
  {
    dutyId: 'containment-bay-p1t6', difficulty: 'normal',
    load: () => import('./guides/containment-bay-p1t6').then((m) => m.containmentBayP1T6),
  },
  {
    dutyId: 'containment-bay-z1t9', difficulty: 'normal',
    load: () => import('./guides/containment-bay-z1t9').then((m) => m.containmentBayZ1T9),
  },
  { dutyId: 'royal-menagerie', difficulty: 'normal', load: () => import('./guides/royal-menagerie').then((m) => m.royalMenagerie) },
  { dutyId: 'pool-of-tribute', difficulty: 'normal', load: () => import('./guides/pool-of-tribute').then((m) => m.poolOfTribute) },
  {
    dutyId: 'emanation', difficulty: 'normal',
    load: () => import('./guides/emanation').then((m) => m.emanation),
  },
  {
    dutyId: 'jade-stoa', difficulty: 'normal',
    load: () => import('./guides/jade-stoa').then((m) => m.jadeStoa),
  },
  {
    dutyId: 'wreath-of-snakes', difficulty: 'normal',
    load: () => import('./guides/wreath-of-snakes').then((m) => m.wreathOfSnakes),
  },
  {
    dutyId: 'hells-kier', difficulty: 'normal',
    load: () => import('./guides/hells-kier').then((m) => m.hellsKier),
  },
  {
    dutyId: 'castrum-fluminis', difficulty: 'normal',
    load: () => import('./guides/castrum-fluminis').then((m) => m.castrumFluminis),
  },
  {
    dutyId: 'great-hunt', difficulty: 'normal',
    load: () => import('./guides/great-hunt').then((m) => m.greatHunt),
  },
  {
    dutyId: 'kugane-ohashi', difficulty: 'normal',
    load: () => import('./guides/kugane-ohashi').then((m) => m.kuganeOhashi),
  },
  { dutyId: 'seat-of-sacrifice', difficulty: 'normal', load: () => import('./guides/seat-of-sacrifice').then((m) => m.seatOfSacrifice) },
  { dutyId: 'dancing-plague', difficulty: 'normal', load: () => import('./guides/dancing-plague').then((m) => m.titaniaNormal) },
  { dutyId: 'dancing-plague', difficulty: 'extreme', load: () => import('./guides/dancing-plague').then((m) => m.titaniaEx) },
  {
    dutyId: 'crown-of-the-immaculate',
    difficulty: 'normal',
    load: () => import('./guides/crown-of-the-immaculate').then((m) => m.crownOfTheImmaculate),
  },
  { dutyId: 'dying-gasp', difficulty: 'normal', load: () => import('./guides/dying-gasp').then((m) => m.dyingGasp) },
  { dutyId: 'cinder-drift', difficulty: 'normal', load: () => import('./guides/cinder-drift').then((m) => m.cinderDrift) },
  { dutyId: 'cloud-deck', difficulty: 'normal', load: () => import('./guides/cloud-deck').then((m) => m.cloudDeck) },
  {
    dutyId: 'castrum-marinum',
    difficulty: 'normal',
    load: () => import('./guides/castrum-marinum').then((m) => m.castrumMarinum),
  },
  {
    dutyId: 'the-dark-inside',
    difficulty: 'normal',
    load: () => import('./guides/the-dark-inside').then((m) => m.theDarkInside),
  },
  {
    dutyId: 'the-mothercrystal',
    difficulty: 'normal',
    load: () => import('./guides/the-mothercrystal').then((m) => m.theMothercrystal),
  },
  { dutyId: 'the-final-day', difficulty: 'normal', load: () => import('./guides/the-final-day').then((m) => m.theFinalDay) },
  { dutyId: 'uwu', difficulty: 'ultimate', load: () => import('./guides/uwu').then((m) => m.uwu) },
];
