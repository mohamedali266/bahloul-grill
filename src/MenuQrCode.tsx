import { useEffect, useState } from 'react';
import { Download, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import { t } from './i18n';
import type { Locale } from './types';

export function MenuQrCode({ locale, menuUrl, siteName, onMenuUrlChange }: {
  locale: Locale;
  menuUrl: string;
  siteName: string;
  onMenuUrlChange?: (url: string) => void;
}) {
  const [result, setResult] = useState({ url: '', dataUrl: '', error: false });
  const dataUrl = result.url === menuUrl ? result.dataUrl : '';
  const failed = result.url === menuUrl && result.error;

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      const url = new URL(menuUrl);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Invalid menu URL');
      return QRCode.toDataURL(menuUrl, {
        width: 1024,
        margin: 4,
        errorCorrectionLevel: 'M',
        color: { dark: '#000000', light: '#ffffff' },
      });
    }).then((image) => {
      if (active) setResult({ url: menuUrl, dataUrl: image, error: false });
    }).catch(() => {
      if (active) setResult({ url: menuUrl, dataUrl: '', error: true });
    });
    return () => { active = false; };
  }, [menuUrl]);

  const download = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${siteName.toLowerCase().replace(/\s+/g, '-')}-menu-qr.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <section className="dashboard-card qr-card">
      <div className="section-head">
        <h2>{t(locale, 'qrCode')}</h2>
        <QrCode size={21} aria-hidden="true" />
      </div>
      {dataUrl && <img src={dataUrl} width={1024} height={1024} alt={t(locale, 'qrCode')} />}
      {failed ? (
        <p className="form-error" role="alert">{locale === 'de' ? 'Bitte einen gültigen Menü-Link verwenden.' : 'Use a valid menu link to generate the QR code.'}</p>
      ) : !dataUrl && <p role="status">{locale === 'de' ? 'QR-Code wird erstellt …' : 'Generating QR code …'}</p>}
      <label className="qr-menu-link">
        <span>{locale === 'de' ? 'Menü-Link' : 'Menu link'}</span>
        <input type="url" value={menuUrl} readOnly={!onMenuUrlChange} onChange={(event) => onMenuUrlChange?.(event.target.value)} />
      </label>
      <button type="button" className="small-action full-width" onClick={download} disabled={!dataUrl}>
        <Download size={16} aria-hidden="true" />{t(locale, 'downloadQr')}
      </button>
    </section>
  );
}
