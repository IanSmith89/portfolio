export type ThemeSectionProps = {
	background: 'light' | 'dark'
	center?: boolean
	children: React.ReactNode
}

export default function ThemeSection({ background, center = false, children }: ThemeSectionProps) {
	return (
		<section
			className={`py-12 md:py-16 lg:py-20 border-b border-line transition-colors ${
				background === 'light' ? 'bg-surface' : 'bg-surface-alt'
			}`}
		>
			<div className={`container ${center ? 'flex flex-col items-center' : ''}`}>{children}</div>
		</section>
	)
}
