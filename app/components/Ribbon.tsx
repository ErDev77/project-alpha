// Глянцевая чёрная «лента» — SVG-замена 3D-картинкам с референса.
// Потом можно заменить на настоящую картинку (next/image).
type Props = { id: string; flip?: boolean; className?: string }

const PATH = 'M-40 120 C 230 70, 310 270, 130 430 S -30 650, 150 790'

export default function Ribbon({ id, flip = false, className = '' }: Props) {
	return (
		<svg
			aria-hidden
			viewBox='0 0 400 900'
			fill='none'
			className={`${flip ? '-scale-x-100' : ''} ${className}`}
		>
			<defs>
				<linearGradient id={`${id}-body`} x1='0' y1='0' x2='1' y2='1'>
					<stop offset='0' stopColor='#58585c' />
					<stop offset='0.4' stopColor='#0d0d0e' />
					<stop offset='1' stopColor='#000' />
				</linearGradient>
				<filter id={`${id}-soft`}>
					<feGaussianBlur stdDeviation='3' />
				</filter>
				<filter
					id={`${id}-shadow`}
					x='-20%'
					y='-20%'
					width='140%'
					height='140%'
				>
					<feDropShadow dx='0' dy='24' stdDeviation='18' floodOpacity='0.28' />
				</filter>
			</defs>
			<path
				d={PATH}
				stroke={`url(#${id}-body)`}
				strokeWidth='150'
				strokeLinecap='round'
				filter={`url(#${id}-shadow)`}
			/>
			{/* блик */}
			<path
				d={PATH}
				stroke='#fff'
				strokeOpacity='0.4'
				strokeWidth='9'
				strokeLinecap='round'
				filter={`url(#${id}-soft)`}
				transform='translate(-34 -38)'
			/>
		</svg>
	)
}
