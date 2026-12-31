const root = document.documentElement
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

let isPaused = false
const updaters: (() => void)[] = []
const updateAll = () => updaters.forEach((update) => update())

/**
 * Plays `[data-scene="ms,ms,…"]` in a loop from its poster step while it is on screen.
 * `data-from-start` begins at step 0 instead. `[data-play-from]` buttons jump to a range of steps.
 */
function setupScene(scene: HTMLElement) {
  const durations = scene.dataset.scene!.split(',').map(Number)
  const parts = [...scene.querySelectorAll<HTMLElement>('[data-from]')]
  const buttons = [...scene.querySelectorAll<HTMLButtonElement>('[data-play-from]')]
  const chats = [...scene.querySelectorAll<HTMLElement>('[data-follow]')]
  let step = Number(scene.dataset.poster ?? 0)
  let isVisible = false
  let timer: number | undefined

  /** Scrolls each chat so its last visible message stays in view. */
  const followChats = () => {
    const offsets = chats.map((chat) => {
      const last = [...chat.children]
        .filter((line) => !line.matches('[data-from]:not([data-on])'))
        .pop() as HTMLElement
      return Math.min(0, chat.parentElement!.clientHeight - last.offsetTop - last.offsetHeight - 8)
    })
    chats.forEach((chat, index) => (chat.style.translate = `0 ${offsets[index]}px`))
  }

  const show = (target: number) => {
    step = target
    for (const part of parts) {
      const { from, to } = part.dataset
      part.toggleAttribute('data-on', step >= Number(from) && step <= Number(to))
    }
    for (const button of buttons) {
      const { playFrom, playTo } = button.dataset
      if (step >= Number(playFrom) && step <= Number(playTo)) button.setAttribute('aria-current', 'true')
      else button.removeAttribute('aria-current')
    }
    followChats()
  }
  const canPlay = () => isVisible && !isPaused && !reducedMotion.matches && !document.hidden
  const update = () => {
    window.clearTimeout(timer)
    if (!canPlay()) return
    timer = window.setTimeout(() => {
      show((step + 1) % durations.length)
      update()
    }, durations[step])
  }
  updaters.push(update)

  for (const button of buttons)
    button.addEventListener('click', () => {
      const { playFrom, playTo } = button.dataset
      // Without motion, go straight to how the conversation ends
      show(Number(isPaused || reducedMotion.matches ? playTo : playFrom))
      update()
    })

  if ('fromStart' in scene.dataset && !reducedMotion.matches) show(0)
  else followChats()

  new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting
      update()
    },
    { threshold: 0.3 }
  ).observe(scene)
}

document.querySelectorAll<HTMLElement>('[data-scene]').forEach(setupScene)
document.addEventListener('visibilitychange', updateAll)
reducedMotion.addEventListener('change', updateAll)

const motionToggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]')
motionToggle?.addEventListener('click', () => {
  isPaused = !isPaused
  root.toggleAttribute('data-paused', isPaused)
  motionToggle.setAttribute(
    'aria-label',
    (isPaused ? motionToggle.dataset.play : motionToggle.dataset.pause)!
  )
  updateAll()
})

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      target.toggleAttribute('data-inview', isIntersecting)
      if (isIntersecting) target.setAttribute('data-revealed', '')
    }
  },
  { rootMargin: '0px 0px -10% 0px' }
)
document
  .querySelectorAll('[data-reveal], [data-loop]')
  .forEach((element) => revealObserver.observe(element))

const header = document.querySelector('[data-header]')
const updateHeader = () => header?.toggleAttribute('data-scrolled', scrollY > 8)
addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

const productMenu = document.querySelector<HTMLElement>('[data-product-menu]')
const productButton = productMenu?.querySelector('button')
const setProductMenu = (isOpen: boolean) =>
  productButton?.setAttribute('aria-expanded', String(isOpen))
productButton?.addEventListener('click', () =>
  setProductMenu(productButton.getAttribute('aria-expanded') !== 'true')
)
productMenu?.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') setProductMenu(true)
})
productMenu?.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse') setProductMenu(false)
})
productMenu?.addEventListener('focusout', (event) => {
  if (!productMenu.contains(event.relatedTarget as Node)) setProductMenu(false)
})
productMenu?.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  setProductMenu(false)
  productButton?.focus()
})
productMenu
  ?.querySelectorAll('a')
  .forEach((link) => link.addEventListener('click', () => setProductMenu(false)))

const mobileMenu = document.querySelector<HTMLElement>('#mobile-menu')
mobileMenu
  ?.querySelectorAll('a')
  .forEach((link) => link.addEventListener('click', () => mobileMenu.hidePopover()))

const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
const selectTab = (selected: HTMLButtonElement) => {
  for (const tab of tabs) {
    const isSelected = tab === selected
    tab.setAttribute('aria-selected', String(isSelected))
    tab.tabIndex = isSelected ? 0 : -1
    document.getElementById(tab.getAttribute('aria-controls')!)!.hidden = !isSelected
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab))
  tab.addEventListener('keydown', ({ key }) => {
    const offset = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0
    if (!offset) return
    const target = tabs[(index + offset + tabs.length) % tabs.length]
    selectTab(target)
    target.focus()
  })
})

/** Links such as #campanas point at a tab whose panel may be hidden. */
const openTabFromHash = (hash: string) => {
  const tab = tabs.find((item) => `#${item.dataset.hash}` === hash)
  if (!tab) return
  selectTab(tab)
  document.getElementById('producto')?.scrollIntoView()
}
addEventListener('hashchange', () => openTabFromHash(location.hash))
document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) =>
  link.addEventListener('click', () => {
    if (link.hash === location.hash) openTabFromHash(link.hash)
  })
)
openTabFromHash(location.hash)
