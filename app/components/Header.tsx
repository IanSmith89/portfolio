'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { throttle } from '@/utils/helpers'
import Link from '@/lib/Link'
import EyeJayEsLogo from '@/lib/EyeJayEsLogo'
import { NAV_ROUTES, SOCIAL_LINKS } from '@/utils/constants'
import Blob from '@/lib/Blob'
import Circle from '@/lib/Circle'
import SolidBlob from '@/lib/SolidBlob'
import Flash from '@/lib/Flash'

const DarkModeSwitch = dynamic(() => import('@/components/DarkModeSwitch'), {
	ssr: false,
	loading: () => <div className="w-[78px] h-5" />,
})

function MenuHoverCollage({ index }: { index: number }) {
	const variant = index % 4

	if (variant === 0)
		return (
			<Blob className="pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-45 h-16 md:h-20 w-auto absolute -left-3 top-1/2 -translate-y-1/2" />
		)
	if (variant === 1)
		return (
			<Circle
				className="pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-45 h-14 md:h-16 w-auto absolute -left-2 top-1/2 -translate-y-1/2"
				circleClassName="fill-red/70 dark:fill-red/50 mix-blend-hard-light"
			/>
		)
	if (variant === 2)
		return (
			<SolidBlob className="pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-50 h-14 md:h-16 w-auto absolute -left-2 top-1/2 -translate-y-1/2" />
		)
	return (
		<Flash className="pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-45 h-16 md:h-20 w-auto absolute -left-3 top-1/2 -translate-y-1/2" />
	)
}

