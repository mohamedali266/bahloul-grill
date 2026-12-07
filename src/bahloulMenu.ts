import source from './bahloul-menu.json';
import type { Category, MenuItem } from './types';

export const categories: Category[] = source.categories;
export const menuItems: MenuItem[] = source.items;

export function menuItemNumber(item: MenuItem): string {
  return /^bahloul-menu-(\d+)(?:-|$)/.exec(item.id)?.[1] || String(item.sortOrder);
}
