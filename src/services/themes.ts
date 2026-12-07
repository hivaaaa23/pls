import { ThemePreset } from '../types/settings';

export interface ThemePalette {
  id: ThemePreset;
  nameFa: string;
  primaryHex: string;
  secondaryHex: string;
  deepHex: string;
  surfaceHex: string;
  mistHex: string;
  glowRgba: string;
  borderHex: string;
  primaryBg: string;
  primaryHoverBg: string;
  softBg: string;
  softText: string;
  borderClass: string;
  ringClass: string;
  auraClass: string;
  confettiColors: string[];
}

export const THEME_PALETTES: Record<ThemePreset, ThemePalette> = {
  deepSea: {
    id: 'deepSea',
    nameFa: 'دریای عمیق (پیش‌فرض)',
    primaryHex: '#2F63A0',
    secondaryHex: '#6F94C2',
    deepHex: '#0D1B2A',
    surfaceHex: '#1B263B',
    mistHex: '#E0E1DD',
    glowRgba: 'rgba(65, 90, 119, 0.24)',
    borderHex: 'rgba(119, 141, 169, 0.34)',
    primaryBg: 'bg-[#2F63A0]',
    primaryHoverBg: 'hover:bg-[#1B263B]',
    softBg: 'bg-[#E0E1DD]/80 dark:bg-[#1B263B]/80',
    softText: 'text-[#2F63A0] dark:text-[#6F94C2]',
    borderClass: 'border-[#6F94C2]/35 dark:border-[#2F63A0]/50',
    ringClass: 'focus:ring-[#2F63A0]',
    auraClass: 'bg-[#2F63A0]/28',
    confettiColors: ['#2F63A0', '#6F94C2', '#E0E1DD', '#1B263B'],
  },
  slate: {
    id: 'slate',
    nameFa: 'طوسی آرام ویندوز',
    primaryHex: '#526071',
    secondaryHex: '#7A8A9E',
    deepHex: '#111824',
    surfaceHex: '#1E293B',
    mistHex: '#EAECEF',
    glowRgba: 'rgba(82, 96, 113, 0.22)',
    borderHex: 'rgba(122, 138, 158, 0.3)',
    primaryBg: 'bg-[#526071]',
    primaryHoverBg: 'hover:bg-[#3D4957]',
    softBg: 'bg-slate-200/70 dark:bg-slate-800/70',
    softText: 'text-[#526071] dark:text-[#94A3B8]',
    borderClass: 'border-slate-300/70 dark:border-slate-700/70',
    ringClass: 'focus:ring-slate-500',
    auraClass: 'bg-slate-400/22',
    confettiColors: ['#94a3b8', '#526071', '#cbd5e1'],
  },
  sky: {
    id: 'sky',
    nameFa: 'آبی مه‌آلود',
    primaryHex: '#2B87BE',
    secondaryHex: '#5CAEDB',
    deepHex: '#0E1C28',
    surfaceHex: '#192B3B',
    mistHex: '#E5EEF4',
    glowRgba: 'rgba(74, 124, 155, 0.22)',
    borderHex: 'rgba(123, 166, 191, 0.32)',
    primaryBg: 'bg-[#2B87BE]',
    primaryHoverBg: 'hover:bg-[#1F6A96]',
    softBg: 'bg-[#E5EEF4]/85 dark:bg-[#192B3B]/80',
    softText: 'text-[#2B87BE] dark:text-[#5CAEDB]',
    borderClass: 'border-[#5CAEDB]/35 dark:border-[#2B87BE]/50',
    ringClass: 'focus:ring-[#2B87BE]',
    auraClass: 'bg-[#2B87BE]/25',
    confettiColors: ['#5CAEDB', '#2B87BE', '#E5EEF4'],
  },
  amber: {
    id: 'amber',
    nameFa: 'شنی گرم',
    primaryHex: '#C98A2E',
    secondaryHex: '#E0B060',
    deepHex: '#1D1916',
    surfaceHex: '#2C2621',
    mistHex: '#EFEAE3',
    glowRgba: 'rgba(156, 122, 84, 0.2)',
    borderHex: 'rgba(191, 160, 122, 0.32)',
    primaryBg: 'bg-[#C98A2E]',
    primaryHoverBg: 'hover:bg-[#A06E1F]',
    softBg: 'bg-[#EFEAE3]/85 dark:bg-[#2C2621]/80',
    softText: 'text-[#C98A2E] dark:text-[#E0B060]',
    borderClass: 'border-[#E0B060]/35 dark:border-[#C98A2E]/50',
    ringClass: 'focus:ring-[#C98A2E]',
    auraClass: 'bg-[#C98A2E]/24',
    confettiColors: ['#E0B060', '#C98A2E', '#EFEAE3'],
  },
  violet: {
    id: 'violet',
    nameFa: 'اسطوخودوس مات',
    primaryHex: '#7C5CE0',
    secondaryHex: '#B3A0F5',
    deepHex: '#161522',
    surfaceHex: '#232136',
    mistHex: '#EAE9F2',
    glowRgba: 'rgba(124, 92, 224, 0.22)',
    borderHex: 'rgba(151, 146, 181, 0.32)',
    primaryBg: 'bg-[#7C5CE0]',
    primaryHoverBg: 'hover:bg-[#5E3FC0]',
    softBg: 'bg-[#EAE9F2]/85 dark:bg-[#232136]/80',
    softText: 'text-[#7C5CE0] dark:text-[#B3A0F5]',
    borderClass: 'border-[#B3A0F5]/35 dark:border-[#7C5CE0]/50',
    ringClass: 'focus:ring-[#7C5CE0]',
    auraClass: 'bg-[#7C5CE0]/25',
    confettiColors: ['#B3A0F5', '#7C5CE0', '#EAE9F2'],
  },
  rose: {
    id: 'rose',
    nameFa: 'رز خاکی ملایم',
    primaryHex: '#E0507A',
    secondaryHex: '#F08CA6',
    deepHex: '#1E1417',
    surfaceHex: '#2E1F24',
    mistHex: '#F0E6E8',
    glowRgba: 'rgba(224, 80, 122, 0.2)',
    borderHex: 'rgba(192, 139, 151, 0.32)',
    primaryBg: 'bg-[#E0507A]',
    primaryHoverBg: 'hover:bg-[#B83560]',
    softBg: 'bg-[#F0E6E8]/85 dark:bg-[#2E1F24]/80',
    softText: 'text-[#E0507A] dark:text-[#F08CA6]',
    borderClass: 'border-[#F08CA6]/35 dark:border-[#E0507A]/50',
    ringClass: 'focus:ring-[#E0507A]',
    auraClass: 'bg-[#E0507A]/24',
    confettiColors: ['#F08CA6', '#E0507A', '#F0E6E8'],
  },
};

