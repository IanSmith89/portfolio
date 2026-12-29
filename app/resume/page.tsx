import type { Metadata } from 'next'
import EditorialSection from '@/lib/EditorialSection'
import Button from '@/lib/Button'
import ExternalArrowIcon from '@/lib/ExternalArrowIcon'
import { CAREER_HISTORY, CERTIFICATES, EDUCATION, RESUME_SKILLS } from '@/data/career'
import { RESUME_GDRIVE_URL } from '@/utils/constants'

export const metadata: Metadata = {
	title: 'Resume',
	description:
		'Professional experience, skills, education, and downloadable PDF resume for Ian J. Smith, Human-Centered Engineering Leader.',
}

export default function ResumePage() {
	return (
		<>
			<EditorialSection surface="base" spacing="compact">
				<div className="max-w-2xl space-y-5">
					<h1 className="type-display-xl font-medium text-ink">Resume</h1>
					<p className="type-lead text-ink-muted">
						Human-centered engineering leader with 10+ years of experience. Focused on frontend
						architecture, design systems, interactive product interfaces, accessibility, and team
						leadership.
					</p>
					<div className="pt-1">
						<Button
							href={RESUME_GDRIVE_URL}
							target="_blank"
							size="large"
							EndIcon={
								<ExternalArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							}
						>
							Download PDF
						</Button>
					</div>
				</div>
			</EditorialSection>

			<EditorialSection surface="base" spacing="default" bordered={false}>
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-14 xl:gap-x-20 items-start">
					{/* Left Column (~60%): Professional Experience */}
					<div className="lg:col-span-7 space-y-6">
						<h2 className="text-lg md:text-xl font-medium leading-snug text-ink-muted">
							Professional Experience
						</h2>

						<div className="space-y-9">
							{CAREER_HISTORY.map((entry) => (
								<article key={entry.company} className="space-y-7">
									{entry.roles.map((role, roleIndex) => (
										<div key={`${entry.company}-${role.title}`} className="space-y-3">
											<div className="space-y-1.5">
												{roleIndex === 0 ? (
													<h3 className="text-xl md:text-2xl leading-snug tracking-tight text-ink">
														<span className="font-medium text-ink">{entry.company}</span>{' '}
														<span aria-hidden="true" className="font-light text-ink/60 select-none">
															{'//'}
														</span>{' '}
														<span className="font-light text-ink">{role.title}</span>
													</h3>
												) : (
													<h4 className="text-xl md:text-2xl font-medium leading-snug tracking-tight text-ink">
														{role.title}
													</h4>
												)}
												<p className="type-eyebrow text-xs text-ink-muted">
													{role.period} / {role.location}
												</p>
											</div>

											<ul className="space-y-2 text-sm md:text-base text-ink-muted leading-relaxed max-w-[62ch]">
												{role.highlights.map((highlight) => (
													<li key={highlight} className="flex items-start gap-3">
														<span
															aria-hidden="true"
															className="mt-2.5 w-1.5 h-1.5 bg-line-strong shrink-0"
														/>
														<span>{highlight}</span>
													</li>
												))}
											</ul>
										</div>
									))}
								</article>
							))}
						</div>
					</div>

					{/* Right Column (~40%): Education, Certificates & Skills */}
					<aside className="lg:col-span-5 space-y-12 pt-10 border-t border-line lg:pt-0 lg:border-t-0">
						<section className="space-y-6">
							<h2 className="text-lg md:text-xl font-medium leading-snug text-ink-muted">
								Education
							</h2>
							<div className="space-y-5">
								{EDUCATION.map((item) => (
									<div key={item.institution} className="space-y-1.5">
										<h3 className="text-xl md:text-2xl font-medium leading-snug tracking-tight text-ink">
											{item.institution}
										</h3>
										<p className="text-base md:text-lg font-medium text-ink">{item.credential}</p>
										<p className="type-eyebrow text-xs text-ink-muted pt-0.5">
											{item.period} / {item.location}
										</p>
									</div>
								))}
							</div>
						</section>

						<section className="space-y-6">
							<h2 className="text-lg md:text-xl font-medium leading-snug text-ink-muted">
								Certificates
							</h2>
							<div className="space-y-6">
								{CERTIFICATES.map((cert) => (
									<div key={cert.institution} className="space-y-1.5">
										<h3 className="text-xl md:text-2xl font-medium leading-snug tracking-tight text-ink">
											{cert.institution}
										</h3>
										<p className="text-base md:text-lg font-medium text-ink">{cert.credential}</p>
										<p className="type-eyebrow text-xs text-ink-muted pt-0.5">
											{cert.period} / {cert.location}
										</p>
									</div>
								))}
							</div>
						</section>

						<section className="space-y-6">
							<h2 className="text-lg md:text-xl font-medium leading-snug text-ink-muted">
								Skills
							</h2>
							<div className="space-y-7">
								{RESUME_SKILLS.map((group) => (
									<div key={group.category} className="space-y-2.5">
										<h3 className="text-base md:text-lg font-medium text-ink">{group.category}</h3>
										<ul className="columns-1 sm:columns-2 gap-x-6 text-sm md:text-base text-ink-muted leading-relaxed">
											{group.items.map((skill) => (
												<li
													key={skill}
													className="break-inside-avoid flex items-start gap-2.5 pb-1.5"
												>
													<span
														aria-hidden="true"
														className="mt-2.5 w-1.5 h-1.5 bg-line-strong shrink-0"
													/>
													<span>{skill}</span>
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</section>
					</aside>
				</div>
			</EditorialSection>
		</>
	)
}
