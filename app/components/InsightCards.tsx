import type { LucideIcon } from 'lucide-react'
import {
	Activity,
	BookOpen,
	Briefcase,
	GraduationCap,
	TrendingUp,
	Upload,
} from 'lucide-react'

type Card = {
	title: string
	note: string
	badge?: string
	amount: string
	icons: LucideIcon[]
	className: string
}

// Демо-данные. Позже заменятся реальной статистикой пользователя.
const CARDS: Card[] = [
	{
		title: 'Your best setup',
		note: 'Sweep and reclaim, 77% won over 30 trades',
		badge: 'A+',
		amount: '+$12,480',
		icons: [BookOpen, Activity, Upload],
		className: 'md:left-0 md:top-0 md:w-[440px]',
	},
	{
		title: 'Your costliest habit',
		note: 'Moving your stop, 6% won over 17 trades',
		amount: '-$4,215',
		icons: [TrendingUp, Briefcase, GraduationCap],
		className: 'md:right-0 md:top-24 md:w-[460px] z-10',
	},
]

export default function InsightCards() {
	return (
		<div className='relative mx-auto mt-20 flex w-full max-w-3xl flex-col gap-4 text-left md:block md:h-[290px]'>
			{CARDS.map(card => (
				<article
					key={card.title}
					className={`glass-card rounded-[32px] p-7 md:absolute ${card.className}`}
				>
					<h3 className='text-2xl font-medium tracking-tight'>{card.title}</h3>
					<p className='mt-2 text-[15px] text-neutral-500'>{card.note}</p>

					<div className='mt-6 flex flex-wrap items-center gap-3'>
						{card.badge && (
							<span className='rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600'>
								{card.badge}
							</span>
						)}
						<span className='rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold tabular-nums text-neutral-800'>
							{card.amount}
						</span>
						<div className='ml-auto flex gap-3'>
							{card.icons.map((Icon, i) => (
								<span
									key={i}
									className='tile-black grid size-12 place-items-center rounded-2xl text-white'
								>
									<Icon aria-hidden className='size-5' strokeWidth={1.75} />
								</span>
							))}
						</div>
					</div>
				</article>
			))}
		</div>
	)
}
