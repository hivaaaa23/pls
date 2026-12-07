import { dateToJalali, JALALI_MONTHS } from './jalali';
import { getLang } from './lang';

export interface JalaliOccasion {
  key: string;
  titleFa: string;
  titleEn: string;
  greetingFa: string;
  greetingEn: string;
  emoji: string;
}

const FIXED_OCCASIONS: Array<{ jm: number; jd: number; item: JalaliOccasion }> = [
  {
    jm: 1,
    jd: 1,
    item: {
      key: 'nowruz-1',
      titleFa: 'عید نوروز',
      titleEn: 'Nowruz',
      greetingFa: 'نوروز مبارک! سال نو پر از آرامش، حال خوب و موفقیت برات باشه 🌱',
      greetingEn: 'Happy Nowruz! Wishing you a calm and bright new year.',
      emoji: '🌱',
    },
  },
  {
    jm: 1,
    jd: 2,
    item: {
      key: 'nowruz-2',
      titleFa: 'نوروز',
      titleEn: 'Nowruz',
      greetingFa: 'روزهای بهاریت بخیر! امسال کنار هم هدف‌های قشنگت رو تیک می‌زنیم ✨',
      greetingEn: 'Happy spring days! Let us reach your goals together.',
      emoji: '🌸',
    },
  },
  {
    jm: 1,
    jd: 3,
    item: {
      key: 'nowruz-3',
      titleFa: 'نوروز',
      titleEn: 'Nowruz',
      greetingFa: 'بهارت سرشار از انرژی و سلامتی! یه لیوان آب و یه لبخند یادت نره 🌸',
      greetingEn: 'Spring cheers! Stay hydrated and smiling today.',
      emoji: '🌸',
    },
  },
  {
    jm: 1,
    jd: 4,
    item: {
      key: 'nowruz-4',
      titleFa: 'نوروز',
      titleEn: 'Nowruz',
      greetingFa: 'عیدت همچنان مبارک! با آرامش و نظم شروع کنیم 🌿',
      greetingEn: 'Happy Nowruz holidays! Calm and steady progress.',
      emoji: '🌿',
    },
  },
  {
    jm: 1,
    jd: 13,
    item: {
      key: 'sizdah',
      titleFa: 'روز طبیعت (سیزده‌بدر)',
      titleEn: 'Nature Day',
      greetingFa: 'سیزده‌بدر مبارک! امروز حتماً یه هوای تازه بخور و از مانیتور فاصله بگیر 🌿',
      greetingEn: 'Happy Nature Day! Take a breath of fresh air away from the screen.',
      emoji: '🌿',
    },
  },
  {
    jm: 2,
    jd: 12,
    item: {
      key: 'teacher',
      titleFa: 'روز معلم',
      titleEn: "Teacher's Day",
      greetingFa: 'روز معلم مبارک! قدردان تمام آدم‌هایی که مسیر یادگیری رو روشن می‌کنن 📚',
      greetingEn: "Happy Teacher's Day!",
      emoji: '📚',
    },
  },
  {
    jm: 6,
    jd: 31,
    item: {
      key: 'autumn-eve',
      titleFa: 'آستانه پاییز و مهر',
      titleEn: 'Autumn Eve',
      greetingFa: 'فردا مهر شروع می‌شه! یه برنامه‌ی سبک و تمیز برای پاییز بچینیم 🍂',
      greetingEn: 'Autumn starts tomorrow! Time for a fresh plan.',
      emoji: '🍂',
    },
  },
  {
    jm: 7,
    jd: 1,
    item: {
      key: 'mehr-1',
      titleFa: 'آغاز پاییز و فصل یادگیری',
      titleEn: 'First of Mehr',
      greetingFa: 'اول مهر و شروع پاییز مبارک! با تمرکز و آرامش بریم جلو 🎒🍂',
      greetingEn: 'Happy first day of autumn! Focus and calm ahead.',
      emoji: '🍂',
    },
  },
  {
    jm: 8,
    jd: 13,
    item: {
      key: 'student-hs',
      titleFa: 'روز دانش‌آموز',
      titleEn: "School Student's Day",
      greetingFa: 'روز دانش‌آموز مبارک! هر قدم کوچیک امروز آینده‌ت رو می‌سازه ✏️',
      greetingEn: "Happy Student's Day!",
      emoji: '✏️',
    },
  },
  {
    jm: 9,
    jd: 16,
    item: {
      key: 'student-uni',
      titleFa: 'روز دانشجو',
      titleEn: "University Student's Day",
      greetingFa: 'روز دانشجو مبارک! خسته نباشی، امروزم کنارتم برای تمرکز و درس 🎓☕',
      greetingEn: "Happy University Student's Day! Let's focus together.",
      emoji: '🎓',
    },
  },
  {
    jm: 9,
    jd: 30,
    item: {
      key: 'yalda',
      titleFa: 'شب یلدا',
      titleEn: 'Yalda Night',
      greetingFa: 'یلدا مبارک! طولانی‌ترین شب سال کنار چای، انار و آرامش دلت گرم باشه 🍉🕯️',
      greetingEn: 'Happy Yalda Night! Warm wishes on the longest night of the year.',
      emoji: '🍉',
    },
  },
  {
    jm: 12,
    jd: 5,
    item: {
      key: 'engineer',
      titleFa: 'روز مهندس',
      titleEn: "Engineer's Day",
      greetingFa: 'روز مهندس مبارک! ایده‌هات همیشه دقیق و کد و پروژه‌هات بی‌باگ باشه ⚙️💡',
      greetingEn: "Happy Engineer's Day! Keep building great things.",
      emoji: '⚙️',
    },
  },
  {
    jm: 12,
    jd: 29,
    item: {
      key: 'year-end',
      titleFa: 'روزهای پایانی سال',
      titleEn: 'End of Year',
      greetingFa: 'نزدیک تحویل ساله! کارهای مونده رو آروم و بی‌استرس ببند 🌸',
      greetingEn: 'Almost New Year! Wrap up calmly.',
      emoji: '🌸',
    },
  },
];

