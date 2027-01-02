import { useLayoutEffect, useRef } from 'react'
import { projects } from '../data/config'

const turns = [{ logo: 'tachyon', curve: 'Curva Tachyon' }, ...projects]

function measure(svg: SVGSVGElement, cards: HTMLElement[]) {
  const { top, width, height } = svg.getBoundingClientRect()
  const [feature, ...others] = cards.map(card => card.getBoundingClientRect())
  const { left, right } = feature
  const intro = svg.parentElement!.querySelector('.intro')!.getBoundingClientRect()
  const boxes = svg.parentElement!.querySelector('.rows')!.getBoundingClientRect()
  const start = (intro.bottom + feature.top) / 2 - top
  const finish = (boxes.bottom - top + height) / 2
  const path = svg.querySelector('path')!
  const labels = svg.querySelectorAll<SVGTextElement>('.turn')
  const [grid, flag] = svg.querySelectorAll<SVGGElement>('.flag')
  const place = (node: SVGElement, x: number, y: number, angle = 0) =>
    node.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`)

  if (matchMedia('(width < 1280px)').matches) {
    const x = left - 30
    place(grid, x, start)
    place(flag, x, finish)
    path.setAttribute('d', `M${x} ${start} V${finish}`)
    const blocks = [feature, ...others]
    return blocks.map((card, i) => {
      const y = card.top - top - 22
      place(labels[i], card.left + card.width / 2, y)
      // Cuando comparten fila, reparte los pasos en orden de lectura.
      const row = blocks.filter(item => item.top === card.top)
      return y - start + card.height * row.indexOf(card) / row.length
    })
  }

  const startX = left + feature.width / 4
  const endX = right - feature.width / 4
  const room = Math.min(left - 40, 180)
  const exit = left - 32 - room * .2
  const lane = Math.min(exit, left - 46)
  const outer = left - 32 - room
  const radius = (exit - outer) / 2
  const turn = feature.top - top + feature.height / 2
  const approach = (start + 3 * radius + turn) / 2
  const crossing = others[0].top - top - 30
  const bend = Math.min(left - lane, feature.height / 5)
  place(grid, startX, start)
  place(flag, endX, finish)
  place(labels[0], lane + 34, turn, -90)

  // La horquilla vuelve hacia la tarjeta sin entrar en su margen de seguridad.
  const entry = `M${startX} ${start} H${outer + radius}
    a${radius} ${radius} 0 0 0 0 ${2 * radius}
    q${radius} 0 ${radius} ${radius}
    C${exit} ${approach} ${lane} ${approach} ${lane} ${turn}`
  const straight = `${entry} V${crossing - bend} q0 ${bend} ${bend} ${bend}`
  path.setAttribute('d', entry)
  const first = path.getTotalLength()
  path.setAttribute('d', straight)
  const offset = path.getTotalLength() - lane - bend
  const stops = others.map((card, i) => {
    const center = card.left + card.width / 2
    place(labels[i + 1], center, crossing - 34)
    return offset + center
  })

  const outside = width - outer
  const inside = width - exit
  const chicane = (others[0].bottom + boxes.top) / 2 - top
  const shift = Math.min(80, (outside - inside) * .8)
  path.setAttribute('d', `${straight} H${outside - bend} q${bend} 0 ${bend} ${bend}
    V${chicane - shift} C${outside} ${chicane} ${inside} ${chicane} ${inside} ${chicane + shift}
    V${finish - bend} q0 ${bend} ${-bend} ${bend} H${endX}`)
  return [first, ...stops]
}

export function Circuit() {
  const ref = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const svg = ref.current!
    const container = svg.parentElement!
    const cards = Array.from(container.querySelectorAll<HTMLElement>('.featured, .card'))
    const filters = svg.querySelectorAll('filter')
    const path = svg.querySelector('path')!
    const progress = svg.querySelector('.progress')!
    const dot = svg.querySelector('circle')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let stops: number[] = []
    let length = 0
    let frame = 0
    let dirty = true

    function draw() {
      frame = 0
      if (dirty) {
        stops = measure(svg, cards)
        length = path.getTotalLength()
        progress.setAttribute('stroke-dasharray', String(length))
        dirty = false
      }
      const range = document.documentElement.scrollHeight - window.innerHeight
      const fraction = reduced.matches || range <= 0 ? 1 : Math.max(0, Math.min(1, scrollY / range))
      const distance = length * fraction
      progress.setAttribute('stroke-dashoffset', String(length - distance))
      if (!reduced.matches) {
        const { x, y } = path.getPointAtLength(distance)
        dot.setAttribute('transform', `translate(${x} ${y})`)
      }
      cards.forEach((card, i) => {
        const passed = distance >= stops[i]
        card.toggleAttribute('data-passed', passed)
        filters[i].toggleAttribute('data-passed', passed)
      })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function resize() {
      dirty = true
      schedule()
    }
    const observer = new ResizeObserver(resize)
    for (const element of [svg, ...cards, ...container.querySelectorAll('.intro, .rows')]) {
      observer.observe(element)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    reduced.addEventListener('change', schedule)
    container.addEventListener('load', resize, true)
    document.fonts.addEventListener('loadingdone', resize)
    draw()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      reduced.removeEventListener('change', schedule)
      container.removeEventListener('load', resize, true)
      document.fonts.removeEventListener('loadingdone', resize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg className="circuit" ref={ref} aria-hidden="true">
      <defs>
        <path id="lap" />
        <pattern id="checks" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" /><rect x="3" y="3" width="3" height="3" />
        </pattern>
        {turns.map(({ logo }) => (
          <filter key={logo} id={'mint-' + logo} colorInterpolationFilters="sRGB">
            {/* La luminancia conserva los detalles interiores de cada PNG. */}
            <feColorMatrix values=".3 1 .1 0 0  .3 1 .1 0 0  .3 1 .1 0 0  0 0 0 0 1" result="light" />
            <feFlood />
            <feComposite in2="light" operator="arithmetic" k1="1" />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
        ))}
      </defs>
      <use href="#lap" strokeWidth="2" strokeOpacity=".25" />
      <use href="#lap" className="progress" strokeWidth="3" />
      {['Salida', 'Meta'].map(name => (
        <g key={name} className="flag">
          <rect x="-12" y="-6" width="24" height="12" fill="url(#checks)" />
          <text y="4">{name}</text>
        </g>
      ))}
      {turns.map(({ curve }) => (
        <text className="turn" key={curve} textAnchor="middle" dominantBaseline="central">{curve}</text>
      ))}
      <circle r="6" />
    </svg>
  )
}
