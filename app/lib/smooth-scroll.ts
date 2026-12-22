/**
 * Call when a link to a section is pressed. Glides there if the section is on
 * this page and motion is welcome. Changing pages should stay instant, which is
 * why this is not simply `scroll-behavior: smooth` in the CSS.
 */
export function glideToSection(to: string) {
  const { pathname, hash } = new URL(to, window.location.href)
  if (!hash || pathname !== window.location.pathname) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { style } = document.documentElement
  style.scrollBehavior = 'smooth'
  setTimeout(() => {
    style.scrollBehavior = ''
  }, 1000)
}