export function getTodayJalaliOccasion(date: Date = new Date()): JalaliOccasion | null {
  const j = dateToJalali(date);
  const found = FIXED_OCCASIONS.find((o) => o.jm === j.jm && o.jd === j.jd);
  if (found) return found.item;

  // Chaharshanbe Suri (last Tuesday evening / Wednesday of Esfand)
  if (j.jm === 12 && j.jd >= 22 && j.jd <= 29 && j.weekdayIndex === 3) {
    return {
      key: 'chaharshanbe-suri',
      titleFa: 'چهارشنبه‌سوری',
      titleEn: 'Chaharshanbe Suri',
      greetingFa: 'چهارشنبه‌سوری پیشاپیش مبارک! امشب دلت شاد و تنت سالم 🔥✨',
      greetingEn: 'Happy Chaharshanbe Suri! Stay safe and joyful.',
      emoji: '🔥',
    };
  }

  // Final days of Esfand
  if (j.jm === 12 && j.jd >= 26) {
    return {
      key: 'esfand-end',
      titleFa: `آخرهای ${JALALI_MONTHS[11]}`,
      titleEn: 'Spring approaching',
      greetingFa: 'بوی بهار و عید میاد! با انرژی خوب سال رو تموم کن 🌸',
      greetingEn: 'Spring is right around the corner!',
      emoji: '🌷',
    };
  }

  return null;
}

export function getOccasionText(occ: JalaliOccasion, field: 'title' | 'greeting'): string {
  const isEn = getLang() === 'en';
  if (field === 'title') return isEn ? occ.titleEn : occ.titleFa;
  return isEn ? occ.greetingEn : occ.greetingFa;
}
