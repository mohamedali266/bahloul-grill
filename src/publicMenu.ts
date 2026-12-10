import arabicSource from './arabic-menu.json';
import type { Category, Locale, MenuItem } from './types';
import { t } from './i18n';

export type MenuLocale = Locale | 'ar';

// Arabic labels follow the owner's photographed menu and later explicit naming.
// Descriptions translate the existing menu; an absent description stays absent.
export const arabicItems: Record<string, { name: string; description: string }> = arabicSource.items;
const categoryNames: Record<string, string> = arabicSource.categories;

export function arabicMenuItems(items: MenuItem[]): MenuItem[] {
  return items.map(item => {
    const ar = arabicItems[item.id];
    return ar ? { ...item, name: { ...item.name, en: ar.name }, description: { ...item.description, en: ar.description } } : item;
  });
}

export function arabicCategories(categories: Category[]): Category[] {
  return categories.map(category => ({ ...category, name: { ...category.name, en: categoryNames[category.id] || category.name.en } }));
}

const arabicCopy: Record<string, string> = {
  search: 'ابحث عن صنف أو مشروب أو رقم الصنف', categories: 'الفئات', all: 'الكل',
  languageSwitch: 'اختيار اللغة', close: 'إغلاق', itemNumber: 'رقم الصنف', details: 'تفاصيل الصنف',
  socialMedia: 'تابعنا على', socialLinks: 'حسابات التواصل الاجتماعي', socialLinksCopy: 'تابع أخبار المطعم وعروضه.',
  links: 'روابط', contactAndSocial: 'التواصل مع المطعم', callRestaurant: 'اتصل بالمطعم', openWhatsapp: 'فتح واتساب',
  today: 'اليوم', closedToday: 'مغلق اليوم', viewMenu: 'عرض المنيو', catering: 'مستعدين لتلبية جميع المناسبات',
  contactFrom: 'التواصل من الساعة 10:00 صباحًا', berlinTime: 'اتصال وواتساب · بتوقيت برلين',
  morningShift: 'الشيفت الصباحي', eveningShift: 'الشيفت المسائي',
  noImage: 'الصورة غير متوفرة حاليًا', price: 'السعر', signOut: 'تسجيل الخروج',
};

const extraCopy: Record<string, Record<Locale, string>> = {
  itemNumber: { en: 'Item number', de: 'Artikelnummer' }, details: { en: 'Item details', de: 'Artikeldetails' },
  today: { en: 'Today', de: 'Heute' }, closedToday: { en: 'Closed today', de: 'Heute geschlossen' },
  viewMenu: { en: 'View menu', de: 'Speisekarte ansehen' }, catering: { en: 'Catering for all occasions', de: 'Catering-Service für alle Anlässe' },
  contactFrom: { en: 'Contact from 10:00', de: 'Kontakt ab 10:00 Uhr' }, berlinTime: { en: 'Phone & WhatsApp · Berlin time', de: 'Telefon & WhatsApp · Berliner Zeit' },
  morningShift: { en: 'Morning shift', de: 'Frühschicht' }, eveningShift: { en: 'Evening shift', de: 'Abendschicht' },
  noImage: { en: 'Image not available yet', de: 'Bild noch nicht verfügbar' }, price: { en: 'Price', de: 'Preis' },
};

export function menuText(locale: MenuLocale, key: string): string {
  if (locale === 'ar' && arabicCopy[key]) return arabicCopy[key];
  const base = locale === 'ar' ? 'en' : locale;
  return extraCopy[key]?.[base] || t(base, key);
}
