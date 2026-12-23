import './globals.css'
import Header from '@/components/Header'
import Providers from '@/components/Providers'
import Footer from '@/components/Footer'
import ScrollManager from '@/components/ScrollManager'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { METADATA } from '@/utils/constants'

export const metadata = METADATA

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className="transition-colors bg-surface text-ink antialiased">
				<Providers>
					<ScrollManager />
					<Header />
					<main>{children}</main>
					<Footer />
				</Providers>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	)
}
