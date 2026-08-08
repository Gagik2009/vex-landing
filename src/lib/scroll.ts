/** Плавный скролл к секции по id */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

/** Пункты навигации: используются и в навбаре, и в подвале */
export const NAV_ITEMS = [
  { id: 'story', label: 'История' },
  { id: 'investing', label: 'Инвестиции' },
  { id: 'building', label: 'Разработка' },
  { id: 'advisory', label: 'Консалтинг' },
] as const
