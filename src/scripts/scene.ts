/**
 * Attributes for an element that is visible between two steps of a scene.
 * The server renders the poster step, which is what shows without JS or with reduced motion.
 */
export const visibleAt = (poster: number, from: number, to = 99) => ({
  'data-from': from,
  'data-to': to,
  'data-on': poster >= from && poster <= to ? '' : undefined,
})
