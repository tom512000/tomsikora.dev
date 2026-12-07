import type { Project } from '@/lib/types'
import { projects } from '@/data/projects'

/**
 * Ancres des projets : `#projet-<id>`.
 *
 * Le lien d'un projet est un vrai fragment d'URL, ce qui le rend partageable
 * et utilisable dans un nouvel onglet. La section Projets écoute
 * `hashchange` : elle rend le projet visible (filtre, ligne dépliée) puis
 * défile jusqu'à lui, ce qu'un saut d'ancre natif ne sait pas faire quand
 * la cible est filtrée hors de la liste.
 */
const PREFIX = 'projet-'

export function projectAnchorId(id: string): string {
  return `${PREFIX}${id}`
}

/** Projet visé par un fragment d'URL, s'il existe et n'est pas masqué. */
export function projectFromHash(hash: string): Project | undefined {
  const fragment = decodeURIComponent(hash.replace(/^#/, ''))
  if (!fragment.startsWith(PREFIX)) return undefined
  const id = fragment.slice(PREFIX.length)
  return projects.find((project) => project.id === id)
}

/**
 * Amène un projet à l'écran depuis n'importe quelle section.
 *
 * `pushState` ne déclenche pas `hashchange` – et cliquer deux fois sur le
 * même lien ne change pas le fragment –, d'où l'évènement émis à la main :
 * la section Projets réagit à chaque demande, pas seulement à la première.
 */
export function revealProject(id: string): void {
  const hash = `#${projectAnchorId(id)}`
  if (window.location.hash !== hash) window.history.pushState(null, '', hash)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
