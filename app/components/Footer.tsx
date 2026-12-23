import Link from '@/lib/Link'
import EyeJayEsLogo from '@/lib/EyeJayEsLogo'
import { NAV_ROUTES, SOCIAL_LINKS } from '@/utils/constants'
import ContactForm from './ContactForm'
import CurrentYear from './CurrentYear'

export default function Footer() {
	return (
		<footer
			id="contact"
			className="relative bg-surface-alt text-ink border-t border-line transition-colors scroll-mt-16"
		>
			<div className="container pt-14 md:pt-20 pb-6 md:pb-8">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 pb-12 border-b border-line items-start">
					<div className="lg:col-span-6 flex flex-col gap-6">
						<div className="space-y-4">
							<h2 className="type-display-lg text-ink">
								<span className="font-bold">Let&apos;s</span>{' '}
								<span className="font-light text-ink-muted">Connect</span>
							</h2>
							<p className="type-lead text-ink-muted max-w-xl">
								Reach out about staff engineering and leadership roles, design systems consulting,
								portfolio feedback, or just to say hello.
							</p>
						</div>

						<div className="flex flex-col pt-2">
							{SOCIAL_LINKS.map((link) => (
								<Link
									key={link.label}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="relative group flex items-baseline justify-between gap-4 py-3 md:py-3.5 border-y border-line -mt-px first:mt-0 hover:z-10 focus-visible:z-10 hover:border-accent focus-visible:border-accent transition-colors"
								>
									<span className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-ink-muted group-hover:text-ink group-focus-visible:text-ink transition-colors">
										{link.label}
									</span>
									<span className="inline-flex items-center gap-2 text-sm text-ink-muted group-hover:text-accent transition-colors">
										<span className="hidden sm:inline">{link.display}</span>
										<span
											aria-hidden="true"
											className="text-lg leading-none transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
										>
											↗
										</span>
									</span>
								</Link>
							))}
						</div>
					</div>

					<div className="lg:col-span-6">
						<div className="p-5 md:p-6 rounded-[2px] bg-surface-card border border-line">
							<ContactForm />
						</div>
					</div>
				</div>

				<div className="pt-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
					<div className="flex flex-col items-center md:items-start gap-1.5">
						<EyeJayEsLogo className="w-40 md:w-48" width={192} />
						<p className="type-eyebrow text-ink-muted">(eye - jay - es)</p>
					</div>

					<div className="flex flex-col items-center md:items-end gap-3">
						<nav
							aria-label="Footer navigation"
							className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2"
						>
							{NAV_ROUTES.map(({ href, title, external }) => (
								<Link
									key={title}
									href={href}
									variant="subtle"
									target={external ? '_blank' : undefined}
									rel={external ? 'noopener noreferrer' : undefined}
								>
									{title}
								</Link>
							))}
						</nav>

						<small className="text-xs font-sans text-ink-muted max-w-md text-center md:text-right leading-relaxed">
							&copy; <CurrentYear />Ian J. Smith, All Rights Reserved. Designed and built by Ian J. Smith,
							with art direction inspired by{' '}
							<Link
								className="text-ink underline underline-offset-4 decoration-line-strong hover:text-accent hover:decoration-accent transition-colors"
								href="https://www.madeinspace.la/"
								target="_blank"
								rel="noopener noreferrer"
							>
								April Greiman
							</Link>{' '}
							and{' '}
							<Link
								className="text-ink underline underline-offset-4 decoration-line-strong hover:text-accent hover:decoration-accent transition-colors"
								href="https://www.youtube.com/watch?v=eU7V4GyEuXA"
								target="_blank"
								rel="noopener noreferrer"
							>
								John Baldessari
							</Link>
							.
						</small>
					</div>
				</div>
			</div>
		</footer>
	)
}
