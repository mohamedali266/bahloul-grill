import type { AppUser, OpeningHour, Order, ThemeSettings } from './types';

export { categories, menuItems } from './bahloulMenu';

export const initialOrders: Order[] = [];

export const users: AppUser[] = [
  { id: 'u1', name: 'Ava Reed', email: 'ava@bahloul-grill.test', role: 'admin', restaurant: 'Bahloul Grill HQ', active: true },
  { id: 'u2', name: 'Lena Frost', email: 'lena@bahloul-grill.test', role: 'owner', restaurant: 'Bahloul Grill Mitte', active: true },
  { id: 'u3', name: 'Noah Stein', email: 'noah@bahloul-grill.test', role: 'owner', restaurant: 'Bahloul Grill West', active: false },
];

export const defaultTheme: ThemeSettings = {
  primary: '#a43221',
  accent: '#dc8a35',
  lavender: '#e7bd84',
  background: '#fff6e9',
  surface: '#ffffff',
  text: '#211b33',
  mutedText: '#756a80',
  buttonText: '#ffffff',
  card: '#ffffff',
  border: '#eadff0',
  siteName: 'Bahloul Grill',
  logoText: 'Bahloul Grill',
  logoUrl: '',
  appIconUrl: '',
  faviconUrl: '',
  menuUrl: import.meta.env.VITE_MENU_PUBLIC_URL || window.location.origin,
  socialLinks: [
    { id: 'instagram', platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/majedbahloul/', active: true },
    { id: 'facebook', platform: 'facebook', label: 'Facebook', url: '', active: false },
    { id: 'tiktok', platform: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@grillbahloul1', active: true },
  ],
  phoneCountryCode: '+49',
  phoneNumber: '178 1797146',
  reviewsVisible: true,
  footerCopyright: {
    en: '© 2026 Bahloul Grill. All rights reserved.',
    de: '© 2026 Bahloul Grill. Alle Rechte vorbehalten.',
  },
};

export const openingHours: OpeningHour[] = [
  { day: 'Monday', open: '10:00', close: '22:00', enabled: true },
  { day: 'Tuesday', open: '10:00', close: '22:00', enabled: true },
  { day: 'Wednesday', open: '10:00', close: '22:00', enabled: true },
  { day: 'Thursday', open: '10:00', close: '23:00', enabled: true },
  { day: 'Friday', open: '10:00', close: '00:00', enabled: true },
  { day: 'Saturday', open: '09:00', close: '00:00', enabled: true },
  { day: 'Sunday', open: '09:00', close: '21:00', enabled: true },
];
