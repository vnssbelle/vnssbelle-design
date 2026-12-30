import { useEffect, useRef, useState } from 'react'

/** Which chapter is at the middle of the screen. Put `ref` on the list. */
export function useActiveChapter() {
  const ref = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const items = Array.from(ref.current?.children ?? [])
    // Runs only when a chapter crosses the middle, not on every scroll. It then
    // looks at them all, so jumping past several chapters still ends up right.
    const observer = new IntersectionObserver(
      () => {
        const middle = window.innerHeight / 2
        const passed = items.filter((item) => item.getBoundingClientRect().top <= middle)
        setActive(Math.max(0, passed.length - 1))
      },
      { rootMargin: '-50% 0px' },
    )
    for (const item of items) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return { ref, active }
}
