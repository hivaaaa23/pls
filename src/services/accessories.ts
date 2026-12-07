import { getLang } from './lang';

export type AccessoryId = 'scarf';

export interface AccessoryInfo {
  id: AccessoryId;
  nameFa: string;
  nameEn: string;
  emoji: string;
  /** days of regular-break streak needed (or...) */
  needStreak: number;
  /** ...total finished pomodoro sessions needed */
  needPomodoros: number;
}

/** جایزه‌هایی که با استریک استراحت منظم یا تعداد پومودوروهای کامل‌شده باز می‌شوند. */
export const ACCESSORIES: AccessoryInfo[] = [
  { id: 'scarf', nameFa: 'شال گردن', nameEn: 'Scarf', emoji: '🧣', needStreak: 7, needPomodoros: 25 },
];

export function earnedAccessoryIds(streak: number, totalPomodoros: number): AccessoryId[] {
  return ACCESSORIES.filter((a) => streak >= a.needStreak || totalPomodoros >= a.needPomodoros).map(
    (a) => a.id
  );
}

export function accessoryName(id: string): string {
  const a = ACCESSORIES.find((x) => x.id === id);
  if (!a) return id;
  return getLang() === 'en' ? a.nameEn : a.nameFa;
}

/** نسخه‌ی رایگان: هر بار فقط یک لوازم. پرو: همه با هم. */
export function limitEquipped(equipped: string[], isPro: boolean): string[] {
  return isPro ? equipped : equipped.slice(0, 1);
}
