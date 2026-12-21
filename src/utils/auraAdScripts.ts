export type AuraAdId = 'smile' | 'suites';

export interface AuraAdBeat {
  id: 'hook' | 'proof' | 'offer';
  label: string;
  line: string;
  spokenScript: string;
  sceneImageSrc: string;
  sceneCaption: string;
}

export interface AuraAdCreative {
  id: AuraAdId;
  tabLabel: string;
  adTitle: string;
  objective: string;
  handle: string;
  handleUrl: string;
  duration: string;
  videoSrc?: string;
  voiceStyle: string;
  voiceName: 'Kore' | 'Zephyr' | 'Charon' | 'Puck' | 'Fenrir';
  posterSrc: string;
  posterAlt: string;
  beats: [AuraAdBeat, AuraAdBeat, AuraAdBeat];
}

export const AURA_VIDEO_CREATIVES: AuraAdCreative[] = [
  {
    id: 'smile',
    tabLabel: 'Ad 01: Veneer & Smile Design Authority',
    adTitle: 'The Smile · Bridal Porcelain Veneer Transformation',
    objective: 'Patient Acquisition · @drvictoriadds Reel & Paid Social',
    handle: '@drvictoriadds',
    handleUrl: 'https://www.instagram.com/drvictoriadds/',
    duration: 'Real Reel',
    videoSrc: '/assets/aistudio/45345dr_295360b8.mp4',
    voiceStyle:
      'Calm, poised, luxury female cosmetic dentist speaking directly to camera with New York and Beverly Hills editorial authority',
    voiceName: 'Kore',
    posterSrc: '/assets/aistudio/Screenshot_2026-12-19_at_18.52.18_7e09350f.webp',
    posterAlt:
      'Dr. Victoria Rose Veytsman inside her studio with a patient showcasing aesthetic smile transformation trust',
    beats: [
      {
        id: 'hook',
        label: 'THE HOOK · HEALTH BEFORE AESTHETICS',
        line: 'Opens on a real bridal smile consultation—framing why lasting porcelain aesthetics start with gum health and structural integrity, not rushed cosmetic shortcuts.',
        spokenScript:
          'This patient presented to our practice with the goal of a beautiful smile for her wedding—and even more importantly, a healthy smile.',
        sceneImageSrc: '/assets/aistudio/Screenshot_2026-12-19_at_18.52.18_7e09350f.webp',
        sceneCaption: 'Direct-to-camera authority addressing real clinical foundations first.',
      },
      {
        id: 'proof',
        label: 'THE PROOF · 22 HAND-LAYERED RESTORATIONS',
        line: 'Walks through laser gum recontouring, specialist coordination, and 22 handcrafted porcelain restorations glazed layer-by-layer by her master ceramist.',
        spokenScript:
          'We completed laser gum recontouring, specialist coordination, and twenty-two handcrafted porcelain restorations built layer by layer by our ceramist.',
        sceneImageSrc: '/assets/aistudio/aura_smile_consultation_1797714434316_af5bb6d8.webp',
        sceneCaption: 'Hand-layered ceramic artistry paired with precision clinical prep.',
      },
      {
        id: 'offer',
        label: 'THE RESULT · BEAUTY WHERE YOUR MOUTH IS',
        line: 'Reveals the finished wedding-ready smile side by side with her closing signature—turning high-craft education into inbound consultation demand.',
        spokenScript:
          'The end result was a healthy, luminous wedding smile anchored by Cosmetic Dental Studios clinical standards.',
        sceneImageSrc: '/assets/aistudio/64564746_6160e04e.webp',
        sceneCaption: 'Before-and-after transformation closing with brand signature.',
      },
    ],
  },
  {
    id: 'suites',
    tabLabel: 'Ad 02: Multi-Studio Flagship Expansion',
    adTitle: 'Multi-Studio Flagship Presence & Specialist Model',
    objective: 'Flagship Scale · NYC, Beverly Hills & Dubai Ecosystem',
    handle: '@drvictoriadds',
    handleUrl: 'https://www.instagram.com/drvictoriadds/',
    duration: '0:30 Reel',
    voiceStyle:
      'Warm, conversational, poised female studio founder speaking naturally to camera in an intimate room—relaxed unhurried New York editorial cadence with subtle natural pauses, never rushed or synthetic',
    voiceName: 'Kore',
    posterSrc: '/assets/aistudio/aura_ad_suites_poster_1797714432647.webp',
    posterAlt:
      'Sunlit private marble and smoked oak flagship dental suite designed for bespoke cosmetic care',
    beats: [
      {
        id: 'hook',
        label: 'THE HOOK (0:00–0:04)',
        line: 'Spotlighting the difference between sterile high-volume dental chains and an intimate multi-city luxury studio brand.',
        spokenScript:
          'Scaling luxury cosmetic dentistry across three cities never works through volume clinics or diluted standards.',
        sceneImageSrc: '/assets/aistudio/aura_ad_suites_poster_1797714432647.webp',
        sceneCaption: 'Opening frame contrasting flagship boutique architecture with volume chains.',
      },
      {
        id: 'proof',
        label: 'THE PROOF (0:04–0:18)',
        line: 'Showcasing private architectural suites and unified digital authority spanning Central Park South, Beverly Hills, and Dubai.',
        spokenScript:
          'From Central Park South to Beverly Hills and Dubai, every flagship studio pairs architectural hospitality with pre-qualified patient demand built through consistent authority.',
        sceneImageSrc: '/assets/aistudio/aura_suite_corridor_1797714434068_90708507.webp',
        sceneCaption: 'Repeatable flagship studio aesthetic anchored by incoming brand demand.',
      },
      {
        id: 'offer',
        label: 'THE OFFER & CTA (0:18–0:30)',
        line: 'Inviting aligned specialist talent and discerning aesthetic patients directly into the flagship ecosystem.',
        spokenScript:
          'Explore Cosmetic Dental Studios online and step inside a modern house built on clinical artistry and deliberate commercial structure.',
        sceneImageSrc: '/assets/aistudio/64564746_6160e04e.webp',
        sceneCaption: 'Flagship reception inviting patients and specialist partners.',
      },
    ],
  },
];

export function findAuraAdCreative(adId: string): AuraAdCreative | undefined {
  return AURA_VIDEO_CREATIVES.find((item) => item.id === adId);
}
