export function menuImageSrcSet(url: string | undefined): string | undefined {
  const base = url?.match(/^(\/menu-images\/bahloul\/catalog-\d{8}\/[^?#]+)\.webp$/)?.[1];
  return base ? `${base}-480.webp 480w, ${base}-768.webp 768w, ${url} 1200w` : undefined;
}
