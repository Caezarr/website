/** next/image does not resize SVGs: serve them as they are. */
export function isSvg(src: string): boolean {
  return /\.svg(\?|$)/i.test(src);
}