export default function Header() {
	const [isScrolled, setIsScrolled] = useState<boolean>(false)
	const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
	const pathname = usePathname()

	useEffect(() => {
		const handleScroll = throttle(() => {
			setIsScrolled(window.scrollY > 24)
		}, 100)

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })

		return () => {
			window.removeEventListener('scroll', handleScroll)
		}
	}, [])

	const closeMenu = () => {
		document.documentElement.style.overflow = ''
		document.body.style.overflow = ''
		setIsMenuOpen(false)
	}

	const toggleMenu = () => {
		setIsMenuOpen((prev) => !prev)
	}

	useEffect(() => {
		if (!isMenuOpen) return

		const prevHtmlOverflow = document.documentElement.style.overflow
		const prevBodyOverflow = document.body.style.overflow
		document.documentElement.style.overflow = 'hidden'
		document.body.style.overflow = 'hidden'

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsMenuOpen(false)
		}

		window.addEventListener('keydown', handleKeyDown)
		return () => {
			window.removeEventListener('keydown', handleKeyDown)
			document.documentElement.style.overflow = prevHtmlOverflow
			document.body.style.overflow = prevBodyOverflow
		}
	}, [isMenuOpen])

	const isRouteActive = (href: string) => {
		if (href === '/') return pathname === '/'
		if (href.startsWith('/#') || href.endsWith('.pdf')) return false
		return pathname === href || pathname.startsWith(`${href}/`)
	}

	return (
		<>
			<header
				className={`fixed z-50 top-0 transition-colors w-full backdrop-blur-md h-16 md:h-[72px] ${
					isScrolled || isMenuOpen ? 'bg-surface/90' : 'bg-surface/70'
				}`}
			>
				<div className="container h-full flex items-center justify-between gap-4">
					<Link
						aria-label="Ian J. Smith Home"
						className="relative z-50 transition-opacity hover:opacity-85 flex items-center shrink-0"
						href="/"
						onClick={isMenuOpen ? closeMenu : undefined}
					>
						<EyeJayEsLogo className="w-[76px] md:w-[88px] h-auto" width={88} />
					</Link>

					<div className="relative z-50 flex items-center gap-3 md:gap-5">
						<DarkModeSwitch />
						<button
							aria-expanded={isMenuOpen}
							aria-controls="site-navigation-overlay"
							aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
							type="button"
							className="transition-colors flex flex-col justify-center items-center gap-0.5 w-11 py-1.5 rounded-[2px] text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent cursor-pointer"
							onClick={toggleMenu}
						>
							<svg
								className="w-6 h-5"
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<line
									className={`stroke-2 transition-transform origin-center ${
										isMenuOpen ? 'transform -rotate-45' : ''
									}`}
									x1="2"
									y1="12"
									x2="22"
									y2="12"
								/>
								<line
									className={`stroke-2 transition-transform origin-bottom ${
										isMenuOpen
											? '[transform:translate3d(-4px,-6px,0)rotate(45deg)]'
											: '[transform:translate3d(0,0,0)rotate(0)]'
									}`}
									x1="8.4"
									y1="18"
									x2="22"
									y2="18"
								/>
								<line
									className={`stroke-2 transition-transform origin-top ${
										isMenuOpen
											? '[transform:translate3d(3px,8px,0)rotate(45deg)]'
											: '[transform:translate3d(0,0,0)rotate(0)]'
									}`}
									x1="2"
									y1="6"
									x2="15.6"
									y2="6"
								/>
							</svg>
							<span className="block w-full text-center text-[9px] font-medium tracking-[0.18em] leading-none uppercase">
								{isMenuOpen ? 'CLOSE' : 'MENU'}
							</span>
						</button>
					</div>
				</div>
			</header>

			<div
				id="site-navigation-overlay"
				aria-hidden={!isMenuOpen}
				className={`fixed inset-0 z-40 w-full h-dvh transition-opacity duration-200 ease-out ${
					isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
				}`}
			>
				<div className="relative w-full h-full bg-surface flex flex-col justify-between pt-24 md:pt-28 pb-8 overflow-y-auto overscroll-none">
					<div className="relative container my-auto py-4">
						<nav aria-label="Primary navigation" className="flex flex-col max-w-4xl">
							<p className="type-eyebrow text-ink-muted mb-4">Navigation</p>
							{NAV_ROUTES.map(({ href, title, external }, i) => {
								const active = isRouteActive(href)

								return (
									<div
										key={title}
										style={{
											transitionDelay: isMenuOpen ? `${60 + i * 55}ms` : '220ms',
											transitionDuration: isMenuOpen ? '420ms' : '0ms',
											transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
										}}
										className={`relative -mt-px first-of-type:mt-0 hover:z-10 focus-within:z-10 transition-[transform,opacity] will-change-[transform,opacity] motion-reduce:transition-none ${
											isMenuOpen
												? 'translate-x-0 opacity-100'
												: '-translate-x-4 opacity-0 motion-reduce:translate-x-0'
										}`}
									>
										<Link
											aria-current={active ? 'page' : undefined}
											tabIndex={isMenuOpen ? 0 : -1}
											className={`relative group flex items-baseline gap-5 md:gap-8 py-3 md:py-4 border-y border-line hover:border-accent focus-visible:border-accent transition-colors ${
												active ? 'text-accent' : 'text-ink hover:text-accent'
											}`}
											href={href}
											target={external ? '_blank' : undefined}
											rel={external ? 'noopener noreferrer' : undefined}
											onClick={closeMenu}
										>
											<MenuHoverCollage index={i} />
											<span className="relative type-eyebrow text-ink-muted w-6 shrink-0">
												{String(i + 1).padStart(2, '0')}
											</span>
											<span
												className={`relative type-display-lg tracking-tight leading-none ${
													active ? 'font-bold' : 'font-light'
												}`}
											>
												{title}
											</span>
											{external ? (
												<span
													aria-hidden="true"
													className="relative text-xl md:text-2xl text-ink-muted group-hover:text-accent ml-auto transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
												>
													↗
												</span>
											) : null}
										</Link>
									</div>
								)
							})}
						</nav>
					</div>

					<div className="relative container pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4">
						<p className="type-eyebrow text-ink-muted">Staff Software Engineer</p>
						<div className="flex items-center gap-6 text-xs type-eyebrow text-ink-muted">
							{SOCIAL_LINKS.map((link) => (
								<Link
									key={link.label}
									tabIndex={isMenuOpen ? 0 : -1}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-accent transition-colors"
								>
									{link.label} ↗
								</Link>
							))}
						</div>
					</div>
				</div>
			</div>

			<div className="h-16 md:h-[72px]" />
		</>
	)
}
