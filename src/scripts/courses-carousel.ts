function slidesPerPage() {
  if (window.matchMedia("(min-width: 768px)").matches) return 3
  return 1
}

function mountCarousel(
  track: HTMLElement,
  prev: HTMLButtonElement,
  next: HTMLButtonElement,
  pagination: HTMLElement,
  slides: NodeListOf<Element>,
) {
  let page = 0

  function pageCount() {
    return Math.max(1, Math.ceil(slides.length / slidesPerPage()))
  }

  function offsetForPage(index: number) {
    const slide = slides[0]
    if (!(slide instanceof HTMLElement)) return 0

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 32
    const slideWidth = slide.offsetWidth
    return index * slidesPerPage() * (slideWidth + gap)
  }

  function renderPagination() {
    pagination.innerHTML = ""
    const total = pageCount()
    const needsNav = slides.length > slidesPerPage()

    pagination.hidden = !needsNav
    prev.hidden = !needsNav
    next.hidden = !needsNav

    if (!needsNav) return

    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button")
      dot.type = "button"
      dot.className = "courses-carousel__dot"
      dot.setAttribute("aria-label", `Página ${i + 1}`)
      dot.addEventListener("click", () => {
        page = i
        update()
      })
      pagination.append(dot)
    }
  }

  function update() {
    const total = pageCount()
    page = Math.min(page, total - 1)

    track.style.transform = `translateX(-${offsetForPage(page)}px)`

    prev.disabled = page === 0
    next.disabled = page >= total - 1

    for (const [index, dot] of pagination
      .querySelectorAll("button")
      .entries()) {
      dot.setAttribute("aria-current", index === page ? "true" : "false")
    }
  }

  prev.addEventListener("click", () => {
    page = Math.max(0, page - 1)
    update()
  })

  next.addEventListener("click", () => {
    page = Math.min(pageCount() - 1, page + 1)
    update()
  })

  const onResize = () => {
    renderPagination()
    update()
  }

  window.addEventListener("resize", onResize)
  renderPagination()
  update()
}

export function initCoursesCarousels() {
  for (const el of document.querySelectorAll("[data-courses-carousel]")) {
    if (!(el instanceof HTMLElement)) continue
    if (el.dataset.carouselInit === "true") continue

    const track = el.querySelector("[data-carousel-track]")
    const prev = el.querySelector("[data-carousel-prev]")
    const next = el.querySelector("[data-carousel-next]")
    const pagination = el.querySelector("[data-carousel-pagination]")
    const slides = el.querySelectorAll("[data-carousel-slide]")

    if (
      !(track instanceof HTMLElement) ||
      !(prev instanceof HTMLButtonElement) ||
      !(next instanceof HTMLButtonElement) ||
      !(pagination instanceof HTMLElement)
    ) {
      continue
    }

    el.dataset.carouselInit = "true"
    mountCarousel(track, prev, next, pagination, slides)
  }
}

initCoursesCarousels()
document.addEventListener("astro:page-load", initCoursesCarousels)
