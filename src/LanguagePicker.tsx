import { menuText, type MenuLocale } from './publicMenu';
import './public-menu.css';

const languages = [
  { id: 'de', flag: 'de', label: 'DE', name: 'Deutsch' },
  { id: 'en', flag: 'gb', label: 'EN', name: 'English' },
  { id: 'ar', flag: 'sy', label: 'عربي', name: 'العربية' },
] as const;

export function LanguagePicker({ locale, onChange }: { locale: MenuLocale; onChange: (value: MenuLocale) => void }) {
  return <div className="language-picker" role="group" aria-label={menuText(locale, 'languageSwitch')} dir="ltr">
    {languages.map(language => <button key={language.id} type="button" className={locale === language.id ? 'selected' : ''} aria-pressed={locale === language.id} aria-label={language.name} lang={language.id} onClick={() => onChange(language.id)}>
      <img src={`/flags/${language.flag}.svg`} alt="" aria-hidden="true" width="24" height="16" />
      <span>{language.label}</span>
    </button>)}
  </div>;
}
