import { breakpoints } from '../breakpoints.ts'

type BurgerStatus = 'open' | 'closed'

class BurgerMenu extends HTMLElement {
  private _status: BurgerStatus = 'closed'
  private _enabled = false
  private trigger?: HTMLElement
  private panel?: HTMLElement
  private main?: HTMLElement
  private mediaQuery?: MediaQueryList
  private boundOnKeyDown = this.onKeyDown.bind(this)
  private boundOnMediaChange = this.onMediaChange.bind(this)
  private boundOnPageHide = () => this.toggle('closed')

  get status() {
    return this._status
  }

  set status(value: BurgerStatus) {
    if (this._status === value) return
    this._status = value
    this.update()
  }

  get enabled() {
    return this._enabled
  }

  set enabled(value: boolean) {
    if (this._enabled === value) return
    this._enabled = value
    this.update()
  }

  connectedCallback() {
    this.trigger = this.querySelector<HTMLElement>('[data-element="navigation-trigger"]')!
    this.panel = document.querySelector<HTMLElement>('[data-element="navigation-panel"]')!
    this.main = document.querySelector<HTMLElement>('main')!

    if (!this.trigger || !this.panel || !this.main) return

    this.update()

    this.trigger.addEventListener('click', (event: Event) => {
      event.preventDefault()
      if (this._status === 'closed') window.scrollTo(0, 0)
      this.toggle()
    })

    document.addEventListener('keydown', this.boundOnKeyDown)
    // Going back would otherwise restore the page with the menu open.
    window.addEventListener('pagehide', this.boundOnPageHide)

    // The open panel covers the page, so the sidebar gets every click beside the
    // links, and the skip link finds `main` focusable again.
    const content = this.panel.querySelector('[data-element="navigation-content"]')
    this.closest('#sidebar')?.addEventListener('click', (event) => {
      const target = event.target as Element
      if (!this.contains(target) && !content?.contains(target)) this.toggle('closed')
    })

    this.mediaQuery = window.matchMedia(`(width < ${breakpoints.md}px)`)
    this.enabled = this.mediaQuery.matches
    this.mediaQuery.addEventListener('change', this.boundOnMediaChange)
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.boundOnKeyDown)
    window.removeEventListener('pagehide', this.boundOnPageHide)
    this.mediaQuery?.removeEventListener('change', this.boundOnMediaChange)
  }

  toggle(forcedStatus?: BurgerStatus) {
    this.status = forcedStatus ?? (this._status === 'closed' ? 'open' : 'closed')
  }

  private onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape' && this._status === 'open' && this._enabled) {
      this.toggle('closed')
      this.trigger?.focus()
    }
  }

  private onMediaChange(event: MediaQueryListEvent) {
    // A menu left open would show up again once the viewport narrows.
    if (!event.matches) this.toggle('closed')
    this.enabled = event.matches
  }

  private update() {
    if (!this.trigger || !this.panel || !this.main) return

    const isOpen = this._status === 'open'

    this.setAttribute('status', this._status)
    this.setAttribute('enabled', this._enabled ? 'true' : 'false')

    this.trigger.setAttribute('aria-expanded', String(isOpen))
    this.trigger.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen')

    // Mark the panel inert only while the burger menu is enabled, so it keeps
    // focus and pointer events above the mobile breakpoint.
    this.panel.inert = !isOpen && this._enabled
    this.main.inert = isOpen && this._enabled

    this.panel.classList.toggle('is-open', isOpen)
  }
}

export function install() {
  window.customElements.define('burger-menu', BurgerMenu)
}
