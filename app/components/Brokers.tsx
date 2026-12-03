// Названия — временные примеры. Замени на реальные интеграции, когда они появятся.
const BROKERS = [
	{
		name: 'Tradovate',
		letter: 'T',
		tile: 'bg-gradient-to-b from-sky-400 to-blue-600 text-white',
	},
	{
		name: 'MetaTrader 5',
		letter: 'M',
		tile: 'bg-gradient-to-b from-white to-neutral-300 text-neutral-800',
	},
	{ name: 'TradeLocker', letter: 'L', tile: 'tile-black text-white' },
	{
		name: 'TopstepX',
		letter: 'X',
		tile: 'bg-gradient-to-b from-neutral-100 to-neutral-400 text-neutral-900',
	},
	{
		name: 'Rithmic',
		letter: 'R',
		tile: 'bg-gradient-to-b from-emerald-300 to-emerald-600 text-white',
	},
]

export default function Brokers() {
	return (
		<section id='brokers' className='relative pb-32'>
			<div className='mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[1.4fr_1fr] md:items-end'>
				<h2 className='text-5xl font-semibold leading-[1.05] tracking-tighter text-neutral-500 md:text-7xl'>
					Connect once.
					<br />
					<span className='text-neutral-900'>
						Trades come in by themselves.
					</span>
				</h2>
				<div>
					<p className='text-lg text-neutral-600'>
						Link your broker or prop firm account one time. Every trade lands in
						your journal with no copy-paste.
					</p>
					<span className='glass-card mt-4 inline-block rounded-full px-4 py-1.5 text-sm font-medium'>
						Free on every plan
					</span>
				</div>
			</div>

			<ul className='mx-auto mt-16 flex max-w-[1400px] snap-x gap-4 overflow-x-auto px-6 pb-8 pt-4'>
				{BROKERS.map(b => (
					<li
						key={b.name}
						className='glass-card flex min-w-[330px] snap-start items-center gap-4 rounded-[32px] p-3 pr-8'
					>
						<span
							aria-hidden
							className={`grid size-20 shrink-0 place-items-center rounded-3xl text-3xl font-bold shadow-[inset_0_1px_1px_rgba(255,255,255,.6),0_14px_20px_-10px_rgba(0,0,0,.5)] ${b.tile}`}
						>
							{b.letter}
						</span>
						<div>
							<p className='font-semibold'>{b.name}</p>
							<p className='mt-1 flex items-center gap-2 text-sm font-medium'>
								<span
									aria-hidden
									className='size-1.5 rounded-full bg-blue-500'
								/>
								Syncing now · Free
							</p>
							<p className='mt-1 text-sm text-neutral-500'>
								Auto-journals every trade
							</p>
						</div>
					</li>
				))}
			</ul>

			<p className='mx-auto mt-6 max-w-6xl px-6 text-neutral-500'>
				More brokers on the way.{' '}
				<a
					href='mailto:hello@example.com'
					className='border-b border-black text-black'
				>
					Request yours
				</a>
				.
			</p>
		</section>
	)
}
