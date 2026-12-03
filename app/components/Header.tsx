import Link from 'next/link'
import { NAV, SITE_NAME } from '../lib/site'
import Image from 'next/image'


export default function Header() {
	return (
		<header className='sticky top-0 z-50 border-b border-black/5 bg-white/60 backdrop-blur-xl'>
			<div className='relative mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6'>
				<Link
					href='/'
					className='flex items-center gap-2 text-lg font-semibold tracking-tight'
				>
					<span
						aria-hidden
						className='relative size-9 shrink-0 overflow-hidden'
					>
						<Image
							src='/logo.webp'
							alt=''
							width={1360}
							height={768}
							className='absolute left-1/2 top-1/2 mt-1 h-14 w-auto max-w-none -translate-x-1/2 -translate-y-1/2'
						/>
					</span>
					{SITE_NAME}
				</Link>

				<nav
					aria-label='Main'
					className='absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium text-neutral-700 lg:flex'
				>
					{NAV.map(item => (
						<Link
							key={item.label}
							href={item.href}
							className='transition-colors hover:text-black'
						>
							{item.label}
						</Link>
					))}
				</nav>

				<div className='flex items-center gap-5'>
					<Link
						href='/login'
						className='text-sm font-medium text-neutral-700 hover:text-black'
					>
						Log in
					</Link>
					<Link
						href='/signup'
						className='btn-black rounded-full px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black'
					>
						Sign up
					</Link>
				</div>
			</div>
		</header>
	)
}
