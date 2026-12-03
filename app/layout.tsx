import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SITE_NAME } from './lib/site'
import './globals.css'

const inter = Inter({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-inter',
})

export const metadata: Metadata = {
	title: `${SITE_NAME} | Trading journal and academy`,
	description:
		'A trading journal that syncs every trade, plus an academy that teaches you what to do with the data.',
}

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang='en' className={inter.variable}>
			<body>{children}</body>
		</html>
	)
}
