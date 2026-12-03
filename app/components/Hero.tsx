import Link from 'next/link'
import { ArrowRight, GraduationCap } from 'lucide-react'
import GlassArt from './GlassArt'
import InsightCards from './InsightCards'

const FACTS = [
	{ value: 'Auto-sync', label: 'every trade' },
	{ value: '6 modules', label: 'in the academy' },
	{ value: 'Free', label: 'to start' },
]

export default function Hero() {
	return (
		<section
			id='features'
			className='relative isolate overflow-hidden pb-28 pt-16 md:pt-24'
		>
			<div
				aria-hidden
				className='bg-dots pointer-events-none absolute inset-0 -z-10'
			/>
			<GlassArt className='pointer-events-none absolute inset-0 -z-20' />

			<div className='mx-auto flex max-w-5xl flex-col items-center px-6 text-center'>
				<h1>
					<span className='block bg-gradient-to-b from-neutral-500 to-neutral-950 bg-clip-text pb-2 text-[clamp(3.5rem,11vw,8rem)] font-semibold leading-none tracking-tighter text-transparent'>
						Every trade
					</span>
					<span className='mt-1 flex items-center justify-center gap-4 text-[clamp(2rem,6vw,4.5rem)] font-medium leading-none tracking-tight'>
						is a lesson
						<span
							aria-hidden
							className='tile-black grid size-[1.1em] -rotate-6 place-items-center rounded-[0.3em] text-white'
						>
							<GraduationCap className='size-[0.55em]' strokeWidth={1.75} />
						</span>
					</span>
				</h1>

				<p className='mt-10 max-w-xl text-xl leading-relaxed text-neutral-600 md:text-2xl'>
					Log every trade in a{' '}
					<span className='border-b border-black text-black'>free journal</span>
					, then work through an academy that turns your mistakes into rules you
					can follow.
				</p>

				<div className='mt-10 flex flex-wrap items-center justify-center gap-3'>
					<Link
						href='/signup'
						className='btn-black inline-flex items-center gap-3 rounded-full py-3 pl-6 pr-3 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black'
					>
						Get started free
						<span className='grid size-8 place-items-center rounded-full bg-white text-black'>
							<ArrowRight aria-hidden className='size-4' />
						</span>
					</Link>
					<Link
						href='#brokers'
						className='glass-card btn-soft rounded-full px-7 py-3.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black'
					>
						See how it works
					</Link>
				</div>

				<dl className='mt-12 flex items-start divide-x divide-black/10'>
					{FACTS.map(f => (
						<div key={f.value} className='px-6'>
							<dt className='text-lg font-semibold'>{f.value}</dt>
							<dd className='text-sm text-neutral-500'>{f.label}</dd>
						</div>
					))}
				</dl>

				<InsightCards />
			</div>
		</section>
	)
}
