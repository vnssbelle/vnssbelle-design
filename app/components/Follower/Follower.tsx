import { useEffect, useRef, useState } from 'react'
import { Icon } from '../Icon/Icon'
import styles from './Follower.module.css'

const welcome =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/**
 * A spark that trails the mouse, and shows the `data-follow` text of whatever
 * is under it. Decoration only: the normal pointer stays, and it never carries
 * information that isn't also on the page.
 */
export function Follower() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')

  useEffect(() => {
    const query = matchMedia(welcome)
    const target = { x: 0, y: 0 }
    const now = { x: 0, y: 0 }
    let shown = false
    let frame = 0

    const draw = () => {
      now.x += (target.x - now.x) * 0.2
      now.y += (target.y - now.y) * 0.2
      if (ref.current) ref.current.style.translate = `${now.x}px ${now.y}px`
      const moving = Math.hypot(target.x - now.x, target.y - now.y) > 0.2
      frame = moving ? requestAnimationFrame(draw) : 0
    }
    const hide = () => {
      shown = false
      setVisible(false)
    }
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !query.matches) return hide()
      target.x = event.clientX
      target.y = event.clientY
      // Appear beside the pointer, rather than flying in from a corner.
      if (!shown) Object.assign(now, target)
      shown = true
      setVisible(true)
      const under = event.target instanceof Element && event.target.closest('[data-follow]')
      setLabel((under && under.getAttribute('data-follow')) || '')
      frame ||= requestAnimationFrame(draw)
    }
    // Scrolling moves the page under a still pointer, so the label may be wrong.
    const clear = () => setLabel('')

    addEventListener('pointermove', follow)
    addEventListener('scroll', clear, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', follow)
      removeEventListener('scroll', clear)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [])

  return (
    <div ref={ref} className={styles.follower} data-visible={visible || undefined} aria-hidden="true">
      <Icon name="spark" />
      {label && <span className={styles.label}>{label}</span>}
    </div>
  )
}
