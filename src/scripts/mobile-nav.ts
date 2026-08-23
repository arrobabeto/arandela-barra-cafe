export function initMobileNav() {
  for (const root of document.querySelectorAll("[data-mobile-nav]")) {
    if (!(root instanceof HTMLDetailsElement)) continue
    if (root.dataset.init === "true") continue
    root.dataset.init = "true"

    root.addEventListener("toggle", () => {
      if (!root.open) return
      const onPointer = (event: PointerEvent) => {
        if (event.target instanceof Node && root.contains(event.target)) return
        root.open = false
        document.removeEventListener("pointerdown", onPointer)
      }
      document.addEventListener("pointerdown", onPointer)
    })

    for (const link of root.querySelectorAll("[data-mobile-nav-link]")) {
      link.addEventListener("click", () => {
        root.open = false
      })
    }
  }
}

initMobileNav()
document.addEventListener("astro:page-load", initMobileNav)
