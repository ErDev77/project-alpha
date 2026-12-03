'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import type { PointerState } from './GlassScene'

// three.js подгружается отдельно и только в браузере — первый экран не тормозит.
const GlassScene = dynamic(() => import('./GlassScene'), { ssr: false })

export default function GlassArt({ className = '' }: { className?: string }) {
	const wrap = useRef<HTMLDivElement>(null)
	const pointer = useRef<PointerState>({ x: 0, y: 0, active: false })
	const [visible, setVisible] = useState(true)

	useEffect(() => {
		const el = wrap.current
		if (!el) return

		// Когда блок ушёл за экран, рендер останавливается
		const io = new IntersectionObserver(([entry]) =>
			setVisible(entry.isIntersecting),
		)
		io.observe(el)

		// На телефонах курсора нет — стекло просто медленно вращается
		const hasHover = window.matchMedia('(hover: hover)').matches
		const onMove = (e: PointerEvent) => {
			pointer.current.x = e.clientX
			pointer.current.y = e.clientY
			pointer.current.active = true
		}
		const onLeave = () => {
			pointer.current.active = false
		}
		if (hasHover) {
			window.addEventListener('pointermove', onMove, { passive: true })
			document.documentElement.addEventListener('pointerleave', onLeave)
		}

		return () => {
			io.disconnect()
			window.removeEventListener('pointermove', onMove)
			document.documentElement.removeEventListener('pointerleave', onLeave)
		}
	}, [])

	return (
		<div ref={wrap} aria-hidden className={className}>
			<GlassScene pointer={pointer} visible={visible} />
		</div>
	)
}
