/**
 * Image library.
 *
 * Every entry is an Unsplash photo id (not a full URL) so that <SmartImage>
 * can build a width-appropriate srcSet instead of shipping one huge file to
 * every viewport. Anything that is not a `photo-…` id is passed through
 * untouched, so local files in /public work the same way.
 */

export const IMG = {
  // --- audio ---------------------------------------------------------------
  headphonesYellow: "photo-1505740420928-5e560c06d30e",
  headphonesWhite: "photo-1546435770-a3e426bf472b",
  headphonesRetro: "photo-1484704849700-f032a568e944",
  headphonesOnEar: "photo-1583394838336-acd977736f90",
  headphonesDark: "photo-1618366712010-f4ae9c647dcb",
  headphonesBeats: "photo-1487215078519-e21cc028cb29",
  headphonesPink: "photo-1524678606370-a47ad25cb82a",
  headphonesRose: "photo-1613040809024-b4ef7ba99bc3",
  headphonesDesk: "photo-1550009158-9ebf69173e03",
  overEarSilver: "photo-1609081219090-a6d81d3085bf",
  budsCases: "photo-1590658268037-6bf12165a8df",
  budsWhite: "photo-1572569511254-d8f925fe2cbb",
  budsCase: "photo-1600294037681-c80b4cb5b434",
  speakerPortable: "photo-1608043152269-423dbba4e7e1",

  // --- smartphones ---------------------------------------------------------
  phoneProBack: "photo-1592750475338-74b7b21085ab",
  phoneNeon: "photo-1512499617640-c74ae3a79d37",
  phoneInHand: "photo-1510557880182-3d4d3cba35a5",
  phoneOnCloth: "photo-1580910051074-3eb694886505",
  phoneOnLaptop: "photo-1511707171634-5f897ff02aa9",
  phoneOutdoor: "photo-1523206489230-c012c64b2b48",
  phoneLock: "photo-1601784551446-20c9e07cdbdb",
  phoneGold: "photo-1555375771-14b2a63968a9",
  phoneCameraMacro: "photo-1574944985070-8f3ebc6b79d2",
  phoneAndroid: "photo-1598327105666-5b89351aff97",
  phoneDesk: "photo-1546027658-7aa750153465",

  // --- laptops -------------------------------------------------------------
  laptopDark: "photo-1541807084-5c52b6b3adef",
  laptopSpectrum: "photo-1517336714731-489689fd1ca8",
  laptopWood: "photo-1496181133206-80ce9b88a853",
  laptopSilver: "photo-1611186871348-b1ce696e52c9",
  laptopGlow: "photo-1531297484001-80022131f5a1",
  laptopColor: "photo-1593642632823-8f785ba67e45",
  laptopDeskDark: "photo-1588872657578-7efd1f1555ed",
  laptopTopDown: "photo-1629131726692-1accd0c53ce0",

  // --- tablets -------------------------------------------------------------
  tabletStylus: "photo-1544244015-0df4b3ffc6b0",
  tabletHands: "photo-1561154464-82e9adf32764",
  tabletPair: "photo-1585790050230-5dd28404ccb9",
  tabletCasual: "photo-1633113093730-47449a1a9c6e",

  // --- gaming --------------------------------------------------------------
  consoleWhite: "photo-1606813907291-d86efa9b94db",
  consoleDark: "photo-1621259182978-fbf93132d53d",
  controllerWhite: "photo-1606144042614-b2417e99c4e3",
  controllerHands: "photo-1493711662062-fa541adb3fc8",
  gamingRoom: "photo-1593305841991-05c297ba4575",
  gamingDesk: "photo-1625842268584-8f3296236761",
  gamingKeyboard: "photo-1636036824578-d0d300a4effb",
  gamerLowLight: "photo-1542751371-adc38448a05e",
  retroConsoles: "photo-1550745165-9bc0b252726f",

  // --- cameras -------------------------------------------------------------
  dslrLenses: "photo-1516035069371-29a1b244cc32",
  dslrWhite: "photo-1502920917128-1aa500764cbd",
  instantCamera: "photo-1526170375885-4d8ecf77b99f",
  drone: "photo-1473968512647-3e447244af8f",

  // --- smart home ----------------------------------------------------------
  homeStack: "photo-1558089687-f282ffcbc126",
  speakerFabric: "photo-1543512214-318c7553f230",
  puckSpeaker: "photo-1518444065439-e933c06ce9cd",
  miniSpeaker: "photo-1519558260268-cde7e03a0152",

  // --- accessories & wearables --------------------------------------------
  watchWrist: "photo-1434493789847-2f02dc6ca35d",
  watchWhite: "photo-1523275335684-37898b6baf30",
  watchBlack: "photo-1617043786394-f977fa12eddf",
  watchDisplay: "photo-1579586337278-3befd40fd17a",
  keyboardSlim: "photo-1587829741301-dc798b83add3",
  keycaps: "photo-1595044426077-d36d9236d54a",
  mouseWhite: "photo-1527864550417-7fd91fc51a46",
  mouseBlack: "photo-1615663245857-ac93bb7c39e7",

  // --- editorial / texture -------------------------------------------------
  flatlayApple: "photo-1491933382434-500287f9b54b",
  flatlayDesk: "photo-1516131206008-dd041a9764fd",
  silicon: "photo-1600003263720-95b45a4035d5",
  automaton: "photo-1527430253228-e93688616381",
} as const;

const UNSPLASH = "https://images.unsplash.com/";

/** Widths we ever request. Kept short — every extra width is another cache miss. */
export const IMAGE_WIDTHS = [480, 768, 1080, 1440, 1920] as const;

export function isRemoteId(src: string) {
  return src.startsWith("photo-");
}

export function imageUrl(src: string, width: number, quality = 72) {
  if (!isRemoteId(src)) return src;
  return `${UNSPLASH}${src}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function imageSrcSet(src: string, quality = 72) {
  if (!isRemoteId(src)) return undefined;
  return IMAGE_WIDTHS.map((w) => `${imageUrl(src, w, quality)} ${w}w`).join(", ");
}

/** Tiny blurred stand-in used while the real file streams in. */
export function imagePlaceholder(src: string) {
  if (!isRemoteId(src)) return undefined;
  return `${UNSPLASH}${src}?auto=format&fit=crop&w=24&q=20&blur=40`;
}
