import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { euro } from './orderLogic';
import { menuItemNumber } from './bahloulMenu';
import { menuText, type MenuLocale } from './publicMenu';
import type { Locale, MenuItem } from './types';
import './public-menu.css';

export function MenuItemDialog({ item, locale, menuLocale, origin, onClose }: {
  item: MenuItem; locale: Locale; menuLocale: MenuLocale; origin: HTMLElement | null; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLElement>(null);
  const closeAction = useRef<() => void>(() => undefined);
  const [imageFailed, setImageFailed] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const card = panel.current!;
    const theme = window.getComputedStyle(origin?.closest('.app') || document.documentElement);
    for (const name of ['--primary', '--accent', '--background', '--surface', '--text', '--border', '--button-text']) {
      element.style.setProperty(name, theme.getPropertyValue(name));
    }
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const padding = parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${padding + scrollbar}px`;
    element.showModal();
    let disposed = false;
    let closing = false;
    let closeRequested = false;
    let animation: Animation | undefined;
    const token = `menu-item-${item.id}-${Date.now()}`;
    const previousState = window.history.state;
    window.history.pushState({ ...previousState, menuItemDialog: token }, '');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const transformFromOrigin = () => {
      const end = card.getBoundingClientRect();
      const start = origin?.isConnected ? origin.getBoundingClientRect() : null;
      if (!start || start.bottom <= 0 || start.top >= window.innerHeight || !start.width || !end.width) return 'scale(0.96)';
      return `translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${start.width / end.width}, ${start.height / end.height})`;
    };
    const from = transformFromOrigin();
    animation = card.animate([{ transform: from, opacity: 0.45, borderRadius: '24px' }, { transform: 'none', opacity: 1 }], {
      duration: reducedMotion ? 0 : 380, easing: 'cubic-bezier(.22,1,.36,1)',
    });
    const finish = () => {
      if (disposed) return;
      element.close();
      onClose();
      if (origin?.isConnected) origin.focus({ preventScroll: true });
    };
    const dismiss = () => {
      if (closing || disposed) return;
      closing = true;
      animation?.cancel();
      element.dataset.closing = 'true';
      animation = card.animate([{ transform: 'none', opacity: 1 }, { transform: transformFromOrigin(), opacity: 0 }], {
        duration: reducedMotion ? 0 : 280, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards',
      });
      void animation.finished.then(finish).catch(() => undefined);
    };
    const requestClose = () => {
      if (closing || disposed || closeRequested) return;
      closeRequested = true;
      if (window.history.state?.menuItemDialog === token) window.history.back();
      else dismiss();
    };
    closeAction.current = requestClose;
    const onPopState = () => dismiss();
    const onCancel = (event: Event) => { event.preventDefault(); requestClose(); };
    window.addEventListener('popstate', onPopState);
    element.addEventListener('cancel', onCancel);
    return () => {
      disposed = true;
      animation?.cancel();
      window.removeEventListener('popstate', onPopState);
      element.removeEventListener('cancel', onCancel);
      if (window.history.state?.menuItemDialog === token) window.history.replaceState(previousState, '');
      element.close();
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
    // Each mounted dialog owns one history entry and one animation lifecycle.
    // Item and locale changes only update its content, without replaying entry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(<dialog ref={dialog} className="item-detail-dialog" dir={menuLocale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="item-detail-title" onClick={event => { if (event.target === event.currentTarget) closeAction.current(); }}>
    <article ref={panel} className="item-detail-panel">
      <button type="button" className="item-detail-close" autoFocus onClick={() => closeAction.current()} aria-label={menuText(menuLocale, 'close')}><X size={22} /></button>
      <div className="item-detail-image">
        {item.imageUrl && !imageFailed
          ? <img src={item.imageUrl} alt={item.name[locale]} decoding="async" onError={() => setImageFailed(true)} />
          : <span>{menuText(menuLocale, 'noImage')}</span>}
      </div>
      <div className="item-detail-content">
        <span className="item-detail-eyebrow">{menuText(menuLocale, 'details')} · <bdi>{menuItemNumber(item)}</bdi></span>
        <h2 id="item-detail-title">{item.name[locale]}</h2>
        {item.description[locale].split('__offer_meta__:')[0].trim() && <p className="item-detail-description">{item.description[locale].split('__offer_meta__:')[0].trim()}</p>}
        {item.badge?.[locale] && <p>{item.badge[locale]}</p>}
        <div className="item-detail-price"><span>{menuText(menuLocale, 'price')}</span><strong dir="ltr">{euro.format(item.price)}</strong></div>
        {item.sizes?.filter(size => size.available).map(size => <div key={size.id} className="item-detail-size"><span>{size.name[locale]}</span><strong dir="ltr">{euro.format(size.price)}</strong></div>)}
      </div>
    </article>
  </dialog>, document.body);
}
