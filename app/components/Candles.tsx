'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

// Объёмные глянцевые «цилиндры-свечи». За курсором ездит пятно света:
// чёрные свечи под ним светлеют, «стеклянные» — темнеют.
type Tone = 'black' | 'glass'
type Candle = {
	x: number
	wick: [number, number]
	body: [number, number]
	tone: Tone
}

const VIEW_W = 380
const VIEW_H = 720
const RX = 42 // половина ширины цилиндра
const RY = 14 // «наклон» эллипса крышки — чем больше, тем сильнее видно сверху
const SPOT_R = 170 // радиус пятна света
const OFF = -1000 // за пределами картинки = света нет

const SETS: Record<'left' | 'right', Candle[]> = {
	left: [
		{ x: 60, wick: [330, 650], body: [410, 580], tone: 'black' },
		{ x: 170, wick: [220, 560], body: [290, 490], tone: 'glass' },
		{ x: 280, wick: [90, 470], body: [170, 390], tone: 'black' },
	],
	right: [
		{ x: 90, wick: [130, 440], body: [200, 360], tone: 'glass' },
		{ x: 200, wick: [250, 620], body: [320, 540], tone: 'black' },
		{ x: 310, wick: [390, 700], body: [470, 640], tone: 'glass' },
	],
}

// Контур цилиндра: прямые бока + эллиптическое дно
const bodyPath = (cx: number, top: number, bottom: number) =>
	`M${cx - RX} ${top} L${cx - RX} ${bottom} A${RX} ${RY} 0 0 0 ${cx + RX} ${bottom} L${cx + RX} ${top} Z`

type Props = { side: 'left' | 'right'; className?: string }