export interface CharacterSkinPreset {
  id: 'blue' | 'green' | 'teal' | 'violet' | 'rose' | 'gold';
  nameFa: string;
  hueDeg: number;
  swatchHex: string;
  proOnly?: boolean;
}

export const CHARACTER_SKIN_PRESETS: CharacterSkinPreset[] = [
  { id: 'blue', nameFa: 'آبی اصلی', hueDeg: 0, swatchHex: '#4E79A7' },
  { id: 'green', nameFa: 'سبز زمردی', hueDeg: -108, swatchHex: '#4D9375' },
  { id: 'teal', nameFa: 'فیروزه‌ای', hueDeg: -50, swatchHex: '#4B93A1' },
  { id: 'violet', nameFa: 'بنفش', hueDeg: 55, swatchHex: '#7B74A6', proOnly: true },
  { id: 'rose', nameFa: 'مرجانی', hueDeg: 120, swatchHex: '#AD6E84', proOnly: true },
  { id: 'gold', nameFa: 'طلایی', hueDeg: 175, swatchHex: '#B5894C', proOnly: true },
];

export function getThemePalette(
  preset: ThemePreset | string = 'deepSea',
  customHex?: string
): ThemePalette {
  const base = THEME_PALETTES[preset as ThemePreset] || THEME_PALETTES.deepSea;
  if (customHex && /^#[0-9A-Fa-f]{6}$/.test(customHex)) {
    return {
      ...base,
      primaryHex: customHex,
      secondaryHex: customHex,
    };
  }
  return base;
}