export default function Candles({ side, className = '' }: Props) {
	const id = `candles-${side}`
	const svgRef = useRef<SVGSVGElement>(null)
	const lightRef = useRef<SVGRadialGradientElement>(null)
	const darkRef = useRef<SVGRadialGradientElement>(null)

	useEffect(() => {
		// На телефонах курсора нет — эффект не нужен
		if (!window.matchMedia('(hover: hover)').matches) return

		const svg = svgRef.current
		const gradients = [lightRef.current, darkRef.current]
		if (!svg || gradients.some(g => !g)) return

		const target = { x: OFF, y: OFF }
		const current = { x: OFF, y: OFF }
		const pointer = { x: 0, y: 0, active: false }
		let raf = 0

		const apply = () => {
			for (const g of gradients) {
				g!.setAttribute('cx', String(current.x))
				g!.setAttribute('cy', String(current.y))
				g!.setAttribute('fx', String(current.x))
				g!.setAttribute('fy', String(current.y))
			}
		}

		const tick = () => {
			current.x += (target.x - current.x) * 0.15
			current.y += (target.y - current.y) * 0.15
			apply()
			const settled =
				Math.abs(target.x - current.x) < 0.3 &&
				Math.abs(target.y - current.y) < 0.3
			raf = settled ? 0 : requestAnimationFrame(tick)
		}

		const aim = () => {
			const r = svg.getBoundingClientRect()
			const k = VIEW_W / r.width
			target.x = (pointer.x - r.left) * k
			target.y = (pointer.y - r.top) * k
			if (current.x === OFF) {
				current.x = target.x
				current.y = target.y
			}
			if (!raf) raf = requestAnimationFrame(tick)
		}

		const onMove = (e: PointerEvent) => {
			pointer.x = e.clientX
			pointer.y = e.clientY
			pointer.active = true
			aim()
		}
		const onScroll = () => pointer.active && aim()
		const onLeave = () => {
			pointer.active = false
			target.x = target.y = current.x = current.y = OFF
			apply()
		}

		window.addEventListener('pointermove', onMove, { passive: true })
		window.addEventListener('scroll', onScroll, { passive: true })
		document.documentElement.addEventListener('pointerleave', onLeave)
		return () => {
			window.removeEventListener('pointermove', onMove)
			window.removeEventListener('scroll', onScroll)
			document.documentElement.removeEventListener('pointerleave', onLeave)
			cancelAnimationFrame(raf)
		}
	}, [])

	return (
		<svg
			ref={svgRef}
			aria-hidden
			viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
			fill='none'
			className={className}
		>
			<defs>
				{/* Чёрный цилиндр: свет слева, тёмная середина, тонкий контровой свет справа */}
				<linearGradient id={`${id}-black`} x1='0' y1='0' x2='1' y2='0'>
					<stop offset='0' stopColor='#000' />
					<stop offset='0.22' stopColor='#47474b' />
					<stop offset='0.42' stopColor='#0b0b0c' />
					<stop offset='0.82' stopColor='#000' />
					<stop offset='1' stopColor='#2a2a2d' />
				</linearGradient>
				<linearGradient id={`${id}-black-cap`} x1='0' y1='0' x2='1' y2='1'>
					<stop offset='0' stopColor='#77777c' />
					<stop offset='1' stopColor='#1a1a1c' />
				</linearGradient>
				<linearGradient id={`${id}-glass`} x1='0' y1='0' x2='1' y2='0'>
					<stop offset='0' stopColor='#c9c9d0' />
					<stop offset='0.25' stopColor='#ffffff' />
					<stop offset='0.6' stopColor='#f1f1f5' />
					<stop offset='1' stopColor='#cfcfd6' />
				</linearGradient>
				<linearGradient id={`${id}-glass-cap`} x1='0' y1='0' x2='1' y2='1'>
					<stop offset='0' stopColor='#ffffff' />
					<stop offset='1' stopColor='#e3e3e8' />
				</linearGradient>

				{/* Пятно света, которое ездит за курсором */}
				<radialGradient
					ref={lightRef}
					id={`${id}-light`}
					gradientUnits='userSpaceOnUse'
					cx={OFF}
					cy={OFF}
					fx={OFF}
					fy={OFF}
					r={SPOT_R}
				>
					<stop offset='0' stopColor='#fff' stopOpacity='0.9' />
					<stop offset='0.45' stopColor='#fff' stopOpacity='0.4' />
					<stop offset='1' stopColor='#fff' stopOpacity='0' />
				</radialGradient>
				<radialGradient
					ref={darkRef}
					id={`${id}-dark`}
					gradientUnits='userSpaceOnUse'
					cx={OFF}
					cy={OFF}
					fx={OFF}
					fy={OFF}
					r={SPOT_R}
				>
					<stop offset='0' stopColor='#000' stopOpacity='0.85' />
					<stop offset='0.45' stopColor='#000' stopOpacity='0.4' />
					<stop offset='1' stopColor='#000' stopOpacity='0' />
				</radialGradient>

				<filter
					id={`${id}-shadow`}
					x='-40%'
					y='-20%'
					width='180%'
					height='150%'
				>
					<feDropShadow
						dx='0'
						dy='22'
						stdDeviation='16'
						floodColor='#000'
						floodOpacity='0.28'
					/>
				</filter>
			</defs>

			{SETS[side].map((c, i) => {
				const dark = c.tone === 'black'
				const [top, bottom] = c.body
				const delay = i * 140 + (side === 'right' ? 300 : 0)
				const path = bodyPath(c.x, top, bottom)
				const spot = `url(#${id}-${dark ? 'light' : 'dark'})`

				return (
					<g
						key={c.x}
						className='candle'
						style={{ '--d': `${delay}ms` } as CSSProperties}
					>
						<g filter={`url(#${id}-shadow)`}>
							{/* хвост */}
							<rect
								x={c.x - 3}
								y={c.wick[0]}
								width='6'
								height={c.wick[1] - c.wick[0]}
								rx='3'
								fill={dark ? '#161617' : '#c4c4ca'}
							/>
							{/* бока и дно */}
							<path
								d={path}
								fill={`url(#${id}-${dark ? 'black' : 'glass'})`}
								stroke={dark ? 'none' : 'rgba(0,0,0,0.07)'}
							/>
							{/* вертикальный блик */}
							<rect
								x={c.x - RX + 14}
								y={top + RY + 8}
								width='9'
								height={bottom - top - RY - 16}
								rx='4.5'
								fill='#fff'
								fillOpacity={dark ? 0.22 : 0.9}
							/>
							{/* крышка */}
							<ellipse
								cx={c.x}
								cy={top}
								rx={RX}
								ry={RY}
								fill={`url(#${id}-${dark ? 'black-cap' : 'glass-cap'})`}
								stroke={dark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.08)'}
							/>
						</g>

						{/* реакция на курсор: то же тело и крышка, залитые пятном света */}
						<path d={path} fill={spot} />
						<ellipse cx={c.x} cy={top} rx={RX} ry={RY} fill={spot} />
					</g>
				)
			})}
		</svg>
	)
}
